// API 호출 후 데이터 조립
import {
  getCharacterBasic,
  getCharacterStat,
  getHexaMatrix,
  getItemEquipment,
  getOcid,
  getSymbol,
  getUnionChampion,
  getUserUnion,
} from "./maple";
import {
  datesUntilYesterday,
  isPast,
  monthFirstDate,
  monthLastDate,
  yearStartDate,
} from "./date";
import { type ChangeSource, diffAll } from "./changes";
import type {
  CombatSummary,
  DailyCombat,
  Monthly,
  Snapshot,
  Summary,
} from "./types";

// 해당 캐릭터의 첫 기록 날짜. 없으면 undefined
function getFirstDate(daily: DailyCombat[], month: number) {
  const prefix = monthFirstDate(month).slice(0, 8); // 년월
  return daily.find((d) => d.date.startsWith(prefix))?.date;
}

// 특정 날짜 정보 (date 생략 = 최신). 그 시점에 캐릭터가 없었으면 null
async function getSnapshot(
  ocid: string,
  date?: string,
): Promise<Snapshot | null> {
  try {
    const basic = await getCharacterBasic(ocid, date);
    if (!basic.character_level) return null;

    // 전투력과 유니온은 실패해도 레벨은 보여주도록 따로 처리
    const stat = await getCharacterStat(ocid, date).catch(() => null);
    const union = await getUserUnion(ocid, date).catch(() => null);

    const cp = stat?.final_stat.find(
      (s) => s.stat_name === "전투력",
    )?.stat_value;
    return {
      date: date ?? "최신",
      level: basic.character_level,
      expRate: basic.character_exp_rate,
      combatPower: cp ? Number(cp) : null,
      unionLevel: union?.union_level ?? null,
    };
  } catch {
    return null;
  }
}

/**
 * 올해 매일 전투력 조회.
 * 전투력은 "그날 접속 종료 시점에 입은 프리셋" 기준이라 하루 값만 보면 사냥 세팅일 수 있어서,
 * 매일 값을 모아 구간 최고값을 씀.
 * 날짜가 360개쯤이라 50개씩 묶어서 동시에 호출 (API 한도: 초당 500건)
 */
async function getDailyCombat(ocid: string): Promise<DailyCombat[]> {
  const dates = datesUntilYesterday();
  const result: DailyCombat[] = [];

  for (let i = 0; i < dates.length; i += 50) {
    const chunk = dates.slice(i, i + 50);
    // Promise.all: 배열 안의 요청을 동시에 보내고, 전부 끝날 때까지 기다림
    const stats = await Promise.all(
      chunk.map((date) => getCharacterStat(ocid, date).catch(() => null)),
    );

    stats.forEach((stat, idx) => {
      const cp = stat?.final_stat.find(
        (s) => s.stat_name === "전투력",
      )?.stat_value;
      if (cp) result.push({ date: chunk[idx], value: Number(cp) }); // 캐릭터 생성 전이거나 실패한 날은 건너뜀
    });
  }
  return result;
}

// 목록 중 전투력이 가장 높은 데이터
function findBest(list: DailyCombat[]): DailyCombat | null {
  let best: DailyCombat | null = null;
  for (const item of list) {
    if (!best || item.value > best.value) best = item;
  }
  return best;
}

// 매일 전투력 → 월별 최고값 13개 (index 0 = 작년 12월, 기록 없는 달은 null)
function bestByMonth(daily: DailyCombat[]): (DailyCombat | null)[] {
  const result: (DailyCombat | null)[] = [];
  for (let month = 0; month <= 12; month++) {
    const prefix = monthFirstDate(month).slice(0, 8); // "2026-03-"
    const ofMonth = daily.filter((d) => d.date.startsWith(prefix));
    result.push(findBest(ofMonth));
  }
  return result;
}

// 월별 최고값 → 첫 달(1월) 최고 / 마지막 달(이번 달) 최고 / 올해 최고
function summarizeCombat(daily: DailyCombat[]): CombatSummary {
  const recorded = bestByMonth(daily)
    .slice(1)
    .filter((d) => d !== null); // 기록 있는 달만
  return {
    start: recorded[0] ?? null,
    end: recorded.at(-1) ?? null,
    best: findBest(recorded),
  };
}

// 두 번째 화면: 연초 vs 지금. 없는 캐릭터면 null
export async function getSummary(name: string): Promise<Summary | null> {
  const ocid = await getOcid(name);
  if (!ocid) return null;

  const basic = await getCharacterBasic(ocid);
  const start = await getSnapshot(ocid, yearStartDate());
  const end = await getSnapshot(ocid);
  if (!end) return null;
  const daily = await getDailyCombat(ocid);

  return {
    name: basic.character_name,
    world: basic.world_name,
    job: basic.character_class,
    image: basic.character_image,
    start,
    end,
    combat: summarizeCombat(daily),
  };
}

// 세 번째 화면: 월별 기록. 없는 캐릭터면 null
export async function getMonthly(name: string): Promise<Monthly | null> {
  const ocid = await getOcid(name);
  if (!ocid) return null;

  // 첫 기록일을 찾으려면 매일 전투력이 먼저 필요해서 위로 올림
  const daily = await getDailyCombat(ocid);

  const months: (Snapshot | null)[] = [];
  for (let month = 1; month <= 12; month++) {
    if (!isPast(month)) {
      months.push(null); // 아직 안 온 달
      continue;
    }

    // 1일 기록이 있으면 그걸로
    let snap = await getSnapshot(ocid, monthFirstDate(month));

    // 없으면(이번 달 중간에 생성) 이번 달 첫 기록일로
    if (!snap) {
      const firstDate = getFirstDate(daily, month);
      if (firstDate) snap = await getSnapshot(ocid, firstDate);
    }

    months.push(snap); // 끝까지 없으면 null → "기록 없음"
  }

  return { name, months, bestCombat: bestByMonth(daily).slice(1) };
}

// 한 시점의 비교 대상 데이터 (실패한 항목은 null → 비교에서 제외)
async function getChangeSource(
  ocid: string,
  date?: string,
): Promise<ChangeSource> {
  return {
    equip: await getItemEquipment(ocid, date).catch(() => null),
    symbol: await getSymbol(ocid, date).catch(() => null),
    hexa: await getHexaMatrix(ocid, date).catch(() => null),
    champion: await getUnionChampion(ocid, date).catch(() => null),
  };
}

// 네 번째 화면: 월별 상세 비교(N월 1일 → N월 말, 또는 오늘). 없는 캐릭터면 null
export async function getMonthDetail(name: string, month: number) {
  const ocid = await getOcid(name);
  if (!ocid) return null;

  const isOngoing = month === 12 || !isPast(month + 1); // 12월은 다음 달이 내년이라 항상 "오늘"과 비교
  const range = {
    from: monthFirstDate(month),
    to: isOngoing ? "오늘" : monthLastDate(month),
  };

  const daily = await getDailyCombat(ocid);
  const best = bestByMonth(daily);

  let startDate: string | undefined = monthLastDate(month - 1); // 전달 말일
  let start = await getSnapshot(ocid, startDate);

  if(!start) {
    startDate = getFirstDate(daily, month);
    if (!startDate) {
      return {
        name, range, start: null, end: null, changes: [],
        hasPrev: month > 1 && best[month - 1] != null,
        hasNext: month < 12 && best[month + 1] != null,
      };
    }

    start = await getSnapshot(ocid, startDate);
    range.from = startDate;
  }
  const endDate = isOngoing ? undefined : range.to; // undefined = 최신
  const end = await getSnapshot(ocid, endDate);
  const sourceStart = await getChangeSource(ocid, startDate);
  const sourceEnd = await getChangeSource(ocid, endDate);

  if (start) {
    start.combatPower = best[month - 1]?.value ?? null;
  }
  if (end) {
    end.combatPower = best[month]?.value ?? null;
  }

  return {name, range, start, end, changes: diffAll(sourceStart, sourceEnd), hasPrev: month > 1 && best[month - 1] != null, hasNext: month < 12 && best[month + 1] != null, };
}

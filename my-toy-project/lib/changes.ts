// 두 시점(이번 달 1일 / 다음 달 1일) 데이터를 비교해서 바뀐 항목만 뽑기
import type {
  Change,
  ChangeCategory,
  EquipItem,
  HexaMatrix,
  ItemEquipment,
  SymbolEquipment,
  UnionChampion,
} from "./types";

// 화면에 보여줄 Row 하나. label 기준으로 비교
interface Row {
  label: string;
  value: string;
  icon?: string;
  type?: string;
}

// 같은 label 끼리 값을 비교해서, 다른 것만 Change 로 만듦
function compareRows(
  category: ChangeCategory,
  before: Row[],
  after: Row[],
): Change[] {
  const changes: Change[] = [];

  // 1. 이후 목록 기준: 바뀌었거나 새로 생긴 것
  for (const a of after) {
    const b = before.find((row) => row.label === a.label);
    if (!b) {
      changes.push({
        category,
        label: a.label,
        before: null,
        after: a.value,
        icon: a.icon,
        type: a.type,
      });
    } else if (b.value !== a.value) {
      changes.push({
        category,
        label: a.label,
        before: b.value,
        after: a.value,
        icon: a.icon,
        type: a.type,
      });
    }
  }

  // 2. 이전에는 있었는데 이후엔 없어진 것
  for (const b of before) {
    const a = after.some((row) => row.label === b.label);
    if (!a) {
      changes.push({
        category,
        label: b.label,
        before: b.value,
        after: null,
        icon: b.icon,
        type: b.type,
      });
    }
  }

  return changes;
}

// ---- API 응답 → Row[] 로 변환 ----

// 심볼 정보 → Row[] 로 변환
function symbolRows(data: SymbolEquipment): Row[] {
  return data.symbol.map((s) => ({
    label: s.symbol_name,
    value: `Lv.${s.symbol_level}`,
    icon: s.symbol_icon,
  }));
}

// HEXA 코어 정보 → Row[] 로 변환
function hexaRows(data: HexaMatrix): Row[] {
  return (data.character_hexa_core_equipment ?? []).map((c) => ({
    label: c.hexa_core_name,
    value: `Lv.${c.hexa_core_level}`,
    type: c.hexa_core_type,
  }));
}

// 유니온 챔피언 정보 → Row[] 로 변환
function championRows(data: UnionChampion): Row[] {
  return (data.union_champion ?? []).map((c) => ({
    label: c.champion_name,
    value: `${c.champion_grade}등급`,
    type: c.champion_class,
  }));
}

// 장비 → 프리셋 3개를 합쳐서 비교
// 부위별로 프리셋 1~3 의 아이템을 모두 모은 뒤, 어느 프리셋에도 없던 아이템이 생겼을 때만 "변경"으로 기록. (프리셋만 바꿔 입은 건 변경 아님)
// 프리셋 1~3 장비를 한 배열로 (프리셋 정보가 없으면 장착 중인 장비만)
function allPresetItems(data: ItemEquipment): EquipItem[] {
  const presets = [
    data.item_equipment_preset_1,
    data.item_equipment_preset_2,
    data.item_equipment_preset_3,
  ];
  const items: EquipItem[] = [];
  for (const preset of presets) {
    if (preset) items.push(...preset);
  }
  return items.length > 0 ? items : data.item_equipment;
}

// 아이템 → 화면에 보여줄 글자. 예) "데스티니 스태프 ★22"
function itemText(e: EquipItem) {
  return Number(e.starforce) > 0
    ? `${e.item_name} ★${e.starforce}`
    : e.item_name;
}

// 부위 하나의 아이템 목록 (중복 제거)
function itemsOfPart(equipItems: EquipItem[], part: string): EquipItem[] {
  const items: EquipItem[] = [];
  for (const e of equipItems) {
    if (e.item_equipment_part !== part)
      continue;
    if (!items.some((i) => i.item_name === e.item_name && i.starforce === e.starforce))
      items.push(e);
  }
  return items;
}

function compareEquipment(prev: ItemEquipment, curr: ItemEquipment): Change[] {
  const before = allPresetItems(prev);
  const after = allPresetItems(curr);

  // 부위 목록 (반지1~4 처럼 여러 칸인 부위는 "반지" 하나로 묶임 → 칸 이동도 무시)
  const parts: string[] = [];
  for (const e of [...before, ...after]) {
    if (!parts.includes(e.item_equipment_part))
      parts.push(e.item_equipment_part);
  }

  const changes: Change[] = [];
  for (const part of parts) {
    const b = itemsOfPart(before, part);
    const a = itemsOfPart(after, part);
    const a_b = a.filter((e) => !b.some((i) => i.item_name === e.item_name && i.starforce === e.starforce)); // 새로 생긴 아이템
    const b_a = b.filter((e) => !a.some((i) => i.item_name === e.item_name && i.starforce === e.starforce)); // 어느 프리셋에서도 빠진 아이템
    
    if (a_b.length === 0) continue; // 새 아이템이 없으면 = 프리셋만 바꿔 입은 것
    
    const updated: { before: EquipItem; after: EquipItem }[] = [];
    for (const e of a_b) {
      const prevItem = b_a.find((i) => i.item_name === e.item_name);
      if (prevItem) updated.push({ before: prevItem, after: e });
    }
    const added = a_b.filter((e) => !updated.some((i) => i.after === e));
    const removed = b_a.filter((e) => !updated.some((i) => i.before === e));

    const length = updated.length + added.length + removed.length;

    changes.push({
      category: "장비",
      label: part,
      added: added,
      removed: removed,
      updated: updated,
      length: length,
    });
  }
  return changes;
}

export interface ChangeSource {
  equip: ItemEquipment | null;
  symbol: SymbolEquipment | null;
  hexa: HexaMatrix | null;
  champion: UnionChampion | null;
}

// 이전 vs 이후 → 바뀐 항목 전체 (한쪽 데이터라도 없으면 그 종류는 건너뜀)
export function diffAll(prev: ChangeSource, curr: ChangeSource): Change[] {
  const changes: Change[] = [];
  if (prev.equip && curr.equip) {
    changes.push(...compareEquipment(prev.equip, curr.equip));
  }
  if (prev.symbol && curr.symbol) {
    changes.push(
      ...compareRows("심볼", symbolRows(prev.symbol), symbolRows(curr.symbol)),
    );
  }
  if (prev.hexa && curr.hexa) {
    changes.push(
      ...compareRows("HEXA 코어", hexaRows(prev.hexa), hexaRows(curr.hexa)),
    );
  }
  if (prev.champion && curr.champion) {
    changes.push(
      ...compareRows(
        "유니온 챔피언",
        championRows(prev.champion),
        championRows(curr.champion),
      ),
    );
  }
  return changes;
}

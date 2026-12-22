// 넥슨 OpenAPI 응답 타입 (https://openapi.nexon.com/game/maplestory/)

// GET /maplestory/v1/character/basic 기본 정보 조회
export interface CharacterBasic {
  character_name: string;
  world_name: string;
  character_class: string;
  character_level: number;
  character_exp_rate: string;
  character_image: string;
}

// GET /maplestory/v1/character/stat 종합 능력치 정보 조회
export interface CharacterStat {
  final_stat: { stat_name: string; stat_value: string }[];
}

// GET /maplestory/v1/user/union 유니온 정보 조회
export interface UserUnion {
  union_level: number;
  union_grade: string;
}

//GET /maplestory/v1/character/item-equipment 장착 장비 정보 조회 (캐시 장비 제외)
export interface EquipItem {
  item_equipment_part: string; // "무기", "반지" ... (반지1~4 는 모두 "반지")
  item_equipment_slot: string; // "무기", "반지1" ...
  item_name: string;
  item_icon: string;
  starforce: string; // "22"
}

export interface ItemEquipment {
  item_equipment: EquipItem[];
  item_equipment_preset_1?: EquipItem[] | null;
  item_equipment_preset_2?: EquipItem[] | null;
  item_equipment_preset_3?: EquipItem[] | null;
}

// GET /maplestory/v1/character/symbol-equipment 장착 심볼 정보 조회
export interface SymbolEquipment {
  symbol: { symbol_name: string; symbol_icon: string; symbol_level: number }[];
}

//GET /maplestory/v1/character/hexamatrix HEXA 코어 정보 조회
export interface HexaMatrix {
  character_hexa_core_equipment:
    | {
        hexa_core_name: string;
        hexa_core_level: number;
        hexa_core_type: string;
      }[]
    | null;
}

// GET /maplestory/v1/user/union-champion 유니온 챔피언 정보 조회
export interface UnionChampion {
  union_champion:
    | {
        champion_name: string;
        champion_class: string;
        champion_grade: string;
      }[]
    | null;
}

// 어떤 시점의 캐릭터 상태
export interface Snapshot {
  date: string; // "YYYY-MM-DD" 또는 "최신"
  level: number;
  expRate: string;
  combatPower: number | null;
  unionLevel: number | null;
}

// 두 번째 화면: 연초 vs 현재 비교
export interface Summary {
  name: string;
  world: string;
  job: string;
  image: string;
  start: Snapshot | null; // 1/1 기록 (올해 생성된 캐릭터면 null)
  end: Snapshot; // 가장 최근 기록
  combat: CombatSummary; // 전투력
}

// 전투력 데이터
export interface DailyCombat {
  date: string; // "YYYY-MM-DD"
  value: number;
}

// 올해 전투력 요약
export interface CombatSummary {
  start: DailyCombat | null; // 1월 전투력 (올해 생성 캐릭터면 기록이 시작된 달)
  end: DailyCombat | null; // 이번 달 전투력 (이번 달 기록이 없으면 마지막 기록 달)
  best: DailyCombat | null; // 올해 최고 전투력
}

// 세 번째 화면: 월별 기록 (index 0 = 1월, 기록 없으면 null)
export interface Monthly {
  name: string;
  months: (Snapshot | null)[];
  bestCombat: (DailyCombat | null)[]; // 월별 최고 전투력 (index 0 = 작년 12월)
}

// 월 상세: 전월 대비 바뀐 항목
export type ChangeCategory = "장비" | "심볼" | "HEXA 코어" | "유니온 챔피언";

export interface Change {
  category: ChangeCategory;
  label: string; // 슬롯명, 심볼명, 코어명, 챔피언 닉네임
  before?: string | null; // 전월에 없었으면 null (= 신규)
  after?: string | null; // 이번 달에 없어졌으면 null (= 해제)
  added?: EquipItem[] | null; // 추가된 장비
  removed?: EquipItem[] | null; // 삭제된 장비
  updated?: { before: EquipItem, after: EquipItem }[] | null; // 변경된 장비
  icon?: string; // 아이콘 URL
  type?: string; // HEXA 코어 타입
  job?: string; // 직업
  length?: number;  // 총 로우 개수
}

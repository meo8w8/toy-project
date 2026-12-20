// 넥슨 OpenAPI 호출 함수 모음
import type {
  CharacterBasic,
  CharacterStat,
  HexaMatrix,
  ItemEquipment,
  SymbolEquipment,
  UnionChampion,
  UserUnion,
} from "./types";

const BASE_URL = "https://open.api.nexon.com/maplestory/v1";
export const API_KEY = process.env.NEXON_API_KEY ?? "";

// 캐릭터명 → ocid. 없는 캐릭터면 null
export async function getOcid(characterName: string): Promise<string | null> {
  const url = `${BASE_URL}/id?character_name=${encodeURIComponent(characterName)}`;
  const res = await fetch(url, { headers: { "x-nxopen-api-key": API_KEY } });

  if (res.status === 400) return null; // 없는 캐릭터
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(data?.error?.name ?? `(${res.status})`);
  }
  return data.ocid;
}

// 넥슨 OpenAPI 호출 공통 함수
// date: "YYYY-MM-DD" (과거 날짜만 가능, 생략하면 최신)
async function callApi(path: string, ocid: string, date?: string) {
  let url = `${BASE_URL}${path}?ocid=${ocid}`;
  if (date) url += `&date=${date}`;

  const res = await fetch(url, { headers: { "x-nxopen-api-key": API_KEY } });
  if (!res.ok) {
    const data = await res.json().catch(() => null);
    throw new Error(data?.error?.name ?? `(${res.status})`);
  }
  return res;
}

// 기본 정보 조회
export async function getCharacterBasic(
  ocid: string,
  date?: string,
): Promise<CharacterBasic> {
  const res = await callApi("/character/basic", ocid, date);
  return res.json();
}

// 종합 능력치 정보 조회
export async function getCharacterStat(
  ocid: string,
  date?: string,
): Promise<CharacterStat> {
  const res = await callApi("/character/stat", ocid, date);
  return res.json();
}

// 유니온 정보 조회
export async function getUserUnion(
  ocid: string,
  date?: string,
): Promise<UserUnion> {
  const res = await callApi("/user/union", ocid, date);
  return res.json();
}

// 장착 장비 정보 조회 (캐시 장비 제외)
export async function getItemEquipment(
  ocid: string,
  date?: string,
): Promise<ItemEquipment> {
  const res = await callApi("/character/item-equipment", ocid, date);
  return res.json();
}

// 장착 심볼 정보 조회
export async function getSymbol(
  ocid: string,
  date?: string,
): Promise<SymbolEquipment> {
  const res = await callApi("/character/symbol-equipment", ocid, date);
  return res.json();
}

// HEXA 코어 정보 조회
export async function getHexaMatrix(
  ocid: string,
  date?: string,
): Promise<HexaMatrix> {
  const res = await callApi("/character/hexamatrix", ocid, date);
  return res.json();
}

// 유니온 챔피언 정보 조회
export async function getUnionChampion(
  ocid: string,
  date?: string,
): Promise<UnionChampion> {
  const res = await callApi("/user/union-champion", ocid, date);
  return res.json();
}

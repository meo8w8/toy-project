// 숫자를 한국식 표기법으로 변환
export function formatKoreanNumber(n: number | null): string {
  if (n == null) return "-";
  const sign = n < 0 ? "-" : "";
  const abs = Math.abs(n); // 부호 떼고 계산
  const eok = Math.floor(abs / 100_000_000);
  const man = Math.floor((abs % 100_000_000) / 10_000);
  const text =
    [eok && `${eok.toLocaleString()}억`, man && `${man.toLocaleString()}만`]
      .filter(Boolean)
      .join(" ") || abs.toLocaleString();
  return sign + text;
}

//부호표기 - 양수면 "+", 나머지는 "" (음수의 "-" 는 숫자 포맷이 이미 붙여줌)
export function sign(n: number | null | undefined): string {
  return n != null && n > 0 ? "+" : "";
}

// after - before. after가 없으면 비교 불가. before이 없으면 0으로 대체
export function diff(
  after: number | null | undefined,
  before: number | null | undefined,
): number | null {
  return after != null ? after - (before != null ? before : 0) : null;
}
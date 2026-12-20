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

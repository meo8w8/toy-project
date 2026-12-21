// 날짜 관련 함수 모음 (연도를 고정하지 않고 오늘 기준으로 계산)

// 올해 연도. 예) 2026
export function thisYear() {
  return new Date().getFullYear();
}

// 월의 첫 날. 예) "2026-03-01"
export function monthFirstDate(month: number) {
  const date = new Date(thisYear(), month - 1, 1);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-01`;
}

// 월의 마지막 날. 예) "2026-03-31"
export function monthLastDate(month: number) {
  const date = new Date(thisYear(), month, 0);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

// 올해 1월 1일. 예) "2026-01-01"
export function yearStartDate() {
  return monthFirstDate(1);
}

// 이 달 1일이 이미 지났는지 (지난 달만 조회 가능). JS 의 월은 0부터라 month - 1
export function isPast(month: number) {
  return new Date(thisYear(), month - 1, 1) <= new Date();
}

// Date → "YYYY-MM-DD"
export function toDateString(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

// 올해 1월 1일부터 어제까지 날짜 목록 (넥슨 API 는 과거 날짜만 조회 가능)
export function datesUntilYesterday(): string[] {
  const dates: string[] = [];
  const day = new Date(thisYear(), -1, 1);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  while (day < today) {
    dates.push(toDateString(day));
    day.setDate(day.getDate() + 1); // 하루 더하기 (월말이면 알아서 다음 달로)
  }
  return dates;
}

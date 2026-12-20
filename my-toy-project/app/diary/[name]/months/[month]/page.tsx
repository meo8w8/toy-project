// 네 번째 화면: 월별 상세 비교(N월 1일 → N월 말, 또는 오늘)
import Link from "next/link";
import { notFound } from "next/navigation";
import { EmptyState } from "@/components/EmptyState";
import { ChangeList } from "@/components/ChangeList";
import { Card } from "@/components/Card";
import { getMonthDetail } from "@/lib/diary";
import { formatKoreanNumber } from "@/lib/format";

interface Props {
  params: Promise<{ name: string; month: string }>;
}

const diff = (a: number | null | undefined, b: number | null | undefined) =>
  a != null && b != null ? a - b : null;

export default async function MonthPage({ params }: Props) {
  const { name, month: monthParam } = await params;
  const month = Number(monthParam);
  if (!Number.isInteger(month) || month < 1 || month > 12) notFound();

  const detail = await getMonthDetail(decodeURIComponent(name), month);
  if (!detail) notFound();

  const { start, end, range } = detail;
  const back = (
    <Link
      href={`/diary/${name}/months`}
      className="text-sm text-maple-700 hover:underline"
    >
      ← 월별 기록으로
    </Link>
  );

  if (!start || !end) {
    return <EmptyState message={`${month}월 기록이 없어요.`} action={back} />;
  }

  const levelUp = diff(end.level, start.level);
  const powerUp = diff(end.combatPower, start.combatPower);
  const unionUp = diff(end.unionLevel, start.unionLevel);

  return (
    <section>
      {back}
      <h1 className="mt-2 mb-6 text-2xl font-bold">
        {detail.name}의 {month}월{" "}
        <span className="text-base font-normal text-slate-400">
          ({range.from} → {range.to})
        </span>
      </h1>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card
          title="레벨"
          badge={levelUp ? `+${levelUp}` : undefined}
          subtitle={`Lv.${end.level} (${end.expRate}%)`}
        />
        <Card
          title="전투력"
          badge={
            powerUp
              ? `${powerUp > 0 ? "+" : ""}${formatKoreanNumber(powerUp)}`
              : undefined
          }
          subtitle={formatKoreanNumber(end.combatPower)}
        />
        <Card
          title="유니온"
          badge={unionUp ? `+${unionUp}` : undefined}
          subtitle={end.unionLevel?.toLocaleString() ?? "-"}
        />
      </div>

      <h2 className="mt-8 mb-2 font-semibold">{month}월에 바뀐 항목</h2>
      <ChangeList changes={detail.changes} />
      <nav className="mt-8 flex justify-between text-sm">
        {month > 1 ? (
          <Link href={`/diary/${name}/months/${month - 1}`}>
            ← {month - 1}월
          </Link>
        ) : (
          <span />
        )}
        {month < 12 && (
          <Link href={`/diary/${name}/months/${month + 1}`}>
            {month + 1}월 →
          </Link>
        )}
      </nav>
    </section>
  );
}

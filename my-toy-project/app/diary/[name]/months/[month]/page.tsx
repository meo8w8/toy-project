// 네 번째 화면: 월별 상세 비교(N월 1일 → N월 말, 또는 오늘)
import Link from "next/link";
import { notFound } from "next/navigation";
import { EmptyState } from "@/components/EmptyState";
import { ChangeList } from "@/components/ChangeList";
import { Card } from "@/components/Card";
import { getMonthDetail } from "@/lib/diary";
import { formatKoreanNumber, sign, diff } from "@/lib/number";

interface Props {
  params: Promise<{ name: string; month: string }>;
}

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

  const levelUp = detail.start?.combatPower ? diff(end.level, start.level) : null;
  const powerUp = detail.start?.combatPower ? diff(end.combatPower, start.combatPower) : null;
  const unionUp = detail.start?.combatPower ? diff(end.unionLevel, start.unionLevel) : null;

  return (
    <section>
      {back}
      <div className="mt-2 mb-3 flex flex-wrap items-baseline gap-x-2">
        <h1 className="text-2xl font-bold">
          {detail.name}님의 {month}월
        </h1>
        <span className="text-sm font-normal text-slate-400 whitespace-nowrap">
          ({range.from} ~ {range.to})
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card
          title="레벨"
          badge={levelUp ? `${sign(levelUp)}${levelUp.toLocaleString()}` : undefined}
          subtitle={`Lv.${end.level} (${end.expRate}%)`}
        />
        <Card
          title="전투력"
          badge={
            powerUp
              ? `${sign(powerUp)}${formatKoreanNumber(powerUp)}`
              : undefined
          }
          subtitle={formatKoreanNumber(end.combatPower)}
        />
        <Card
          title="유니온"
          badge={unionUp ? `${sign(unionUp)}${unionUp.toLocaleString()}` : undefined}
          subtitle={end.unionLevel?.toLocaleString() ?? "-"}
        />
      </div>

      <h2 className="mt-8 mb-2 font-semibold">{month}월에 바뀐 항목</h2>
      <ChangeList changes={detail.changes} />
      <nav className="mt-6 flex justify-between text-sm">
        {detail.hasPrev ? (
          <Link
            href={`/diary/${name}/months/${month - 1}`}
            className="text-sm text-maple-700 hover:underline"
          >
            ← {month - 1}월
          </Link>
        ) : (
          <span />
        )}
        {detail.hasNext && (
          <Link
            href={`/diary/${name}/months/${month + 1}`}
            className="text-sm text-maple-700 hover:underline"
          >
            {month + 1}월 →
          </Link>
        )}
      </nav>
    </section>
  );
}

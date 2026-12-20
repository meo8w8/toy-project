// 세 번째 화면: 월별 성장 기록 (1~12월 카드)
import Link from "next/link";
import { notFound } from "next/navigation";
import { EmptyState } from "@/components/EmptyState";
import { Card } from "@/components/Card";
import { formatKoreanNumber } from "@/lib/format";
import { getMonthly } from "@/lib/diary";

interface Props {
  params: Promise<{ name: string }>;
}

export default async function MonthsPage({ params }: Props) {
  const { name } = await params;
  // 월별 기록 가져오기 (1~12월)
  const data = await getMonthly(decodeURIComponent(name));
  if (!data) notFound();

  const back = (
    <Link
      href={`/diary/${name}`}
      className="text-sm text-maple-700 hover:underline"
    >
      ← 올해 요약으로
    </Link>
  );

  if (data.months.every((m) => m === null)) {
    return <EmptyState message="올해 월별 기록이 없어요." action={back} />;
  }

  return (
    <section>
      {back}
      <h1 className="mt-2 mb-6 text-2xl font-bold">
        {data.name}의 월별 성장 기록
      </h1>

      {/* TODO: 레벨/전투력 꺾은선 그래프 */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {data.months.map((m, i) =>
          m ? (
            <Card
              key={i}
              title={`${i + 1}월`}
              badge={`Lv.${m.level}`}
              subtitle={`전투력 ${formatKoreanNumber(data.bestCombat[i]?.value ?? null)}`}
              href={`/diary/${name}/months/${i + 1}`}
            />
          ) : (
            <Card key={i} title={`${i + 1}월`} subtitle="기록 없음" />
          ),
        )}
      </div>
    </section>
  );
}

// 두 번째 화면: 연초 vs 지금 전체 비교
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Card } from "@/components/Card";
import { formatKoreanNumber } from "@/lib/format";
import { getSummary } from "@/lib/diary";

// Next 15+에서는 params가 Promise<{ name: string }> 형태로 들어옴
interface Props {
  params: Promise<{ name: string }>;
}

// 이전, 이후 비교 UI
function Compare({ before, after }: { before: string; after: string }) {
  return (
    <p className="flex items-center justify-center gap-4 text-2xl font-bold">
      <span className="text-slate-400">{before}</span>
      <span className="text-slate-300">→</span>
      <span className="text-emerald-700">{after}</span>
    </p>
  );
}

export default async function SummaryPage({ params }: Props) {
  const { name } = await params;
  const s = await getSummary(decodeURIComponent(name));
  if (!s) notFound(); // 없는 캐릭터 → not-found.tsx

  // start: 1월 1일 기록, end: 지금 기록, combat: 전투력 변화 기록
  const { start, end, combat } = s;
  // 유니온 레벨 변화 계산 (둘 다 null이면 null, 하나만 null이면 null, 둘 다 있으면 차이)
  const unionUp =
    start?.unionLevel != null && end.unionLevel != null
      ? end.unionLevel - start.unionLevel
      : null;

  return (
    <section className="mx-auto max-w-xl space-y-4">
      <header className="flex items-center justify-between rounded-xl bg-white p-5 shadow-sm">
        <div>
          <p className="text-xs tracking-widest text--500">2026 메랩</p>
          <h1 className="text-2xl font-bold">{s.name}</h1>
          <p className="text-sm text-slate-500">
            {s.world} · {s.job}
          </p>
        </div>
        <div className="h-24 w-20 rounded flex justify-center items-center">
          <Image
            src={s.image}
            alt=""
            width={0}
            height={0}
            unoptimized
            className="max-w-none shrink-0"
            style={{ width: "auto", height: "auto", marginTop: "-30px" }}
          />
        </div>
      </header>

      {!start && (
        <p className="text-center text-sm text-slate-500">
          올해 만들어진 캐릭터라 1월 1일 기록이 없어요.
        </p>
      )}

      <Card title="레벨 성장">
        <Compare
          before={start ? String(start.level) : "-"}
          after={String(end.level)}
        />
      </Card>

      <Card title="전투력 변화">
        <Compare
          before={formatKoreanNumber(combat.start?.value ?? null)}
          after={formatKoreanNumber(combat.end?.value ?? null)}
        />
        {combat.best && (
          <p className="mt-2 text-center text-sm text-slate-500">
            올해 최고 {formatKoreanNumber(combat.best.value)} (
            {combat.best.date})
          </p>
        )}
      </Card>

      <Card
        title="유니온 레벨"
        badge={unionUp != null ? `+${unionUp}` : undefined}
      >
        <Compare
          before={start?.unionLevel?.toLocaleString() ?? "-"}
          after={end.unionLevel?.toLocaleString() ?? "-"}
        />
      </Card>

      <Link
        href={`/diary/${name}/months`}
        className="block rounded-lg bg-maple-700 px-6 py-3 text-center text-lg font-medium text-white hover:bg-maple-800"
      >
        월별 상세 비교
      </Link>
    </section>
  );
}

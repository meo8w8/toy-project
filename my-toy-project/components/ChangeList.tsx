// 변경사항 비교해주는 컴포넌트
import type { Change } from "@/lib/types";
import Image from "next/image";

const ORDER = ["장비", "심볼", "HEXA 코어", "유니온 챔피언"] as const;

// 전월 대비 바뀐 항목 (카테고리별로 묶어서 표시)
export function ChangeList({ changes }: { changes: Change[] }) {
  if (changes.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-slate-300 py-6 text-center text-sm text-slate-500">
        이 기간엔 바뀐 항목이 없어요.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {ORDER.map((category) => {
        const items = changes.filter((c) => c.category === category);
        if (items.length === 0) return null;
        return (
          <div key={category}>
            <h3 className="mb-1 text-sm font-semibold text-slate-500">
              {category} <span className="text--500">{items.length}</span>
            </h3>
            <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
              {items.map((c) => (
                <li
                  key={c.label}
                  className="flex items-center gap-3 px-4 py-3 text-sm"
                >
                  {c.icon ? (
                    <span className="flex h-8 w-15 shrink-0 items-center justify-center text-center text-xs leading-tight text-slate-500">
                      <Image
                        src={c.icon}
                        alt=""
                        width={0}
                        height={0}
                        unoptimized
                        style={{ width: "auto", height: "auto" }}
                      />
                    </span>
                  ) : c.type ? (
                    <span className="flex h-8 w-13 shrink-0 items-center justify-center text-center text-xs leading-tight text-slate-500 whitespace-pre-line">
                      {c.type.replace(" ", "\n").replace("(", "\n(")}
                    </span>
                  ) : (
                    <span className="h-8 w-8" />
                  )}
                  <div className="flex-1">
                    <p className="font-medium">{c.label}</p>
                    <p className="text-slate-500">
                      {c.before ?? (
                        <span className="text-emerald-600">신규</span>
                      )}
                      <span className="mx-2 text-slate-300">→</span>
                      {c.after ?? <span className="text-red-500">해제</span>}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

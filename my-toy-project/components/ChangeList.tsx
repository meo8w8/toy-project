// 변경사항 비교해주는 컴포넌트
import type { Change } from "@/lib/types";
import Image from "next/image";
import { Fragment } from "react";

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
        const change = changes.filter((c) => c.category === category);
        if (change.length === 0) return null;
        if (category == "장비") return (
          <div key={category}>
            <h3 className="mb-1 text-sm font-semibold text-slate-500">
              {category} <span className="text-slate-500">
                {change.reduce((sum, c) => sum + (c.length ?? 0), 0)}</span>
            </h3>
            <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
              {change.map((c) => {
                const added = c.added ?? [];
                const removed = c.removed ?? [];
                const isSwap = added.length === 1 && removed.length === 1; // 1개 → 1개 교체

                return (
                  <li key={c.label} className="px-4 py-3 text-sm">
                    <p className="font-medium">{c.label}</p>
                    <div className="mt-2 space-y-2">
                      {c.updated?.map((u, i) => (
                        <EquipLine key={`upd-${i}`} icon={u.after.item_icon}>
                          <span className="text-slate-900">{u.after.item_name}</span> ★{u.before.starforce}
                          <span className="mx-2 text-slate-300">→</span>
                          <span className="text-slate-900">★{u.after.starforce}</span>
                        </EquipLine>
                      ))}

                      {isSwap ? (
                        <EquipLine icon={added[0].item_icon}>
                          {removed[0].item_name} {removed[0].starforce !== "0" ? `★${removed[0].starforce}` : null}
                          <span className="mx-2 text-slate-300">→</span>
                          <span className="text-slate-900">{added[0].item_name} {added[0].starforce !== "0" ? `★${added[0].starforce}` : null}</span>
                        </EquipLine>
                      ) : (
                        <>
                          {added.map((item, i) => (
                            <EquipLine key={`add-${i}`} icon={item.item_icon}>
                              <span className="mr-2 rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700">추가</span>
                              <span className="text-slate-900">{item.item_name} {item.starforce !== "0" ? `★${item.starforce}` : null}</span>
                            </EquipLine>
                          ))}
                          {removed.map((item, i) => (
                            <EquipLine key={`del-${i}`} icon={item.item_icon}>
                              <span className="mr-2 rounded-full bg-red-50 px-2 py-0.5 text-xs font-medium text-red-600">삭제</span>
                              <span className="text-slate-400">{item.item_name} {item.starforce !== "0" ? `★${item.starforce}` : null}</span>
                            </EquipLine>
                          ))}
                        </>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        );
        return (
          <div key={category}>
            <h3 className="mb-1 text-sm font-semibold text-slate-500">
              {category} <span className="text--500">{change.length}</span>
            </h3>
            <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
              {change.map((c) => (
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
                    <p className="font-medium">
                      {!c.before && c.after ? (
                        <span className="mr-2 rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700">추가</span>
                      ) : (c.before && !c.after ? (<span className="mr-2 rounded-full bg-red-50 px-2 py-0.5 text-xs font-medium text-red-600">삭제</span>) : null)} {c.label}
                    </p>
                    <p className="text-slate-500">
                      {c.before ? (!c.after ? <span className="text-slate-400">{c.before}</span> : c.before) : null}
                      {c.before && c.after ? <span className="mx-2 text-slate-300">→</span> : null}
                      {c.after ? (
                        <span className="text-slate-700">{c.after}</span>
                      ) : null}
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

function EquipLine({ icon, children }: { icon?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-8 w-10 shrink-0 items-center justify-center">
        {icon && (
          <Image src={icon} alt="" width={0} height={0} unoptimized
            style={{ width: "auto", height: "auto" }} />
        )}
      </span>
      <p className="text-slate-500">{children}</p>
    </div>
  );
}
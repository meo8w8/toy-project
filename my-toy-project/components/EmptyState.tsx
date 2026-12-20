// 기록이 없을 때
import type { ReactNode } from "react";

export function EmptyState({
  message,
  action,
}: {
  message: string;
  action?: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 py-12 text-center text-slate-500">
      <p>{message}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

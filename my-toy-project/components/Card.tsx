// 카드 UI 공통 컴포넌트
import Link from "next/link";
import type { ReactNode } from "react";

interface Cards {
  title: string;
  subtitle?: string;
  badge?: string;
  href?: string; // 있으면 클릭 시 이동
  children?: ReactNode;
}

// 공통 미션 1: 챔피언 목록 / 스케줄 요약 등에서 재사용
export function Card({ title, subtitle, badge, href, children }: Cards) {
  const body = (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">{title}</h3>
        {badge && (
          <span className="rounded bg-maple-100 px-2 py-0.5 text-xs font-bold text-maple-700">
            {badge}
          </span>
        )}
      </div>
      {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
      {children && <div className="mt-3">{children}</div>}
    </div>
  );
  return href ? <Link href={href}>{body}</Link> : body;
}

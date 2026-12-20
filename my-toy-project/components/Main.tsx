// 메인 화면
"use client";

import { SearchForm } from "./SearchForm";
import { useState } from "react";

export default function Main({ message }: { message?: string }) {
  const [error, setError] = useState("");

  return (
    <div className="mx-auto flex max-w-4xl flex-col items-center justify-center gap-4 px-4 py-16 text-center">
      <p className="text-sm tracking-widest text-maple-700">
        MAPLE WRAPPED 2026
      </p>
      <h1 className="mt-2 text-3xl font-bold">꿈꾸던 용사가 되었나요?</h1>
      <p className="mt-2 text-slate-500">올해, 당신의 여정을 확인해보세요</p>
      <div className="mt-8">
        <SearchForm onError={setError} />
        {error || message ? (
          <p className="mt-2 text-slate-500 text-sm text-left">
            {error || message}
          </p>
        ) : null}
      </div>
    </div>
  );
}

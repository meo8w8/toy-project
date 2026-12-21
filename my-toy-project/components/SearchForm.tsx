// 검색 버튼 + 입력창
"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState, type SubmitEvent } from "react";
import { Button } from "./Button";

export function SearchForm({
  btnName = "검색",
  onError,
}: {
  btnName?: string;
  onError?: (error: string) => void;
}) {
  const router = useRouter();
  const params = useParams<{ name?: string }>();
  const [name, setName] = useState(
    params.name ? decodeURIComponent(params.name) : "",
  );

  useEffect(() => {
    // 검색창 초기화 (eslint 규칙에 위배돼서 아래 주석 추가)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setName("");
  }, []);

  // 검색 버튼 클릭 시 동작
  const onSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    // 검색어가 비어있으면 에러 메시지 출력
    if (!name.trim()) {
      onError?.("⚠️ 캐릭터명을 입력해주세요.");
      return;
    }
    router.push(`/diary/${encodeURIComponent(name.trim())}`);
  };

  return (
    <form onSubmit={onSubmit} className="flex gap-2">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="캐릭터명"
        className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2"
      />
      <Button type="submit" className="shrink-0 whitespace-nowrap">{btnName}</Button>
    </form>
  );
}

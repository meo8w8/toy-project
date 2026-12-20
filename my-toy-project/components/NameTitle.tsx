// 로딩 중에 캐릭터명 표시를 위해 따로 분리
"use client";

import { useParams } from "next/navigation";

export default function NameTitle() {
  const params = useParams<{ name: string }>();
  const name = params?.name ? decodeURIComponent(params.name) : "";

  return (
    <h1 className="mt-2 text-3xl font-bold">
      {name}님의 <span className="text-maple-700">메랩</span>
    </h1>
  );
}

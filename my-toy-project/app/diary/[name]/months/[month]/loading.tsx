// 네 번째 화면: 로딩
"use client";

import { Suspense } from "react";
import { useParams } from "next/navigation";
import LoadingMessages from "@/components/LoadingMessages";
import NameTitle from "@/components/NameTitle";

const MESSAGES = (month: string) => [
  `${month}월의 일지를 펼치는 중`,
  `${month}월에 무엇이 달라졌는지 살펴보는 중`,
  "바뀐 장비를 하나씩 확인하는 중",
  "그달의 작은 성장을 모으는 중",
  "전후를 나란히 비교하는 중",
];

export default function Loading() {
  const { month } = useParams<{ month: string }>();

  return (
    <LoadingMessages
      messages={MESSAGES(month || "")}
      title={
        <Suspense fallback={<div className="mt-2 h-9"></div>}>
          <NameTitle />
        </Suspense>
      }
    />
  );
}

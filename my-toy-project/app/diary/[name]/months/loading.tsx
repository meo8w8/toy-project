// 세 번째 화면: 로딩
import { Suspense } from "react";
import LoadingMessages from "@/components/LoadingMessages";
import NameTitle from "@/components/NameTitle";

const MESSAGES = [
  "열두 달의 페이지를 넘기는 중",
  "달력 위에 발자국을 찍는 중",
  "달마다 쌓인 경험치를 세는 중",
  "계절별로 기록을 나누는 중",
  "가장 많이 자란 달을 찾는 중",
];

export default function Loading() {
  return (
    <LoadingMessages
      messages={MESSAGES}
      title={
        <Suspense fallback={<div className="mt-2 h-9"></div>}>
          <NameTitle />
        </Suspense>
      }
    />
  );
}

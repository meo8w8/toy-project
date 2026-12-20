// 두 번째 화면: 로딩
import { Suspense } from "react";
import LoadingMessages from "@/components/LoadingMessages";
import NameTitle from "@/components/NameTitle";

const MESSAGES = [
  "한 해 기록을 펼치는 중",
  "지난 계절의 경험치를 모으는 중",
  "1월의 첫 사냥터를 떠올리는 중",
  "레벨업의 순간들을 되짚는 중",
  "한 페이지씩 일지를 넘기는 중",
  "잊고 있던 성장을 찾는 중",
  "작년의 나와 올해의 나를 나란히 놓는 중",
  "흩어진 기록을 한 권으로 엮는 중",
  "열두 달의 발자국을 따라가는 중",
  "마지막 장에 오늘을 적는 중",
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

// 에러 발생 시(API 호출 실패 시) 보여주는 화면
"use client";

import Link from "next/link";
import { Button } from "@/components/Button";

type ErrorInfo = {
  status: number;
  name: string;
  description: string;
  userMessage: string;
};

const ERRORS: Record<string, ErrorInfo> = {
  OPENAPI00001: {
    status: 500,
    name: "Internal Server Error",
    description: "서버 내부 오류",
    userMessage:
      "넥슨 서버에 일시적인 문제가 생겼어요. 잠시 후 다시 시도해 주세요.",
  },
  OPENAPI00002: {
    status: 403,
    name: "Forbidden",
    description: "권한이 없는 경우",
    userMessage: "이 정보를 조회할 권한이 없어요.",
  },
  OPENAPI00003: {
    status: 400,
    name: "Bad Request",
    description: "유효하지 않은 식별자",
    userMessage: "캐릭터를 찾을 수 없어요. 캐릭터명을 확인해 주세요.",
  },
  OPENAPI00004: {
    status: 400,
    name: "Bad Request",
    description: "파라미터 누락 또는 유효하지 않음",
    userMessage: "입력값이 올바르지 않아요. 캐릭터명이나 날짜를 확인해 주세요.",
  },
  OPENAPI00005: {
    status: 400,
    name: "Bad Request",
    description: "유효하지 않은 API KEY",
    userMessage: "API 설정에 문제가 있어요. 관리자에게 문의해 주세요.",
  },
  OPENAPI00006: {
    status: 400,
    name: "Bad Request",
    description: "유효하지 않은 게임 또는 API PATH",
    userMessage: "잘못된 요청이에요.",
  },
  OPENAPI00007: {
    status: 429,
    name: "Too Many Requests",
    description: "API 호출량 초과",
    userMessage: "요청이 너무 많아요. 잠시 후 다시 시도해 주세요.",
  },
  OPENAPI00009: {
    status: 400,
    name: "Bad Request",
    description: "데이터 준비 중",
    userMessage: "아직 데이터가 준비되지 않았어요. 잠시 후 다시 확인해 주세요.",
  },
  OPENAPI00010: {
    status: 400,
    name: "Bad Request",
    description: "게임 점검 중",
    userMessage: "메이플스토리 점검 중이에요. 점검이 끝난 뒤 이용해 주세요.",
  },
  OPENAPI00011: {
    status: 503,
    name: "Service Unavailable",
    description: "API 점검 중",
    userMessage: "넥슨 OpenAPI 점검 중이에요. 점검이 끝난 뒤 이용해 주세요.",
  },
};

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="rounded-xl border border-red-200 bg-red-50 py-12 text-center">
      <p className="font-semibold text-red-700">기록을 불러오지 못했어요.</p>
      <p className="mt-1 text-sm text-red-500">
        {ERRORS[error.message]?.userMessage ??
          "잠시 후 다시 시도해 주세요. " + error.message}
      </p>
      <div className="mt-4 flex justify-center gap-2">
        <Button onClick={reset}>다시 시도</Button>
        <Link href="/">
          <Button variant="secondary">처음으로</Button>
        </Link>
      </div>
    </div>
  );
}

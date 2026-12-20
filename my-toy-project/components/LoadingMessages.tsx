// 로딩화면 공통
"use client";

import { useEffect, useState } from "react";

const INTERVAL_MS = 3600;
const FADE_MS = 400;

export default function LoadingMessages({
  messages,
  title,
}: {
  messages: string[];
  title?: React.ReactNode;
}) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  // 로딩메시지 순환 로직
  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % messages.length);
        setVisible(true);
      }, FADE_MS);
    }, INTERVAL_MS);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center gap-4 px-4 py-16 text-center">
      {title}
      <p
        className={`mt-2 text-slate-500 transition-opacity ${visible ? "opacity-100" : "opacity-0"}`}
        style={{ transitionDuration: `${FADE_MS}ms` }}
      >
        {messages[index]}
        <span key={index} className="ml-1 animate-dots"></span>
      </p>

      <style>
        {`
          .animate-dots {
            --dot-cycle: 1.4s;
            --dot-repeat: 2;
            --dot-delay: 0.4s;
          }
          .animate-dots::after {
            content: "";
            display: inline-block;
            width: 1em;
            text-align: left;
            animation: dots var(--dot-cycle) steps(1, end) var(--dot-delay) var(--dot-repeat);
          }
          @keyframes dots {
            0% {
              content: "";
            }
            25% {
              content: ".";
            }
            50% {
              content: "..";
            }
            75% {
              content: "...";
            }
          }
        `}
      </style>
    </div>
  );
}

// 버튼 UI 공통 컴포넌트
import type { ButtonHTMLAttributes } from "react";

type variant = "primary" | "secondary" | "ghost";
type size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: variant;
  size?: size;
}

const VARIANT: Record<variant, string> = {
  primary: "bg-maple-700 text-white hover:bg-maple-800",
  secondary: "bg-white border border-slate-300 hover:bg-slate-100",
  ghost: "hover:bg-slate-100",
};

const SIZE: Record<size, string> = {
  sm: "px-2 py-1 text-sm",
  md: "px-4 py-2",
  lg: "px-6 py-3 text-lg",
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  ...rest
}: ButtonProps) {
  return (
    <button
      className={`rounded-lg font-medium transition disabled:opacity-50 cursor-pointer ${VARIANT[variant]} ${SIZE[size]} ${className}`}
      {...rest}
    />
  );
}

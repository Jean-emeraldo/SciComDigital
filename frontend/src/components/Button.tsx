import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline" | "success";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: Variant;
}

const styles: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-[#10d4a4] to-[#1473e6] text-white shadow-[0_8px_25px_rgba(16,212,164,0.35)] hover:brightness-110",
  secondary:
    "bg-white text-slate-900 shadow-md hover:bg-slate-100",
  outline:
    "border border-white/30 bg-white/5 text-white backdrop-blur-sm hover:border-white/60 hover:bg-white/10",
  success:
    "bg-[#10b981] text-white shadow-sm hover:bg-[#059669]",
};

export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition active:scale-95 disabled:opacity-50 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

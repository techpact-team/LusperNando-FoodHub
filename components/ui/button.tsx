import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type ButtonSize = "sm" | "md";

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(
    "inline-flex items-center justify-center rounded-xl font-bold transition focus:outline-none focus:ring-2 focus:ring-gold-300 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-55",
    size === "sm" ? "h-9 gap-2 px-3 text-sm" : "h-11 gap-2 px-5 text-sm",
    variant === "primary" && "bg-gold-400 text-ink shadow-[0_12px_28px_rgba(212,160,23,0.26)] hover:bg-gold-500",
    variant === "secondary" && "border border-slate-200 bg-white text-ink hover:border-gold-200 hover:bg-gold-50",
    variant === "ghost" && "bg-transparent text-slate-600 hover:bg-white hover:text-ink",
    variant === "danger" && "bg-red-600 text-white hover:bg-red-700",
    className,
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
}) {
  return <button className={buttonStyles({ variant, size, className })} {...props} />;
}

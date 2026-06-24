import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type BadgeTone = "gold" | "green" | "slate" | "red" | "amber";

export function Badge({
  tone = "slate",
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement> & { tone?: BadgeTone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-bold",
        tone === "gold" && "border-gold-200 bg-gold-50 text-gold-800",
        tone === "green" && "border-green-200 bg-green-50 text-green-700",
        tone === "slate" && "border-slate-200 bg-slate-50 text-slate-600",
        tone === "red" && "border-red-200 bg-red-50 text-red-700",
        tone === "amber" && "border-amber-200 bg-amber-50 text-amber-700",
        className,
      )}
      {...props}
    />
  );
}

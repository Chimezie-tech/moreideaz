import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-xl border border-edge bg-white/5 px-4 text-sm text-ink placeholder:text-ink-muted focus:border-pulse/60 focus:outline-none focus:ring-2 focus:ring-pulse/20",
        className
      )}
      {...props}
    />
  );
}
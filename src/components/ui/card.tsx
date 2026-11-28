import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-edge bg-white/[0.03] backdrop-blur-xl",
        className
      )}
      {...props}
    />
  );
}
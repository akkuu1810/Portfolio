import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[2px] border border-rule px-[var(--space-xs)] py-[var(--space-2xs)] text-[0.8125rem] leading-none text-ink-2",
        className,
      )}
    >
      {children}
    </span>
  );
}

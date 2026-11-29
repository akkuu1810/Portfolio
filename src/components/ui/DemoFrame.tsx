import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type DemoFrameProps = {
  title: string;
  /** Short line explaining what the visitor can do. */
  hint?: string;
  toolbar?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
};

/**
 * A printed sheet around an interactive demo, crop-marked at its corners.
 * Every demo is labelled as an illustrative recreation so mock data is never
 * mistaken for client data.
 */
export function DemoFrame({ title, hint, toolbar, children, className, bodyClassName }: DemoFrameProps) {
  return (
    <figure className={cn("crop crop--sheet sheet m-0", className)}>
      <div className="flex flex-wrap items-center gap-x-[var(--space-md)] gap-y-[var(--space-xs)] border-b border-rule px-[var(--space-md)] py-[var(--space-sm)]">
        <figcaption className="text-sm font-medium text-ink">{title}</figcaption>
        {toolbar ? <div className="ml-auto flex flex-wrap items-center gap-[var(--space-xs)]">{toolbar}</div> : null}
      </div>
      <div className={cn("relative overflow-hidden", bodyClassName)}>{children}</div>
      <div className="flex flex-wrap items-center justify-between gap-[var(--space-xs)] border-t border-rule px-[var(--space-md)] py-[var(--space-xs)] text-[0.8125rem] text-muted">
        <span>{hint}</span>
        <span>Illustrative recreation, no client code or data</span>
      </div>
    </figure>
  );
}

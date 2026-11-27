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
 * Window chrome around an interactive demo. Every demo is labelled as an
 * illustrative recreation so mock data is never mistaken for client data.
 */
export function DemoFrame({ title, hint, toolbar, children, className, bodyClassName }: DemoFrameProps) {
  return (
    <figure className={cn("card overflow-hidden", className)}>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line bg-surface-2/60 px-4 py-2.5">
        <span aria-hidden className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
        </span>
        <figcaption className="font-mono text-xs text-muted">{title}</figcaption>
        {toolbar ? <div className="ml-auto flex flex-wrap items-center gap-2">{toolbar}</div> : null}
      </div>
      <div className={cn("relative", bodyClassName)}>{children}</div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-4 py-2 font-mono text-[11px] text-faint">
        <span>{hint}</span>
        <span>Illustrative recreation · no client code or data</span>
      </div>
    </figure>
  );
}

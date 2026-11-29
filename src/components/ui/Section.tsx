import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionProps = {
  id: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
  /** "split": the head on the left, its line on the right. "stacked": the line under the head. */
  head?: "split" | "stacked";
  /** Block padding: one of the three section gaps, so neighbouring seams differ. */
  space?: "s" | "m" | "l";
};

const spaceClass = { s: "py-[var(--section-gap-s)]", m: "py-[var(--section-gap)]", l: "py-[var(--section-gap-l)]" };

/** A page section: the heading announces itself, then the body. No label above it. */
export function Section({ id, title, intro, children, className, head = "split", space = "m" }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={cn(spaceClass[space], className)}>
      <div className="container-page">
        <header
          className={cn(
            "mb-[var(--space-2xl)] grid gap-[var(--space-md)]",
            head === "split" && "lg:grid-cols-12 lg:items-end lg:gap-[var(--gap-columns)]",
          )}
          data-reveal
        >
          <h2 id={headingId} className={cn(head === "split" && "lg:col-span-6")}>
            {title}
          </h2>
          {intro ? (
            <p className={cn("text-ink-2", head === "split" ? "lg:col-span-5 lg:col-start-8" : "lead max-w-[60ch]")}>
              {intro}
            </p>
          ) : null}
        </header>
        {children}
      </div>
    </section>
  );
}

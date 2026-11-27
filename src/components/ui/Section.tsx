import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionProps = {
  id: string;
  index: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
};

/** Page section with a numbered mono eyebrow and a consistent heading scale. */
export function Section({ id, index, eyebrow, title, intro, children, className }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={cn("py-20 sm:py-28", className)}>
      <div className="container-page">
        <header className="mb-10 max-w-3xl sm:mb-14" data-reveal>
          <p className="eyebrow flex items-center gap-3">
            <span className="text-accent">{index}</span>
            <span aria-hidden className="h-px w-8 bg-line-strong" />
            {eyebrow}
          </p>
          <h2
            id={headingId}
            className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-[2.75rem] sm:leading-[1.08]"
          >
            {title}
          </h2>
          {intro ? <p className="mt-4 text-base text-muted text-pretty sm:text-lg">{intro}</p> : null}
        </header>
        {children}
      </div>
    </section>
  );
}

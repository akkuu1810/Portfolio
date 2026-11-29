import type { ReactNode } from "react";
import { Section } from "@/components/ui/Section";
import { ComponentTree } from "./ComponentTree";
import { ButtonPlayground } from "./ButtonPlayground";
import { ContrastAudit } from "./ContrastAudit";
import { PerfReadout } from "./PerfReadout";
import { Deferred } from "@/components/ui/Deferred";
import { cn } from "@/lib/cn";

/** One working principle: its title, the one line, and the live piece that proves it. */
function Principle({
  title,
  line,
  children,
  className,
}: {
  title: string;
  line: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <article className={cn("card flex flex-col p-[var(--space-lg)] sm:p-[var(--space-xl)]", className)} data-reveal>
      <h3>{title}</h3>
      <p className="mt-[var(--space-xs)] mb-[var(--space-lg)] text-ink-2">{line}</p>
      <div className="mt-auto">{children}</div>
    </article>
  );
}

const testLayers = [
  { tool: "Playwright", scope: "Critical user flows, end to end", w: "w-[38%]" },
  { tool: "React Testing Library", scope: "Components as users use them", w: "w-[66%]" },
  { tool: "Vitest", scope: "Pure logic: state machines, utils", w: "w-full" },
];

export function Approach() {
  return (
    <Section
      id="approach"
      title="How I build frontends, demonstrated on this site."
      className="cv-auto border-t border-rule"
      intro="Every card below is wired to the page you're reading. Switch the theme in the header and watch the contrast audit re-run."
    >
      <div className="grid gap-[var(--gap-columns)] lg:grid-cols-12">
        <Principle
          title="Architecture before components"
          line="Server components by default, client islands only where there's interaction, logic in pure modules."
          className="lg:col-span-7"
        >
          <div className="max-h-[300px] overflow-auto rounded-[2px] bg-paper-2 p-[var(--space-xs)]">
            <Deferred minHeight={260}>
              <ComponentTree />
            </Deferred>
          </div>
        </Principle>
        <Principle
          title="Reusable, typed components"
          line="A small variant API instead of one-off styles: the approach behind the ~30% team-efficiency gain on ONVIX."
          className="lg:col-span-5"
        >
          <Deferred minHeight={290}>
            <ButtonPlayground />
          </Deferred>
        </Principle>
        <Principle title="Accessible by default" line="Contrast, focus and semantics are checked, not hoped for." className="lg:col-span-4">
          <Deferred minHeight={260}>
            <ContrastAudit />
          </Deferred>
        </Principle>
        <Principle title="Performance as a budget" line="No UI library, no animation library, lazy demos." className="lg:col-span-4">
          <Deferred minHeight={260}>
            <PerfReadout />
          </Deferred>
        </Principle>
        <Principle title="Tests where regressions hurt" line="The layers I used on ONVIX to keep critical flows from regressing." className="lg:col-span-4">
          <ul className="space-y-[var(--space-sm)]">
            {testLayers.map((l) => (
              <li key={l.tool}>
                <div className={cn("mx-auto rounded-[2px] border border-ink px-[var(--space-sm)] py-[var(--space-xs)] text-center", l.w)}>
                  <span className="block text-sm font-medium">{l.tool}</span>
                </div>
                <p className="mt-[var(--space-2xs)] text-center text-[0.8125rem] text-muted">{l.scope}</p>
              </li>
            ))}
          </ul>
          <p className="mt-[var(--space-md)] text-sm text-ink-2">This repo: 34 Vitest tests, run on every push.</p>
        </Principle>
      </div>
    </Section>
  );
}

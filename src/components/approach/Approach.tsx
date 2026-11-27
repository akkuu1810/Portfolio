import type { ReactNode } from "react";
import { Section } from "@/components/ui/Section";
import { ComponentTree } from "./ComponentTree";
import { ButtonPlayground } from "./ButtonPlayground";
import { ContrastAudit } from "./ContrastAudit";
import { PerfReadout } from "./PerfReadout";
import { Deferred } from "@/components/ui/Deferred";
import { cn } from "@/lib/cn";

function Principle({
  n,
  title,
  line,
  children,
  className,
}: {
  n: string;
  title: string;
  line: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <article className={cn("card flex flex-col p-5 sm:p-6", className)} data-reveal>
      <p className="font-mono text-[11px] text-accent">{n}</p>
      <h3 className="mt-1 text-lg font-semibold tracking-tight">{title}</h3>
      <p className="mt-1 mb-5 text-sm text-muted">{line}</p>
      <div>{children}</div>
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
      index="02"
      eyebrow="Engineering approach"
      title="How I build frontends — demonstrated on this site."
      className="cv-auto"
      intro="Every card below is wired to the page you're reading. Switch the theme in the header and watch the contrast audit re-run."
    >
      <div className="grid gap-5 lg:grid-cols-6">
        <Principle
          n="A"
          title="Architecture before components"
          line="Server components by default, client islands only where there's interaction, logic in pure modules."
          className="lg:col-span-3"
        >
          <div className="max-h-[300px] overflow-auto rounded-lg border border-line bg-bg p-2">
            <Deferred minHeight={260}>
              <ComponentTree />
            </Deferred>
          </div>
        </Principle>
        <Principle
          n="B"
          title="Reusable, typed components"
          line="A small variant API instead of one-off styles — the approach behind the ~30% team-efficiency gain on ONVIX."
          className="lg:col-span-3"
        >
          <Deferred minHeight={290}>
            <ButtonPlayground />
          </Deferred>
        </Principle>
        <Principle n="C" title="Accessible by default" line="Contrast, focus and semantics are checked, not hoped for." className="lg:col-span-2">
          <Deferred minHeight={260}>
            <ContrastAudit />
          </Deferred>
        </Principle>
        <Principle n="D" title="Performance as a budget" line="No UI library, no animation library, lazy demos." className="lg:col-span-2">
          <Deferred minHeight={260}>
            <PerfReadout />
          </Deferred>
        </Principle>
        <Principle n="E" title="Tests where regressions hurt" line="The layers I used on ONVIX to keep critical flows from regressing." className="lg:col-span-2">
          <ul className="space-y-3">
            {testLayers.map((l) => (
              <li key={l.tool}>
                <div className={cn("mx-auto rounded-md border border-line bg-surface-2 px-3 py-2 text-center", l.w)}>
                  <span className="block text-xs font-medium">{l.tool}</span>
                </div>
                <p className="mt-1 text-center text-[11px] text-faint">{l.scope}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 font-mono text-[11px] text-muted">this repo: 25 Vitest tests · run on every push</p>
        </Principle>
      </div>
    </Section>
  );
}

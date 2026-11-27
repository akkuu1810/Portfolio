"use client";

import { useState } from "react";
import { Section } from "@/components/ui/Section";
import { projectNames, stack, type ProjectId } from "@/content/stack";
import { cn } from "@/lib/cn";

const projectIds = Object.keys(projectNames) as ProjectId[];

export function StackMap() {
  const [focus, setFocus] = useState<ProjectId | null>(null);

  return (
    <Section
      id="stack"
      index="03"
      eyebrow="Stack"
      className="cv-auto"
      title="Tools, mapped to where I used them in production."
      intro="Filter by project to see the stack each one ran on — no skill bars, just usage."
    >
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Highlight a project's stack">
        <button
          type="button"
          aria-pressed={focus === null}
          onClick={() => setFocus(null)}
          className={cn("h-8 rounded-full border px-3 text-xs", focus === null ? "border-fg bg-fg text-bg" : "border-line text-muted hover:text-fg")}
        >
          All
        </button>
        {projectIds.map((p) => (
          <button
            key={p}
            type="button"
            aria-pressed={focus === p}
            onClick={() => setFocus((f) => (f === p ? null : p))}
            className={cn("h-8 rounded-full border px-3 text-xs", focus === p ? "border-accent bg-accent-soft text-fg" : "border-line text-muted hover:text-fg")}
          >
            {projectNames[p]}
          </button>
        ))}
      </div>

      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {stack.map((layer) => (
          <div key={layer.layer} className="bg-bg p-5 sm:p-6">
            <h3 className="text-sm font-semibold">{layer.layer}</h3>
            <p className="text-xs text-faint">{layer.blurb}</p>
            <ul className="mt-4 space-y-2">
              {layer.items.map((item) => {
                const active = focus === null || item.usedIn.includes(focus);
                return (
                  <li
                    key={item.name}
                    className={cn("flex items-center justify-between gap-3 transition-opacity duration-300", !active && "opacity-25")}
                  >
                    <span className="text-sm">{item.name}</span>
                    <span className="flex shrink-0 gap-1" aria-label={item.usedIn.length ? `Used in ${item.usedIn.map((p) => projectNames[p]).join(", ")}` : "Used in earlier roles"}>
                      {item.usedIn.length === 0 ? (
                        <span className="font-mono text-[10px] text-faint">earlier roles</span>
                      ) : (
                        projectIds.map((p) => (
                          <span
                            key={p}
                            title={projectNames[p]}
                            className={cn(
                              "size-1.5 rounded-full",
                              item.usedIn.includes(p) ? (focus === p ? "bg-accent" : "bg-fg/70") : "bg-line-strong/60",
                            )}
                          />
                        ))
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-3 font-mono text-[11px] text-faint">
        dots = {projectIds.map((p) => projectNames[p]).join(" · ")}
      </p>
    </Section>
  );
}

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
      className="cv-auto border-t border-rule"
      head="stacked"
      title="Tools, mapped to where I used them in production."
      intro="Filter by project to see the stack each one ran on: no skill bars, just usage."
    >
      <div className="mb-[var(--space-xl)] flex flex-wrap gap-[var(--space-xs)]" role="group" aria-label="Highlight a project's stack">
        <button
          type="button"
          aria-pressed={focus === null}
          onClick={() => setFocus(null)}
          className={cn("btn btn--small", focus === null && "bg-ink text-paper hover:bg-ink-2")}
        >
          All
        </button>
        {projectIds.map((p) => (
          <button
            key={p}
            type="button"
            aria-pressed={focus === p}
            onClick={() => setFocus((f) => (f === p ? null : p))}
            className={cn("btn btn--small", focus === p && "bg-ink text-paper hover:bg-ink-2")}
          >
            {projectNames[p]}
          </button>
        ))}
      </div>

      <div className="grid gap-x-[var(--gap-columns)] gap-y-[var(--space-2xl)] sm:grid-cols-2 lg:grid-cols-3">
        {stack.map((layer) => (
          <div key={layer.layer}>
            <h3>{layer.layer}</h3>
            <p className="mt-[var(--space-2xs)] text-sm text-muted">{layer.blurb}</p>
            <ul className="set mt-[var(--space-md)]">
              {layer.items.map((item) => {
                const active = focus === null || item.usedIn.includes(focus);
                return (
                  <li
                    key={item.name}
                    className={cn(
                      "flex min-h-11 items-center justify-between gap-[var(--space-sm)] transition-opacity duration-[var(--dur-short)]",
                      !active && "opacity-30",
                    )}
                  >
                    <span>{item.name}</span>
                    <span
                      className="flex shrink-0 gap-[var(--space-2xs)]"
                      aria-label={item.usedIn.length ? `Used in ${item.usedIn.map((p) => projectNames[p]).join(", ")}` : "Used in earlier roles"}
                    >
                      {item.usedIn.length === 0 ? (
                        <span className="text-[0.8125rem] text-muted">earlier roles</span>
                      ) : (
                        projectIds.map((p) => (
                          <span
                            key={p}
                            title={projectNames[p]}
                            className={cn(
                              "size-2",
                              item.usedIn.includes(p) ? (focus === p ? "bg-accent" : "bg-ink") : "border border-rule",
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
      <p className="mt-[var(--space-xl)] text-sm text-muted">
        The squares, left to right: {projectIds.map((p) => projectNames[p]).join(", ")}.
      </p>
    </Section>
  );
}

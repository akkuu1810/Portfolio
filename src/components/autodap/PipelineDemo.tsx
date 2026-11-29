"use client";

import { useEffect, useRef, useState } from "react";
import { DemoFrame } from "@/components/ui/DemoFrame";
import { Segmented } from "@/components/ui/Segmented";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

type Mode = "before" | "after";

const stages = [
  { id: "ui", label: "React UI", sub: "Fuse React", color: "var(--c-users)" },
  { id: "api", label: "Node.js API", sub: "data endpoints", color: "var(--c-core)" },
  { id: "sql", label: "SQL", sub: "stored procedures", color: "var(--c-db)" },
] as const;

/** Relative durations: "after" is ~30% faster, the measured outcome. */
const duration: Record<Mode, number> = { before: 2000, after: 1400 };

export function PipelineDemo() {
  const [mode, setMode] = useState<Mode>("before");
  const [running, setRunning] = useState(false);
  const [runs, setRuns] = useState<Partial<Record<Mode, number>>>({});
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const send = () => {
    setRunning(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setRunning(false);
      setRuns((r) => ({ ...r, [mode]: duration[mode] }));
    }, duration[mode]);
  };

  return (
    <DemoFrame title="AutoDap data retrieval path" hint="Send a request before and after the optimisation">
      <div className="p-4 sm:p-6">
        <div className="flex flex-wrap items-center gap-3">
          <Segmented
            label="Version"
            size="sm"
            value={mode}
            onChange={(m) => {
              setMode(m);
              setRunning(false);
              clearTimeout(timer.current);
            }}
            options={[
              { value: "before", label: "Before" },
              { value: "after", label: "After optimisation" },
            ]}
          />
          <button
            type="button"
            onClick={send}
            disabled={running}
            className="inline-flex h-9 items-center gap-1.5 rounded-[2px] bg-ink px-3 text-sm font-medium text-paper hover:bg-ink-2 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-55"
          >
            <Icon name="bolt" size={13} /> {running ? "Fetching…" : "Send request"}
          </button>
        </div>

        {/* Pipeline */}
        <div className="relative mt-6">
          <div aria-hidden className="absolute top-1/2 right-[8%] left-[8%] h-px -translate-y-1/2 bg-ink/40" />
          {running ? (
            <span
              aria-hidden
              key={`${mode}-${String(running)}`}
              className="absolute top-1/2 right-[8%] left-[8%] h-0.5 origin-left -translate-y-1/2 bg-accent"
              style={{ animation: `grow-x ${duration[mode]}ms var(--ease-in-out) both` }}
            />
          ) : null}
          <ol className="relative grid grid-cols-3 gap-3">
            {stages.map((s) => (
              <li key={s.id} className="flex justify-center">
                <span
                  className={cn(
                    "w-full max-w-[150px] rounded-[3px] border bg-paper-hi px-3 py-3 text-center",
                    s.id === "sql" && mode === "after" ? "border-db" : "border-ink/40",
                  )}
                >
                  <span aria-hidden className="mx-auto mb-1.5 block size-2" style={{ background: s.color }} />
                  <span className="block text-xs font-semibold sm:text-sm">{s.label}</span>
                  <span className="block text-xs text-muted">{s.sub}</span>
                  {s.id === "sql" && mode === "after" ? (
                    <span className="mt-1 block text-[11px] font-medium text-db">Optimised</span>
                  ) : null}
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* Comparison */}
        <dl className="mt-7 space-y-3">
          {(["before", "after"] as const).map((m) => (
            <div key={m} className="grid grid-cols-[64px_1fr_44px] items-center gap-3">
              <dt className="text-sm text-ink-2">{m === "after" ? "After" : "Before"}</dt>
              <dd className="m-0 h-2.5 overflow-hidden bg-paper-3">
                <span
                  className={cn("block h-full w-full origin-left transition-transform duration-[var(--dur-long)] ease-[var(--ease-out)]", m === "after" ? "bg-db" : "bg-muted")}
                  style={{ transform: `scaleX(${runs[m] ? duration[m] / duration.before : 0})` }}
                />
              </dd>
              <dd className="m-0 text-right text-sm tabular-nums text-ink-2">{runs[m] ? (m === "after" ? "−30%" : "base") : ""}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-ink-2" aria-live="polite">
          {runs.before && runs.after
            ? "Same request, ~30% faster data retrieval after tuning the Node.js endpoints and SQL stored procedures."
            : "Run both versions to compare. Timings are relative; ~30% is the measured improvement."}
        </p>
      </div>
    </DemoFrame>
  );
}

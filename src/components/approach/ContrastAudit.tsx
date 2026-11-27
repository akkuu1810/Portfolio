"use client";

import { useSyncExternalStore } from "react";
import { subscribeTheme, useTheme } from "@/components/layout/ThemeToggle";
import { contrastRatio, wcagLevel } from "@/lib/contrast";
import { cn } from "@/lib/cn";

const pairs = [
  { fg: "--text", bg: "--bg", label: "Body text" },
  { fg: "--text-muted", bg: "--bg", label: "Secondary text" },
  { fg: "--text-faint", bg: "--surface", label: "Captions" },
  { fg: "--accent", bg: "--bg", label: "Accent / links" },
];

type Row = { label: string; fg: string; bg: string; ratio: number };

/** Snapshot of the live token values as a primitive string, so React can compare it cheaply. */
function readTokens(): string {
  const cs = getComputedStyle(document.documentElement);
  return pairs.map((p) => `${cs.getPropertyValue(p.fg).trim()},${cs.getPropertyValue(p.bg).trim()}`).join("|");
}

/** Reads this page's live CSS tokens and grades them — updates when you switch theme. */
export function ContrastAudit() {
  const theme = useTheme();
  const snapshot = useSyncExternalStore(subscribeTheme, readTokens, () => "");
  const rows: Row[] = snapshot
    ? snapshot.split("|").map((pair, i) => {
        const [fg = "", bg = ""] = pair.split(",");
        return { label: pairs[i]!.label, fg, bg, ratio: contrastRatio(fg, bg) ?? 0 };
      })
    : [];

  return (
    <div>
      <p className="mb-3 font-mono text-[11px] text-faint">live · {theme} theme · computed from CSS variables</p>
      <ul className="space-y-1.5">
        {rows.map((r) => {
          const level = wcagLevel(r.ratio);
          return (
            <li key={r.label} className="flex items-center gap-3 rounded-lg border border-line px-3 py-2">
              <span className="grid size-7 shrink-0 place-items-center rounded-md border border-line text-xs font-semibold" style={{ color: r.fg, background: r.bg }}>
                Aa
              </span>
              <span className="min-w-0 flex-1 truncate text-xs">{r.label}</span>
              <span className="font-mono text-[11px] text-muted">{r.ratio.toFixed(2)}:1</span>
              <span
                className={cn(
                  "w-12 rounded px-1.5 py-0.5 text-center font-mono text-[10px]",
                  level === "Fail" ? "bg-danger/15 text-danger" : "bg-ok/15 text-ok",
                )}
              >
                {level}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-xs text-muted">The same pairs are asserted in a unit test, so a palette change can&apos;t silently break AA.</p>
    </div>
  );
}

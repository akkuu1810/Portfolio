"use client";

import { useSyncExternalStore } from "react";
import { subscribeTheme, useTheme } from "@/components/layout/ThemeToggle";
import { contrastRatio, wcagLevel } from "@/lib/contrast";
import { cn } from "@/lib/cn";

const pairs = [
  { fg: "--text", bg: "--bg", label: "Body text" },
  { fg: "--text-muted", bg: "--bg", label: "Secondary text" },
  { fg: "--text-faint", bg: "--surface", label: "Captions" },
  { fg: "--accent-ink", bg: "--accent", label: "Text on the orange action" },
];

type Row = { label: string; fg: string; bg: string; ratio: number };

/** Snapshot of the live token values as a primitive string, so React can compare it cheaply. */
function readTokens(): string {
  const cs = getComputedStyle(document.documentElement);
  return pairs.map((p) => `${cs.getPropertyValue(p.fg).trim()},${cs.getPropertyValue(p.bg).trim()}`).join("|");
}

/** Reads this page's live CSS tokens and grades them; updates when you switch theme. */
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
      <p className="mb-[var(--space-sm)] text-sm text-muted">Live, in the {theme} theme, computed from the CSS variables</p>
      <ul className="set">
        {rows.map((r) => {
          const level = wcagLevel(r.ratio);
          return (
            <li key={r.label} className="flex items-center gap-[var(--space-sm)] py-[var(--space-xs)]">
              <span className="grid size-7 shrink-0 place-items-center rounded-[2px] border border-rule text-xs font-semibold" style={{ color: r.fg, background: r.bg }}>
                Aa
              </span>
              <span className="min-w-0 flex-1 truncate text-sm">{r.label}</span>
              <span className="text-sm tabular-nums text-ink-2">{r.ratio.toFixed(2)}:1</span>
              <span
                className={cn(
                  "w-14 rounded-[2px] px-1.5 py-0.5 text-center text-xs font-medium",
                  level === "Fail" ? "bg-danger/15 text-danger" : "bg-ok/15 text-ok",
                )}
              >
                {level}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="mt-[var(--space-sm)] text-sm text-muted">The same pairs are asserted in a unit test, so a palette change can&apos;t silently break AA.</p>
    </div>
  );
}

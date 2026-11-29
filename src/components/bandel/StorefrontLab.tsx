"use client";

import { useState, type CSSProperties, type FocusEvent } from "react";
import { DemoFrame } from "@/components/ui/DemoFrame";
import { Segmented } from "@/components/ui/Segmented";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

type LabTheme = "light" | "dark";
type Viewport = "mobile" | "tablet" | "desktop";

/** Theme tokens: the same shape a ThemeContext + SCSS variable map would expose. Values live in globals.css. */
const tokens: Record<LabTheme, CSSProperties> = {
  light: {
    "--s-bg": "var(--demo-light-bg)",
    "--s-surface": "var(--demo-light-surface)",
    "--s-text": "var(--demo-light-text)",
    "--s-muted": "var(--demo-light-muted)",
    "--s-border": "var(--demo-light-border)",
    "--s-brand": "var(--demo-light-brand)",
    "--s-brand-ink": "var(--demo-light-brand-ink)",
  } as CSSProperties,
  dark: {
    "--s-bg": "var(--demo-dark-bg)",
    "--s-surface": "var(--demo-dark-surface)",
    "--s-text": "var(--demo-dark-text)",
    "--s-muted": "var(--demo-dark-muted)",
    "--s-border": "var(--demo-dark-border)",
    "--s-brand": "var(--demo-dark-brand)",
    "--s-brand-ink": "var(--demo-dark-brand-ink)",
  } as CSSProperties,
};

const widths: Record<Viewport, string> = { mobile: "360px", tablet: "620px", desktop: "100%" };

const products = [
  { id: "p1", name: "Ceramic brake pad set", part: "BP-4417", price: 48, cat: "Brakes", glyph: "brake" },
  { id: "p2", name: "Oil filter", part: "OF-2210", price: 12, cat: "Filters", glyph: "filter" },
  { id: "p3", name: "Iridium spark plug ×4", part: "SP-8830", price: 36, cat: "Ignition", glyph: "plug" },
  { id: "p4", name: "Vented brake rotor", part: "BR-1192", price: 74, cat: "Brakes", glyph: "rotor" },
  { id: "p5", name: "Cabin air filter", part: "CF-3305", price: 19, cat: "Filters", glyph: "filter" },
  { id: "p6", name: "Ignition coil", part: "IC-5521", price: 58, cat: "Ignition", glyph: "plug" },
] as const;

const categories = ["All", "Brakes", "Filters", "Ignition"] as const;

function Glyph({ kind }: { kind: (typeof products)[number]["glyph"] }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round" as const };
  return (
    <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden>
      {kind === "brake" && <path d="M10 30a14 14 0 0 1 28 0M14 30h20M17 24h14" {...common} />}
      {kind === "rotor" && (
        <>
          <circle cx="24" cy="24" r="14" {...common} />
          <circle cx="24" cy="24" r="5" {...common} />
        </>
      )}
      {kind === "filter" && (
        <>
          <rect x="14" y="10" width="20" height="28" rx="4" {...common} />
          <path d="M18 16h12M18 21h12M18 26h12M18 31h12" {...common} strokeWidth={1.6} />
        </>
      )}
      {kind === "plug" && <path d="M24 6v8M19 14h10v8H19zM21 22h6v12h-6zM24 34v8" {...common} />}
    </svg>
  );
}

/** Derive what a screen reader would announce for the focused element. */
function describe(el: HTMLElement): string {
  const name = el.getAttribute("aria-label") || el.textContent?.trim() || "";
  const tag = el.tagName.toLowerCase();
  const role =
    el.getAttribute("role") ||
    (tag === "button" ? "button" : tag === "a" ? "link" : tag === "input" ? "search field" : tag);
  const pressed = el.getAttribute("aria-pressed");
  const state = pressed === "true" ? ", pressed" : pressed === "false" ? ", not pressed" : "";
  return `${name}, ${role}${state}`;
}

export function StorefrontLab() {
  const [theme, setTheme] = useState<LabTheme>("dark");
  const [viewport, setViewport] = useState<Viewport>("desktop");
  const [showOrder, setShowOrder] = useState(false);
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [cart, setCart] = useState(0);
  const [spoken, setSpoken] = useState<string>("Tab into the store to hear it");

  const visible = products.filter((p) => category === "All" || p.cat === category);
  // Focus order follows DOM order: search, cart, category filters, then each product's button.
  const badge = (order: number) =>
    showOrder ? (
      <span
        aria-hidden
        className="pointer-events-none absolute -top-2 -left-2 z-10 grid size-5 place-items-center rounded-full bg-[var(--accent)] text-[11px] font-semibold tabular-nums text-[var(--accent-ink)]"
      >
        {order}
      </span>
    ) : null;

  const onFocus = (e: FocusEvent<HTMLDivElement>) => {
    const el = e.target as HTMLElement;
    if (el.matches("button, a, input")) setSpoken(describe(el));
  };

  const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--s-brand)]";

  return (
    <DemoFrame
      title="Bandel accessibility and theming lab"
      hint="Switch theme and viewport, then press Tab inside the store"
      bodyClassName="bg-grid"
    >
      <div className="flex flex-wrap items-center gap-3 border-b border-rule bg-paper-hi px-4 py-3 sm:px-5">
        <Segmented label="Store theme" size="sm" value={theme} onChange={setTheme} options={[{ value: "light", label: "Light" }, { value: "dark", label: "Dark" }]} />
        <Segmented
          label="Viewport"
          size="sm"
          value={viewport}
          onChange={setViewport}
          options={[
            { value: "mobile", label: "Mobile" },
            { value: "tablet", label: "Tablet" },
            { value: "desktop", label: "Desktop" },
          ]}
          className="hidden sm:inline-flex"
        />
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" className="size-4 accent-[var(--accent)]" checked={showOrder} onChange={(e) => setShowOrder(e.target.checked)} />
          Show focus order
        </label>
      </div>

      <div className="px-3 py-5 sm:px-6 sm:py-8">
        <div
          className="mx-auto max-w-full overflow-hidden rounded-[6px] border [container-type:inline-size]"
          style={{ ...tokens[theme], width: widths[viewport], background: "var(--s-bg)", color: "var(--s-text)", borderColor: "var(--s-border)" }}
          onFocus={onFocus}
        >
          {/* Store header */}
          <div className="flex items-center gap-3 border-b px-4 py-3" style={{ borderColor: "var(--s-border)" }}>
            <span className="text-sm font-bold tracking-tight">PartsCo</span>
            <div className="relative ml-auto min-w-0 flex-1 @[480px]:max-w-[240px]">
              {badge(1)}
              <input
                type="search"
                aria-label="Search parts by name or part number"
                placeholder="Search parts…"
                className={cn("h-8 w-full rounded-md border bg-transparent px-2.5 text-xs placeholder:text-[var(--s-muted)]", ring)}
                style={{ borderColor: "var(--s-muted)" }}
              />
            </div>
            <div className="relative">
              {badge(2)}
              <button
                type="button"
                aria-label={`Cart, ${cart} ${cart === 1 ? "item" : "items"}`}
                className={cn("relative flex h-8 items-center gap-1.5 rounded-md px-2 text-xs font-medium", ring)}
                style={{ background: "var(--s-surface)" }}
              >
                Cart
                <span className="grid min-w-5 place-items-center rounded-full px-1 text-[10px]" style={{ background: "var(--s-brand)", color: "var(--s-brand-ink)" }}>
                  {cart}
                </span>
              </button>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-1.5 px-4 pt-3" role="group" aria-label="Filter by category">
            {categories.map((c) => (
              <span key={c} className="relative">
                {badge(3 + categories.indexOf(c))}
                <button
                  type="button"
                  aria-pressed={category === c}
                  onClick={() => setCategory(c)}
                  className={cn("h-7 rounded-full border px-3 text-[11px]", ring)}
                  style={
                    category === c
                      ? { background: "var(--s-text)", color: "var(--s-bg)", borderColor: "var(--s-text)" }
                      : { borderColor: "var(--s-border)", color: "var(--s-muted)" }
                  }
                >
                  {c}
                </button>
              </span>
            ))}
          </div>

          {/* Grid: container queries make it respond to the frame, not the window */}
          <ul className="grid grid-cols-1 gap-3 p-4 @[420px]:grid-cols-2 @[640px]:grid-cols-3">
            {visible.map((p) => (
              <li key={p.id} className="flex gap-3 rounded-lg border p-3 @[420px]:flex-col" style={{ borderColor: "var(--s-border)", background: "var(--s-surface)" }}>
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-md @[420px]:h-20 @[420px]:w-full" style={{ background: "var(--s-bg)", color: "var(--s-brand)" }}>
                  <Glyph kind={p.glyph} />
                </span>
                <div className="flex min-w-0 flex-1 flex-col">
                  <p className="text-[13px] leading-tight font-semibold">{p.name}</p>
                  <p className="mt-0.5 font-mono text-[11px]" style={{ color: "var(--s-muted)" }}>
                    {p.part}
                  </p>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="text-sm font-bold">${p.price}</span>
                    <span className="relative">
                      {badge(3 + categories.length + visible.indexOf(p))}
                      <button
                        type="button"
                        onClick={() => setCart((c) => c + 1)}
                        aria-label={`Add ${p.name} to cart, $${p.price}`}
                        className={cn("h-7 rounded-md px-2.5 text-[11px] font-semibold", ring)}
                        style={{ background: "var(--s-brand)", color: "var(--s-brand-ink)" }}
                      >
                        Add
                      </button>
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Screen reader readout */}
        <div className="mx-auto mt-4 flex max-w-[620px] items-center gap-3 rounded-[2px] border border-rule bg-paper-hi px-3 py-2.5">
          <Icon name="keyboard" size={16} className="shrink-0 text-muted" />
          <p className="min-w-0 flex-1 text-sm text-ink-2">
            <span className="text-muted">Screen reader says: </span>
            <span className="text-ink">{spoken}</span>
          </p>
        </div>
        <p className="sr-only" aria-live="polite">
          Cart has {cart} {cart === 1 ? "item" : "items"}
        </p>
      </div>
    </DemoFrame>
  );
}

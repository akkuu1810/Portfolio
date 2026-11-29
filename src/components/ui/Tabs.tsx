"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type TabItem = { id: string; label: string; content: ReactNode };

/**
 * WAI-ARIA tabs: roving tabindex, arrow/Home/End navigation, manual activation
 * is unnecessary here because panels are cheap to render.
 */
export function Tabs({ items, label, className }: { items: TabItem[]; label: string; className?: string }) {
  const [active, setActive] = useState(0);
  const base = useId();
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  const focusTab = (i: number) => {
    const next = (i + items.length) % items.length;
    setActive(next);
    refs.current[next]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const keys: Record<string, () => void> = {
      ArrowRight: () => focusTab(active + 1),
      ArrowLeft: () => focusTab(active - 1),
      Home: () => focusTab(0),
      End: () => focusTab(items.length - 1),
    };
    const fn = keys[e.key];
    if (fn) {
      e.preventDefault();
      fn();
    }
  };

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="flex gap-[var(--space-lg)] overflow-x-auto border-b border-rule [scrollbar-width:none]"
      >
        {items.map((item, i) => {
          const selected = i === active;
          return (
            <button
              key={item.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              role="tab"
              type="button"
              id={`${base}-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`${base}-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn(
                "relative inline-flex min-h-12 shrink-0 items-center text-[0.9375rem] whitespace-nowrap transition-colors duration-[var(--dur-short)]",
                selected ? "font-medium text-ink" : "text-muted hover:text-ink active:text-ink-2",
              )}
            >
              {item.label}
              {selected ? <span aria-hidden className="absolute inset-x-0 -bottom-px h-0.5 bg-ink" /> : null}
            </button>
          );
        })}
      </div>
      <div className="mt-[var(--space-xl)]">
        {items.map((item, i) => (
          <div
            key={item.id}
            role="tabpanel"
            id={`${base}-panel-${item.id}`}
            aria-labelledby={`${base}-tab-${item.id}`}
            hidden={i !== active}
            tabIndex={0}
            className="fade-up focus-visible:outline-offset-[var(--space-lg)]"
          >
            {i === active ? item.content : null}
          </div>
        ))}
      </div>
    </div>
  );
}

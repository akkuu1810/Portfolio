"use client";

import { useEffect, useId, useRef, useState } from "react";
import { site } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

/** Disclosure menu offering both résumé variants. Closes on Escape / outside click. */
export function ResumeMenu({ variant = "ghost" }: { variant?: "ghost" | "solid" }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className="relative">
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "inline-flex h-9 items-center gap-2 rounded-lg px-3 text-sm font-medium transition-colors",
          variant === "solid"
            ? "bg-fg text-bg hover:opacity-90"
            : "border border-line text-fg hover:border-line-strong",
        )}
      >
        Résumé
        <Icon name="download" size={14} />
      </button>
      <div
        id={id}
        hidden={!open}
        className="card absolute right-0 z-50 mt-2 w-72 p-1.5 fade-up"
      >
        {site.resumes.map((r) => (
          <a
            key={r.href}
            href={r.href}
            target="_blank"
            rel="noopener"
            onClick={() => setOpen(false)}
            className="flex items-start gap-3 rounded-lg px-3 py-2.5 hover:bg-surface-2"
          >
            <span className="mt-0.5 text-accent">
              <Icon name="arrowUpRight" size={15} />
            </span>
            <span>
              <span className="block text-sm font-medium">{r.label}</span>
              <span className="block text-xs text-faint">{r.detail} · PDF</span>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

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
        className={cn("btn btn--small", variant === "solid" && "btn--primary")}
      >
        Résumé
        <Icon name="download" size={14} />
      </button>
      <div
        id={id}
        hidden={!open}
        className="sheet absolute right-0 z-[100] mt-[var(--space-xs)] w-72 p-[var(--space-xs)] fade-up"
      >
        {site.resumes.map((r) => (
          <a
            key={r.href}
            href={r.href}
            target="_blank"
            rel="noopener"
            onClick={() => setOpen(false)}
            className="flex items-start gap-[var(--space-sm)] rounded-[2px] px-[var(--space-sm)] py-[var(--space-sm)] hover:bg-paper-2 active:bg-paper-3"
          >
            <Icon name="arrowUpRight" size={15} className="mt-[3px] shrink-0 text-muted" />
            <span>
              <span className="block text-[0.9375rem] font-medium text-ink">{r.label}</span>
              <span className="block text-sm text-muted">{r.detail}</span>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

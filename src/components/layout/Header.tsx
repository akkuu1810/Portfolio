"use client";

import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { ThemeToggle } from "./ThemeToggle";
import { ResumeMenu } from "./ResumeMenu";

/** Tracks which section is under the header to highlight the nav link. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

const sectionIds = nav.map((n) => n.href.slice(1));

/** A floating pill: the wordmark, the page's five destinations, the theme and the résumés. */
export function Header() {
  const active = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-[300] px-[var(--gutter)] pt-[var(--space-sm)]">
      <div
        className={cn(
          "mx-auto flex h-16 max-w-[calc(var(--container)-2*var(--gutter))] items-center gap-[var(--space-lg)] rounded-[3px] border bg-paper-hi px-[var(--space-sm)] pl-[var(--space-lg)] transition-[border-color,box-shadow] duration-[var(--dur-short)]",
          scrolled || open ? "border-rule shadow-[var(--shadow-sheet)]" : "border-rule",
        )}
      >
        <a
          href="#top"
          aria-label={`${site.name}, back to the top`}
          className="font-display text-[1.375rem] leading-none tracking-[-0.01em] whitespace-nowrap text-ink"
        >
          <span className="sm:hidden">{site.shortName}</span>
          <span className="hidden sm:inline">{site.name}</span>
        </a>

        <nav aria-label="Primary" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-[var(--space-3xs)]">
            {nav.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative inline-flex min-h-11 items-center px-[var(--space-sm)] text-[0.9375rem] transition-colors duration-[var(--dur-short)]",
                      isActive ? "text-ink" : "text-muted hover:text-ink active:text-ink-2",
                    )}
                  >
                    {item.label}
                    {isActive ? (
                      <span aria-hidden className="absolute inset-x-[var(--space-sm)] bottom-[10px] h-px bg-accent" />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-[var(--space-xs)] lg:ml-0">
          <ThemeToggle />
          <div className="hidden sm:block">
            <ResumeMenu />
          </div>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-[2px] border border-rule text-ink-2 transition-colors hover:bg-paper-2 active:bg-paper-3 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? "close" : "menu"} size={18} />
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!open}
        className="mx-auto mt-[var(--space-xs)] max-w-[calc(var(--container)-2*var(--gutter))] rounded-[3px] border border-rule bg-paper-hi shadow-[var(--shadow-sheet)] lg:hidden"
      >
        <ul className="set m-[var(--space-md)] grid">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center justify-between text-[1.0625rem] hover:text-ink-2"
              >
                {item.label}
              </a>
            </li>
          ))}
          {site.resumes.map((r) => (
            <li key={r.href} className="sm:hidden">
              <a
                href={r.href}
                target="_blank"
                rel="noopener"
                className="flex min-h-12 items-center justify-between gap-[var(--space-md)] text-[1.0625rem] text-ink-2 hover:text-ink"
              >
                {r.label}
                <Icon name="download" size={16} className="text-muted" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

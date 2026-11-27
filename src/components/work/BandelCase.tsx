import { ProjectIntro, type ProjectMeta } from "./ProjectIntro";
import { LighthousePanel } from "@/components/bandel/LighthousePanel";
import { LazyDemo } from "./LazyDemo";

const bandel: ProjectMeta = {
  index: "03",
  name: "Bandel",
  kind: "Auto-parts e-commerce",
  headline: "A storefront architected from scratch — fully keyboard-accessible, screen-reader friendly, with dark mode.",
  problem:
    "Parts catalogues are dense: filters, part numbers, prices, carts. The goal was a mobile-first store anyone could use, including people who never touch a mouse.",
  meta: [
    { label: "Role", value: "Frontend architecture" },
    { label: "Built", value: "From scratch" },
    { label: "Focus", value: "Accessibility" },
    { label: "Company", value: "Gateway Group" },
  ],
  stack: ["React", "SCSS", "ThemeContext", "WCAG", "PayPal", "Google Analytics"],
};

const themeFlow = [
  { k: "ThemeContext", v: "provides the active theme to the whole tree" },
  { k: "SCSS configuration", v: "theme values defined in config, not scattered" },
  { k: "Components", v: "consume the active theme's values" },
];

export function BandelCase() {
  return (
    <article id="bandel" aria-labelledby="bandel-title" className="cv-auto scroll-mt-24">
      <ProjectIntro p={bandel} />
      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_300px]" data-reveal>
        <LazyDemo name="storefront" />
        <div className="flex flex-col gap-6">
          <LighthousePanel />
          <div className="card p-5">
            <p className="eyebrow">How dark mode is wired</p>
            <ol className="mt-4 space-y-0">
              {themeFlow.map((s, i) => (
                <li key={s.k} className="relative pl-6">
                  {i < themeFlow.length - 1 ? (
                    <span aria-hidden className="absolute top-4 left-[5px] h-full w-px bg-line-strong" />
                  ) : null}
                  <span aria-hidden className="absolute top-1.5 left-0 size-[11px] rounded-full border-2 border-accent bg-bg" />
                  <p className="font-mono text-xs text-fg">{s.k}</p>
                  <p className="pb-4 text-xs text-muted">{s.v}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </article>
  );
}

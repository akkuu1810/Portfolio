import { ProjectIntro, type ProjectMeta } from "./ProjectIntro";
import { LighthousePanel } from "@/components/bandel/LighthousePanel";
import { LazyDemo } from "./LazyDemo";

const bandel: ProjectMeta = {
  index: "03",
  name: "Bandel",
  kind: "Auto-parts e-commerce",
  headline: "A storefront architected from scratch: fully keyboard-accessible, screen-reader friendly, with dark mode.",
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
    <article id="bandel" aria-labelledby="bandel-title" className="cv-auto">
      <ProjectIntro p={bandel} />
      <div className="mt-[var(--space-2xl)] grid gap-[var(--space-2xl)] lg:grid-cols-12 lg:gap-[var(--gap-columns)]" data-reveal>
        <div className="lg:col-span-8">
          <LazyDemo name="storefront" />
        </div>
        <div className="flex flex-col gap-[var(--space-2xl)] lg:col-span-4">
          <LighthousePanel />
          <div>
            <h4 className="font-display text-[length:var(--text-title)] leading-tight text-ink">How dark mode is wired</h4>
            <ol className="set mt-[var(--space-md)]">
              {themeFlow.map((s) => (
                <li key={s.k} className="py-[var(--space-sm)]">
                  <p className="font-mono text-sm text-ink">{s.k}</p>
                  <p className="text-sm text-ink-2">{s.v}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </article>
  );
}

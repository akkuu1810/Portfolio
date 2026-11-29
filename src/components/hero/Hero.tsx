import { site } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { HeroMap } from "./HeroMap";

/**
 * Poster hero on the proof ground: the ONVIX map across the top of the sheet,
 * the name low and left, the one line and the actions low and right.
 */
export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative -mt-[var(--nav-h)] flex flex-col pt-[var(--nav-h)] sm:min-h-[100svh]"
    >
      <div aria-hidden className="proof pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black_80%,transparent)]" />
      <div className="container-page relative flex flex-1 flex-col justify-between gap-[var(--space-xl)] pt-[var(--space-xl)] pb-[var(--space-2xl)]">
        <figure className="m-0">
          <div className="hidden sm:block">
            <HeroMap />
          </div>
          <figcaption className="mt-[var(--space-sm)] flex flex-wrap items-baseline sm:justify-end gap-x-[var(--space-md)] gap-y-[var(--space-2xs)] text-sm text-muted">
            <span>Most recently: Senior Software Engineer and Frontend Lead on ONVIX, a multi-tenant Backend-as-a-Service platform.</span>
            <a href="#onvix" className="link text-ink-2">
              Open the interactive map
            </a>
          </figcaption>
        </figure>

        <div className="grid items-end gap-[var(--space-lg)] lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
          <h1
            id="hero-heading"
            className="max-w-none text-[clamp(3rem,6.2vw+0.5rem,6rem)] leading-[0.98] lg:col-span-6"
          >
            {site.name}
          </h1>
          <div className="lg:col-span-6 lg:pb-[var(--space-xs)] xl:col-span-5 xl:col-start-8">
            <p className="lead text-ink-2">
              {site.title} who architects and leads React and Next.js products.
            </p>
            <div className="mt-[var(--space-lg)] flex flex-wrap items-center gap-[var(--space-sm)]">
              <a href="#work" className="btn btn--primary">
                Explore the work
                <Icon name="arrowDown" size={16} />
              </a>
              <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="btn">
                <Icon name="linkedin" size={16} />
                LinkedIn
              </a>
              <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="btn">
                <Icon name="github" size={16} />
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const figures = [
  { value: "Frontend Lead", label: "on ONVIX and Rolevance" },
  { value: "10+", label: "end-to-end auth flows shipped" },
  { value: "100", label: "Lighthouse accessibility on Bandel" },
  { value: "3.5+ yrs", label: "of production React, Next.js and Angular" },
];

/** The four facts a hiring manager asks first, set as figures under the poster. */
export function Figures() {
  return (
    <section aria-label="At a glance" className="border-y border-rule bg-paper-2 py-[var(--space-2xl)]">
      <dl className="container-page grid grid-cols-2 gap-y-[var(--space-xl)] lg:grid-cols-4">
        {figures.map((f, i) => (
          <div
            key={f.label}
            className={
              i % 2 === 0
                ? "flex flex-col pr-[var(--space-lg)] lg:border-l lg:border-rule lg:px-[var(--space-lg)] lg:first:border-l-0 lg:first:pl-0"
                : "flex flex-col border-l border-rule px-[var(--space-lg)]"
            }
          >
            <dt className="order-2 mt-[var(--space-xs)] text-sm text-ink-2">{f.label}</dt>
            <dd className="order-1 m-0 font-display text-[length:clamp(1.75rem,3vw+1rem,var(--text-3xl))] leading-[1.05] tabular-nums text-ink lg:whitespace-nowrap">
              {f.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
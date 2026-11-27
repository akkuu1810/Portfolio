import { site } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { HeroMap } from "./HeroMap";

const proof = [
  { value: "Frontend Lead", label: "6-engineer team · multi-tenant BaaS" },
  { value: "10+", label: "end-to-end auth flows shipped" },
  { value: "100", label: "Lighthouse accessibility · Bandel" },
  { value: "3.5+ yrs", label: "production React, Next.js, Angular" },
];

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative overflow-hidden">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_70%_30%,black,transparent)]" />
      <div className="container-page relative grid items-center gap-12 pt-14 pb-20 sm:pt-20 lg:grid-cols-[1.15fr_1fr] lg:gap-8 lg:pt-24 lg:pb-28">
        <div>
          <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-2.5 py-1 normal-case tracking-normal text-muted">
              <span className="relative flex size-2">
                <span className="absolute inset-0 rounded-full bg-ok opacity-60 motion-reduce:hidden [.motion-ready_&]:animate-ping" />
                <span className="relative size-2 rounded-full bg-ok" />
              </span>
              Open to senior roles
            </span>
            <span>{site.location}</span>
          </p>

          <h1
            id="hero-heading"
            className="mt-6 text-[2.5rem] leading-[1.02] font-semibold tracking-[-0.045em] text-balance sm:text-6xl lg:text-[4.25rem]"
          >
            <span className="block text-[0.4em] leading-tight font-medium tracking-[-0.02em] text-muted">
              {site.name} <span className="text-faint">·</span> {site.title}
            </span>
            <span className="mt-3 block">
              I architect and lead complex <span className="text-accent">React &amp; Next.js</span> products.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base text-muted text-pretty sm:text-lg">
            Most recently Frontend Lead on ONVIX, a multi-tenant Backend-as-a-Service platform — owning the
            architecture, the auth system and the admin console. Scroll down and click around: the work is
            shown, not described.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-fg px-5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
            >
              Explore the work
              <Icon name="arrowDown" size={16} />
            </a>
            <a
              href={site.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-line px-4 text-sm font-medium transition-colors hover:border-line-strong"
            >
              <Icon name="linkedin" size={16} />
              LinkedIn
            </a>
            <a
              href={site.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-line px-4 text-sm font-medium transition-colors hover:border-line-strong"
            >
              <Icon name="github" size={16} />
              GitHub
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[480px] lg:max-w-none">
          <div className="card relative p-5 sm:p-6">
            <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-faint">
              <span>onvix / architecture</span>
              <span className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-ok" /> live preview
              </span>
            </div>
            <HeroMap />
            <a
              href="#onvix"
              className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline"
            >
              Open the interactive version <Icon name="arrowRight" size={13} />
            </a>
          </div>
        </div>
      </div>

      <div className="container-page relative pb-16">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
          {proof.map((p) => (
            <div key={p.label} className="flex flex-col bg-bg px-5 py-5 sm:px-6">
              <dt className="order-2 mt-1 text-[13px] leading-snug text-muted">{p.label}</dt>
              <dd className="order-1 text-xl font-semibold tracking-tight sm:text-2xl">{p.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

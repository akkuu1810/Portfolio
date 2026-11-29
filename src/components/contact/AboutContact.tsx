import Image from "next/image";
import profile from "@/assets/profile.webp";
import { site } from "@/content/site";
import { Icon } from "@/components/ui/Icon";

const links = [
  { href: site.links.linkedin, label: "LinkedIn", icon: "linkedin" as const },
  { href: site.links.github, label: "GitHub", icon: "github" as const },
];

/** The close of the page, written as a short letter: who, what she wants next, and where to write. */
export function AboutContact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="cv-auto py-[var(--section-gap-l)]">
      <div className="container-page grid gap-[var(--space-2xl)] lg:grid-cols-12 lg:gap-[var(--gap-columns)]" data-reveal>
        <figure className="m-0 self-start lg:col-span-3">
          <div className="crop w-fit lg:w-full">
          <Image
            src={profile}
            alt={`Portrait of ${site.name}`}
            width={320}
            height={320}
            placeholder="blur"
            className="aspect-square w-40 rounded-[2px] object-cover sm:w-56 lg:w-full"
          />
          </div>
          <figcaption className="mt-[var(--space-sm)] text-sm text-muted">
            {site.name}, {site.location}
          </figcaption>
        </figure>

        <div className="lg:col-span-8 lg:col-start-5">
          <h2 id="contact-heading">Let&apos;s build something people rely on.</h2>
          <p className="mt-[var(--space-lg)] max-w-[62ch] text-[length:var(--text-lead)] leading-[1.5] text-ink-2">
            I&apos;m {site.name}, a {site.title.toLowerCase()} in {site.location}. I care about the parts users never
            notice when they&apos;re done right: auth that just works, admin tools that don&apos;t fight you, interfaces that
            work with a keyboard. I&apos;m looking for a senior frontend or full-stack role where I can own architecture and
            lead a team.
          </p>

          <a
            href={`mailto:${site.email}`}
            className="group mt-[var(--space-xl)] inline-flex max-w-full items-center gap-[var(--space-sm)] font-display text-[clamp(1.5rem,2.2vw+0.75rem,2.5rem)] leading-tight break-all text-ink"
          >
            <Icon name="mail" size={26} className="shrink-0 text-muted" />
            <span className="underline decoration-rule decoration-1 underline-offset-[0.18em] transition-colors duration-[var(--dur-short)] group-hover:decoration-accent">
              {site.email}
            </span>
          </a>

          <ul className="mt-[var(--space-xl)] flex flex-wrap gap-[var(--space-sm)]">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="btn btn--small">
                  <Icon name={l.icon} size={16} /> {l.label}
                </a>
              </li>
            ))}
            {site.resumes.map((r) => (
              <li key={r.href}>
                <a href={r.href} target="_blank" rel="noopener" className="btn btn--small">
                  <Icon name="download" size={16} /> {r.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

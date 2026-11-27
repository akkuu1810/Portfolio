import Image from "next/image";
import profile from "@/assets/profile.webp";
import { site } from "@/content/site";
import { Icon } from "@/components/ui/Icon";

const links = [
  { href: site.links.linkedin, label: "LinkedIn", icon: "linkedin" as const },
  { href: site.links.github, label: "GitHub", icon: "github" as const },
];

export function AboutContact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="cv-auto py-20 sm:py-28">
      <div className="container-page">
        <div className="card relative overflow-hidden" data-reveal>
          <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
          <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-[auto_1fr] lg:gap-14 lg:p-14">
            <Image
              src={profile}
              alt={`Portrait of ${site.name}`}
              width={168}
              height={168}
              placeholder="blur"
              className="size-28 rounded-2xl object-cover ring-1 ring-line sm:size-[168px]"
            />
            <div>
              <p className="eyebrow">
                <span className="text-accent">05</span> · About &amp; contact
              </p>
              <h2 id="contact-heading" className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-[2.75rem] sm:leading-[1.08]">
                Let&apos;s build something people rely on.
              </h2>
              <p className="mt-4 max-w-2xl text-[15px] text-muted sm:text-base">
                I&apos;m {site.name}, a {site.title.toLowerCase()} in {site.location}. I care about the parts users never
                notice when they&apos;re done right — auth that just works, admin tools that don&apos;t fight you, interfaces that
                work with a keyboard. I&apos;m looking for a senior frontend or full-stack role where I can own architecture and
                lead a team.
              </p>

              <a
                href={`mailto:${site.email}`}
                className="group mt-8 inline-flex max-w-full items-center gap-3 text-lg font-medium break-all sm:text-2xl"
              >
                <Icon name="mail" size={22} className="shrink-0 text-accent" />
                <span className="underline decoration-line-strong decoration-1 underline-offset-[6px] transition-colors group-hover:decoration-accent">
                  {site.email}
                </span>
              </a>

              <div className="mt-8 flex flex-wrap gap-3">
                {links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-xl border border-line px-4 text-sm font-medium transition-colors hover:border-line-strong"
                  >
                    <Icon name={l.icon} size={16} /> {l.label}
                  </a>
                ))}
                {site.resumes.map((r) => (
                  <a
                    key={r.href}
                    href={r.href}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex h-10 items-center gap-2 rounded-xl border border-line px-4 text-sm font-medium transition-colors hover:border-line-strong"
                  >
                    <Icon name="download" size={16} /> {r.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

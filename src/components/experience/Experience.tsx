import { Section } from "@/components/ui/Section";
import { education, experience } from "@/content/experience";

/** The record as ruled rows: when and where on the left, the role and what it held on the right. */
export function Experience() {
  return (
    <Section
      id="experience"
      className="cv-auto bg-paper-2"
      space="s"
      title="From Angular intern to frontend lead in under four years."
    >
      <ol className="set">
        {experience.map((role) => (
          <li key={role.company} className="grid gap-[var(--space-sm)] py-[var(--space-xl)] lg:grid-cols-12 lg:gap-[var(--gap-columns)]" data-reveal>
            <div className="lg:col-span-3">
              <p className="font-medium text-ink">{role.period}</p>
              <p className="text-sm text-muted">{role.location}</p>
            </div>
            <div className="lg:col-span-9">
              <h3>{role.title}</h3>
              <p className="mt-[var(--space-2xs)] text-ink-2">{role.company}</p>
              <p className="mt-[var(--space-sm)] max-w-[65ch] text-ink-2">{role.summary}</p>
              {role.projects ? (
                <ul className="mt-[var(--space-md)] flex flex-wrap gap-x-[var(--space-lg)] gap-y-[var(--space-xs)]">
                  {role.projects.map((p) => (
                    <li key={p.name}>
                      <a href={p.href} className="link inline-flex min-h-11 items-baseline gap-[var(--space-xs)]">
                        <span className="font-medium text-ink">{p.name}</span>
                        <span className="text-sm text-muted">{p.note}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </li>
        ))}
        <li className="grid gap-[var(--space-sm)] py-[var(--space-xl)] lg:grid-cols-12 lg:gap-[var(--gap-columns)]" data-reveal>
          <p className="font-medium text-ink lg:col-span-3">{education.period}</p>
          <div className="lg:col-span-9">
            <h3>{education.degree}</h3>
            <p className="mt-[var(--space-2xs)] text-ink-2">{education.school}</p>
            <p className="mt-[var(--space-xs)] text-sm text-muted">{education.detail}</p>
          </div>
        </li>
      </ol>
    </Section>
  );
}

import { Section } from "@/components/ui/Section";
import { education, experience } from "@/content/experience";

export function Experience() {
  return (
    <Section id="experience" className="cv-auto" index="04" eyebrow="Experience" title="From Angular intern to frontend lead in under four years.">
      <ol className="relative">
        {experience.map((role, i) => (
          <li key={role.company} className="relative grid gap-2 pb-12 pl-8 sm:grid-cols-[200px_1fr] sm:gap-8 sm:pl-0" data-reveal>
            {/* rail */}
            <span aria-hidden className="absolute top-2 bottom-0 left-[5px] w-px bg-line sm:left-[211px]" />
            <span
              aria-hidden
              className="absolute top-1.5 left-0 size-[11px] rounded-full border-2 bg-bg sm:left-[206px]"
              style={{ borderColor: i === 0 ? "var(--accent)" : "var(--border-strong)" }}
            />
            <div className="sm:pr-10 sm:text-right">
              <p className="font-mono text-xs text-faint">{role.period}</p>
              <p className="mt-1 text-xs text-faint">{role.location}</p>
            </div>
            <div className="sm:pl-10">
              <h3 className="text-lg font-semibold tracking-tight">
                {role.title} <span className="text-muted">· {role.company}</span>
              </h3>
              <p className="mt-1.5 max-w-2xl text-[15px] text-muted">{role.summary}</p>
              {role.projects ? (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {role.projects.map((p) => (
                    <li key={p.name}>
                      <a
                        href={p.href}
                        className="group inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-1.5 text-sm transition-colors hover:border-accent"
                      >
                        <span className="font-medium">{p.name}</span>
                        <span className="text-xs text-faint group-hover:text-muted">{p.note}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </li>
        ))}
        <li className="relative grid gap-2 pl-8 sm:grid-cols-[200px_1fr] sm:gap-8 sm:pl-0" data-reveal>
          <span aria-hidden className="absolute top-1.5 left-0 size-[11px] rounded-full border-2 border-line-strong bg-bg sm:left-[206px]" />
          <p className="font-mono text-xs text-faint sm:pr-10 sm:text-right">{education.period}</p>
          <div className="sm:pl-10">
            <h3 className="text-lg font-semibold tracking-tight">
              {education.degree} <span className="text-muted">· {education.school}</span>
            </h3>
            <p className="mt-1 text-sm text-muted">{education.detail}</p>
          </div>
        </li>
      </ol>
    </Section>
  );
}

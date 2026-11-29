import { Tag } from "@/components/ui/Tag";

export type ProjectMeta = {
  index: string;
  name: string;
  kind: string;
  headline: string;
  problem: string;
  meta: { label: string; value: string }[];
  stack: string[];
  outcomes?: { value: string; label: string }[];
};

/** A case opens: the name large, what it is and why it was hard, then its facts as a ruled set. */
export function ProjectIntro({ p }: { p: ProjectMeta }) {
  return (
    <div className="grid gap-[var(--space-xl)] lg:grid-cols-12 lg:gap-[var(--gap-columns)]" data-reveal>
      <div className="lg:col-span-7">
        <h3
          id={`${p.name.toLowerCase()}-title`}
          className="max-w-none text-[length:var(--text-section)] leading-[1.02] tracking-[var(--tracking-display)]"
        >
          {p.name}
        </h3>
        <p className="lead mt-[var(--space-md)] text-ink">{p.headline}</p>
        <p className="mt-[var(--space-md)] max-w-[60ch] text-ink-2">{p.problem}</p>
        <ul className="mt-[var(--space-lg)] flex flex-wrap gap-[var(--space-xs)]" aria-label={`${p.name} stack`}>
          {p.stack.map((s) => (
            <li key={s}>
              <Tag>{s}</Tag>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-[var(--space-xl)] lg:col-span-4 lg:col-start-9">
        <dl className="set">
          {[{ label: "Product", value: p.kind }, ...p.meta].map((m) => (
            <div key={m.label} className="grid grid-cols-[7.5rem_1fr] gap-[var(--space-md)] py-[var(--space-sm)]">
              <dt className="text-sm text-muted">{m.label}</dt>
              <dd className="m-0 font-medium text-ink">{m.value}</dd>
            </div>
          ))}
        </dl>
        {p.outcomes ? (
          <dl className="grid grid-cols-3">
            {p.outcomes.map((o, i) => (
              <div
                key={o.label}
                className={i === 0 ? "flex flex-col pr-[var(--space-md)]" : "flex flex-col border-l border-rule px-[var(--space-md)] last:pr-0"}
              >
                <dt className="order-2 mt-[var(--space-xs)] text-[0.8125rem] leading-snug text-muted">{o.label}</dt>
                <dd className="order-1 m-0 font-display text-[length:var(--text-2xl)] leading-none tabular-nums text-ink">{o.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </div>
  );
}

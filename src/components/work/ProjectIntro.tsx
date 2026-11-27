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

/** Compact case-study header: context in a scannable grid, not paragraphs. */
export function ProjectIntro({ p }: { p: ProjectMeta }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12" data-reveal>
      <div>
        <p className="eyebrow">
          <span className="text-accent">{p.index}</span> · {p.kind}
        </p>
        <h3 id={`${p.name.toLowerCase()}-title`} className="mt-3 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">{p.name}</h3>
        <p className="mt-3 text-lg text-fg/90 text-pretty sm:text-xl">{p.headline}</p>
        <p className="mt-3 text-[15px] text-muted text-pretty">{p.problem}</p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
          {p.meta.map((m) => (
            <div key={m.label} className="bg-surface px-4 py-3">
              <dt className="font-mono text-[11px] text-faint">{m.label}</dt>
              <dd className="mt-0.5 text-sm font-medium">{m.value}</dd>
            </div>
          ))}
        </dl>
        {p.outcomes ? (
          <dl className="grid grid-cols-3 gap-3">
            {p.outcomes.map((o) => (
              <div key={o.label} className="flex flex-col rounded-xl border border-line px-3 py-3">
                <dt className="order-2 mt-1 text-[11.5px] leading-snug text-muted">{o.label}</dt>
                <dd className="order-1 text-xl font-semibold tracking-tight text-accent">{o.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </div>
  );
}

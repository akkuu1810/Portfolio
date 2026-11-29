import { Tag } from "@/components/ui/Tag";
import { LazyDemo } from "./LazyDemo";

function CompactHeader({
  id,
  name,
  kind,
  line,
  stack,
}: {
  id: string;
  name: string;
  kind: string;
  line: string;
  stack: string[];
}) {
  return (
    <header className="mb-[var(--space-xl)]">
      <h3 id={`${id}-title`} className="text-[length:var(--text-2xl)] leading-tight">
        {name}
      </h3>
      <p className="mt-[var(--space-xs)] text-sm text-muted">{kind}</p>
      <p className="mt-[var(--space-sm)] max-w-[60ch] text-ink-2">{line}</p>
      <ul className="mt-[var(--space-md)] flex flex-wrap gap-[var(--space-xs)]" aria-label={`${name} stack`}>
        {stack.map((s) => (
          <li key={s}>
            <Tag>{s}</Tag>
          </li>
        ))}
      </ul>
    </header>
  );
}

/** Static wireframe of an Angular admin + product interface. */
function AdminWireframe() {
  return (
    <figure className="crop crop--sheet sheet m-0 overflow-visible" aria-label="Wireframe of a product and admin interface">
      <div className="border-b border-rule px-[var(--space-md)] py-[var(--space-sm)]">
        <span className="text-sm font-medium text-ink">Dismanto admin, as a wireframe</span>
      </div>
      <div className="grid grid-cols-[96px_1fr] sm:grid-cols-[120px_1fr]" aria-hidden>
        <div className="space-y-2 border-r border-rule p-3">
          {["Dashboard", "Products", "Records", "Users", "Settings"].map((l, i) => (
            <div key={l} className={i === 1 ? "rounded-[2px] bg-paper-3 px-2 py-1 text-[0.8125rem] text-ink" : "px-2 py-1 text-[0.8125rem] text-muted"}>
              {l}
            </div>
          ))}
        </div>
        <div className="p-3 sm:p-4">
          <div className="flex items-center gap-2">
            <div className="h-7 flex-1 rounded-[2px] border border-rule" />
            <div className="h-7 w-16 rounded-[2px] bg-ink" />
          </div>
          <div className="mt-3 space-y-1.5">
            {[72, 58, 84, 46, 66].map((w, i) => (
              <div key={i} className="flex items-center gap-2 rounded-[2px] border border-rule px-2 py-2">
                <div className="size-5 rounded-[2px] bg-paper-3" />
                <div className="h-2 rounded-[1px] bg-paper-3" style={{ width: `${w}%` }} />
                <div className="ml-auto h-4 w-10 rounded-[2px] bg-[color-mix(in_oklab,var(--c-db)_30%,transparent)]" />
              </div>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="border-t border-rule px-[var(--space-md)] py-[var(--space-xs)] text-[0.8125rem] text-muted">
        Angular components, a Node.js REST API and MySQL, inside an Nx monorepo
      </figcaption>
    </figure>
  );
}

export function CompactCases() {
  return (
    <div className="cv-auto grid gap-[var(--section-gap-s)] lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
      <article id="autodap" aria-labelledby="autodap-title" className="lg:col-span-7" data-reveal>
        <CompactHeader
          id="autodap"
          name="AutoDap"
          kind="Vehicle and parts data-as-a-service"
          line="A product selling VIN, OEM, vehicle and parts data through paid APIs. I built React modules and made data retrieval ~30% faster by tuning the Node.js endpoints and SQL stored procedures."
          stack={["React", "Fuse React", "Node.js", "SQL"]}
        />
        <LazyDemo name="pipeline" />
      </article>
      <article id="dismanto" aria-labelledby="dismanto-title" className="lg:col-span-5" data-reveal>
        <CompactHeader
          id="dismanto"
          name="Dismanto"
          kind="Car dismantling platform"
          line="Led the Angular frontend for both the product and its admin interfaces, and built the Node.js / MySQL REST APIs behind them."
          stack={["Angular", "TypeScript", "Node.js", "MySQL", "Nx"]}
        />
        <AdminWireframe />
      </article>
    </div>
  );
}

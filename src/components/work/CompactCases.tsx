import { Tag } from "@/components/ui/Tag";
import { LazyDemo } from "./LazyDemo";

function CompactHeader({
  id,
  index,
  name,
  kind,
  line,
  stack,
}: {
  id: string;
  index: string;
  name: string;
  kind: string;
  line: string;
  stack: string[];
}) {
  return (
    <header className="mb-5">
      <p className="eyebrow">
        <span className="text-accent">{index}</span> · {kind}
      </p>
      <h3 id={`${id}-title`} className="mt-2 text-2xl font-semibold tracking-[-0.03em]">
        {name}
      </h3>
      <p className="mt-2 text-[15px] text-muted text-pretty">{line}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {stack.map((s) => (
          <Tag key={s}>{s}</Tag>
        ))}
      </div>
    </header>
  );
}

/** Static wireframe of an Angular admin + product interface. */
function AdminWireframe() {
  return (
    <figure className="card overflow-hidden" aria-label="Wireframe of a product and admin interface">
      <div className="flex items-center gap-2 border-b border-line bg-surface-2/60 px-4 py-2.5">
        <span className="font-mono text-xs text-muted">dismanto — admin (wireframe)</span>
      </div>
      <div className="grid grid-cols-[96px_1fr] sm:grid-cols-[120px_1fr]" aria-hidden>
        <div className="space-y-2 border-r border-line p-3">
          {["Dashboard", "Products", "Records", "Users", "Settings"].map((l, i) => (
            <div key={l} className={i === 1 ? "rounded bg-surface-3 px-2 py-1 text-[11px]" : "px-2 py-1 text-[11px] text-faint"}>
              {l}
            </div>
          ))}
        </div>
        <div className="p-3 sm:p-4">
          <div className="flex items-center gap-2">
            <div className="h-7 flex-1 rounded-md border border-line" />
            <div className="h-7 w-16 rounded-md bg-fg/90" />
          </div>
          <div className="mt-3 space-y-1.5">
            {[72, 58, 84, 46, 66].map((w, i) => (
              <div key={i} className="flex items-center gap-2 rounded-md border border-line px-2 py-2">
                <div className="size-5 rounded bg-surface-3" />
                <div className="h-2 rounded bg-surface-3" style={{ width: `${w}%` }} />
                <div className="ml-auto h-4 w-10 rounded-full bg-[color-mix(in_oklab,var(--c-db)_30%,transparent)]" />
              </div>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="border-t border-line px-4 py-2 font-mono text-[11px] text-faint">
        Angular components ⇄ Node.js REST ⇄ MySQL · inside an Nx monorepo
      </figcaption>
    </figure>
  );
}

export function CompactCases() {
  return (
    <div className="cv-auto grid gap-12 lg:grid-cols-2 lg:gap-8">
      <article id="autodap" aria-labelledby="autodap-title" className="scroll-mt-24" data-reveal>
        <CompactHeader
          id="autodap"
          index="04"
          name="AutoDap"
          kind="Vehicle & parts data-as-a-service"
          line="A product selling VIN, OEM, vehicle and parts data through paid APIs. I built React modules and made data retrieval ~30% faster by tuning the Node.js endpoints and SQL stored procedures."
          stack={["React", "Fuse React", "Node.js", "SQL"]}
        />
        <LazyDemo name="pipeline" />
      </article>
      <article id="dismanto" aria-labelledby="dismanto-title" className="scroll-mt-24" data-reveal>
        <CompactHeader
          id="dismanto"
          index="05"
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

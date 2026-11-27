"use client";

import { useState } from "react";
import { DemoFrame } from "@/components/ui/DemoFrame";
import { Tag } from "@/components/ui/Tag";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { platformModules, type ModuleId } from "./modules";

const services = platformModules.filter((m) => m.id !== "core");
const core = platformModules.find((m) => m.id === "core")!;

function NodeButton({
  id,
  selected,
  onSelect,
  className,
  children,
  color,
}: {
  id: ModuleId;
  selected: boolean;
  onSelect: (id: ModuleId) => void;
  className?: string;
  children: React.ReactNode;
  color: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={() => onSelect(id)}
      style={{ "--node": color } as React.CSSProperties}
      className={cn(
        "group relative w-full rounded-xl border bg-surface text-left transition-all duration-200",
        "hover:-translate-y-0.5 hover:border-[color:var(--node)]",
        selected
          ? "border-[color:var(--node)] shadow-[0_0_0_3px_color-mix(in_oklab,var(--node)_22%,transparent)]"
          : "border-line",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function ArchitectureMap() {
  const [selected, setSelected] = useState<ModuleId>("core");
  const mod = platformModules.find((m) => m.id === selected)!;

  return (
    <DemoFrame
      title="onvix — platform architecture"
      hint="Click any module to see what it does and what I built"
      bodyClassName="grid lg:grid-cols-[1fr_340px]"
    >
      {/* Diagram */}
      <div className="bg-grid relative p-4 sm:p-8">
        <div className="mx-auto flex max-w-[620px] flex-col items-center">
          {/* Client */}
          <div className="w-full max-w-[260px] rounded-xl border border-dashed border-line-strong bg-bg px-4 py-3 text-center">
            <p className="font-mono text-[11px] text-faint">client</p>
            <p className="text-sm font-medium">Developer application</p>
          </div>

          {/* Connector with travelling packet */}
          <div aria-hidden className="relative h-12 w-px bg-line-strong">
            <span
              key={selected}
              className="absolute left-1/2 size-2 -translate-x-1/2 rounded-full bg-accent motion-safe:animate-[packet_1.1s_ease-in-out_infinite]"
            />
          </div>

          {/* Core */}
          <NodeButton id="core" selected={selected === "core"} onSelect={setSelected} color={core.color} className="max-w-[420px] px-5 py-4">
            <span className="flex items-center justify-between gap-3">
              <span>
                <span className="block font-mono text-[11px] text-faint">ONVIX platform</span>
                <span className="block text-base font-semibold">{core.name}</span>
                <span className="block text-xs text-muted">{core.tagline} · API layer · middleware</span>
              </span>
              <span className="shrink-0 rounded-md bg-accent-soft px-2 py-1 font-mono text-[10px] whitespace-nowrap text-accent">I led this</span>
            </span>
          </NodeButton>

          {/* Bus */}
          <div aria-hidden className="relative h-8 w-px bg-line-strong" />
          <div aria-hidden className="h-4 w-[94%] rounded-t-xl border-x border-t border-line-strong" />

          {/* Services */}
          <ul className="grid w-full grid-cols-2 gap-3 pt-1 sm:grid-cols-4" aria-label="Platform modules">
            {services.map((m) => (
              <li key={m.id} className="relative">
                <NodeButton id={m.id} selected={selected === m.id} onSelect={setSelected} color={m.color} className="h-full px-3 py-3">
                  <span className="mb-2 flex items-center gap-2">
                    <span className="size-2 rounded-full" style={{ background: m.color }} />
                    <span className="text-[13px] font-medium leading-tight">{m.name}</span>
                  </span>
                  <span className="block text-[11px] leading-snug text-faint">{m.tagline}</span>
                </NodeButton>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Detail panel */}
      <div
        className="border-t border-line p-5 sm:p-6 lg:border-t-0 lg:border-l"
        aria-live="polite"
        aria-atomic="true"
      >
        <div key={mod.id} className="fade-up">
          <p className="flex items-center gap-2 font-mono text-[11px] text-faint">
            <span className="size-2 rounded-full" style={{ background: mod.color }} />
            module
          </p>
          <h4 className="mt-1 text-xl font-semibold tracking-tight">{mod.name}</h4>
          <p className="mt-2 text-sm text-muted">{mod.what}</p>

          <p className="eyebrow mt-6">What I built</p>
          <ul className="mt-3 space-y-2.5">
            {mod.built.map((b) => (
              <li key={b} className="flex gap-2.5 text-sm">
                <Icon name="check" size={16} className="mt-0.5 shrink-0" style={{ color: mod.color }} />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {mod.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>

          <p className="eyebrow mt-6">Example request · illustrative</p>
          <pre className="mt-2 overflow-x-auto rounded-lg border border-line bg-bg px-3 py-2.5 font-mono text-[11px] text-muted">
            <code>{mod.request}</code>
          </pre>
        </div>
      </div>
    </DemoFrame>
  );
}

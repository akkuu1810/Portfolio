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
        "group relative w-full rounded-[3px] border bg-paper-hi text-left transition-[border-color,transform] duration-[var(--dur-short)]",
        "hover:-translate-y-px hover:border-[color:var(--node)] active:translate-y-0",
        selected
          ? "border-[color:var(--node)] shadow-[0_0_0_3px_color-mix(in_oklab,var(--node)_22%,transparent)]"
          : "border-ink/40",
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
      title="ONVIX platform architecture"
      hint="Click any module to see what it does and what I built"
      bodyClassName="grid lg:grid-cols-[1fr_340px]"
    >
      {/* Diagram */}
      <div className="bg-grid relative p-4 sm:p-8">
        <div className="mx-auto flex max-w-[620px] flex-col items-center">
          {/* Client */}
          <div className="w-full max-w-[260px] rounded-[3px] border border-dashed border-ink/40 bg-paper px-4 py-3 text-center">
            <p className="text-[0.8125rem] text-muted">Client</p>
            <p className="text-sm font-medium">Developer application</p>
          </div>

          {/* Connector */}
          <div aria-hidden className="relative h-12 w-px bg-ink/50" />

          {/* Core */}
          <NodeButton id="core" selected={selected === "core"} onSelect={setSelected} color={core.color} className="max-w-[420px] px-5 py-4">
            <span className="flex items-center justify-between gap-3">
              <span>
                <span className="block text-[0.8125rem] text-muted">ONVIX platform</span>
                <span className="block text-base font-semibold">{core.name}</span>
                <span className="block text-[0.8125rem] text-ink-2">{core.tagline}, with the API layer and middleware</span>
              </span>
              <span className="shrink-0 rounded-[2px] border border-ink px-2 py-1 text-xs font-medium whitespace-nowrap text-ink">I architected this</span>
            </span>
          </NodeButton>

          {/* Bus */}
          <div aria-hidden className="relative h-8 w-px bg-ink/50" />
          <div aria-hidden className="h-4 w-[94%] border-x border-t border-ink/50" />

          {/* Services */}
          <ul className="grid w-full grid-cols-2 gap-3 pt-1 sm:grid-cols-4" aria-label="Platform modules">
            {services.map((m) => (
              <li key={m.id} className="relative">
                <NodeButton id={m.id} selected={selected === m.id} onSelect={setSelected} color={m.color} className="h-full px-3 py-3">
                  <span className="mb-2 flex items-center gap-2">
                    <span className="size-2 shrink-0" style={{ background: m.color }} />
                    <span className="text-sm font-medium leading-tight">{m.name}</span>
                  </span>
                  <span className="block text-[0.8125rem] leading-snug text-ink-2">{m.tagline}</span>
                </NodeButton>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Detail panel */}
      <div
        className="border-t border-rule p-5 sm:p-6 lg:border-t-0 lg:border-l"
        aria-live="polite"
        aria-atomic="true"
      >
        <div key={mod.id} className="fade-up">
          <h4 className="flex items-center gap-2 font-display text-[length:var(--text-title)] leading-tight text-ink">
            <span aria-hidden className="size-2.5 shrink-0" style={{ background: mod.color }} />
            {mod.name}
          </h4>
          <p className="mt-2 text-ink-2">{mod.what}</p>

          <h5 className="mt-6 text-sm font-medium text-ink">What I built</h5>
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

          <h5 className="mt-6 text-sm font-medium text-ink">Example request (illustrative)</h5>
          <pre className="mt-2 overflow-x-auto rounded-[2px] bg-paper-2 px-3 py-2.5 font-mono text-[0.8125rem] text-ink-2">
            <code>{mod.request}</code>
          </pre>
        </div>
      </div>
    </DemoFrame>
  );
}

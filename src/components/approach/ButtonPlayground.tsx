"use client";

import { useState } from "react";
import { Segmented } from "@/components/ui/Segmented";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

type Variant = "solid" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

const variantClass: Record<Variant, string> = {
  solid: "bg-ink text-paper hover:bg-ink-2",
  outline: "border border-ink text-ink hover:bg-paper-2",
  ghost: "text-ink-2 hover:bg-paper-2 hover:text-ink",
};
const sizeClass: Record<Size, string> = {
  sm: "h-8 px-3 text-xs gap-1.5",
  md: "h-10 px-4 text-sm gap-2",
  lg: "h-12 px-5 text-base gap-2",
};

/** One component, a typed variant API, and the exact usage it produces. */
export function ButtonPlayground() {
  const [variant, setVariant] = useState<Variant>("solid");
  const [size, setSize] = useState<Size>("md");
  const [loading, setLoading] = useState(false);
  const [icon, setIcon] = useState(true);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <Segmented label="Variant" size="sm" value={variant} onChange={setVariant} options={[{ value: "solid", label: "solid" }, { value: "outline", label: "outline" }, { value: "ghost", label: "ghost" }]} />
        <Segmented label="Size" size="sm" value={size} onChange={setSize} options={[{ value: "sm", label: "sm" }, { value: "md", label: "md" }, { value: "lg", label: "lg" }]} />
      </div>
      <div className="mt-[var(--space-sm)] flex flex-wrap gap-[var(--space-md)] text-sm">
        <label className="flex items-center gap-1.5">
          <input type="checkbox" className="accent-[var(--accent)]" checked={loading} onChange={(e) => setLoading(e.target.checked)} /> loading
        </label>
        <label className="flex items-center gap-1.5">
          <input type="checkbox" className="accent-[var(--accent)]" checked={icon} onChange={(e) => setIcon(e.target.checked)} /> icon
        </label>
      </div>
      <div className="bg-grid mt-[var(--space-md)] grid h-24 place-items-center rounded-[2px] bg-paper-2">
        <button
          type="button"
          aria-busy={loading}
          disabled={loading}
          className={cn("inline-flex items-center rounded-[2px] font-medium transition-[background-color,color] duration-[var(--dur-short)] active:translate-y-px disabled:cursor-wait disabled:opacity-70", variantClass[variant], sizeClass[size])}
        >
          {loading ? <span className="size-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" /> : icon ? <Icon name="arrowRight" size={size === "lg" ? 18 : 15} /> : null}
          {loading ? "Saving…" : "Save changes"}
        </button>
      </div>
      <pre className="mt-[var(--space-sm)] overflow-x-auto rounded-[2px] bg-paper-2 px-3 py-2 font-mono text-[0.8125rem] text-ink-2">
        <code>
          {`<Button variant="${variant}" size="${size}"${loading ? " loading" : ""}${icon ? " icon={ArrowRight}" : ""}>`}
          {"\n  Save changes\n</Button>"}
        </code>
      </pre>
    </div>
  );
}

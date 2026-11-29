"use client";

import { useId } from "react";
import { cn } from "@/lib/cn";

type Option<T extends string> = { value: T; label: string; disabled?: boolean };

type SegmentedProps<T extends string> = {
  label: string;
  value: T;
  options: readonly Option<T>[];
  onChange: (value: T) => void;
  size?: "sm" | "md";
  className?: string;
};

/**
 * Segmented control built on native radio inputs, so arrow-key navigation,
 * form semantics and screen-reader announcements come for free.
 */
export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
  size = "md",
  className,
}: SegmentedProps<T>) {
  const name = useId();
  return (
    <fieldset className={cn("inline-flex max-w-full", className)}>
      <legend className="sr-only">{label}</legend>
      <div className="inline-flex max-w-full flex-wrap gap-[var(--space-3xs)] rounded-[3px] border border-rule bg-paper-2 p-[var(--space-3xs)]">
        {options.map((opt) => {
          const checked = opt.value === value;
          return (
            <label
              key={opt.value}
              className={cn(
                "relative inline-flex cursor-pointer items-center rounded-[2px] font-medium transition-colors duration-[var(--dur-short)] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-1 has-[:focus-visible]:outline-[var(--color-focus)] active:text-ink-2",
                size === "sm" ? "min-h-8 px-2.5 text-[0.8125rem]" : "min-h-10 px-3 text-sm",
                checked ? "bg-ink text-paper" : "text-ink-2 hover:text-ink",
                opt.disabled && "cursor-not-allowed opacity-40",
              )}
            >
              <input
                type="radio"
                name={name}
                value={opt.value}
                checked={checked}
                disabled={opt.disabled}
                onChange={() => onChange(opt.value)}
                className="sr-only"
              />
              {opt.label}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

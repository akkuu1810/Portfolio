"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

type Node = { name: string; kind: "server" | "client" | "data"; note?: string; children?: Node[] };

/** The real component tree of this page. */
const tree: Node = {
  name: "app/layout.tsx",
  kind: "server",
  note: "metadata, fonts, theme script",
  children: [
    {
      name: "page.tsx",
      kind: "server",
      children: [
        { name: "Header", kind: "client", note: "active-section nav", children: [{ name: "ThemeToggle", kind: "client" }, { name: "ResumeMenu", kind: "client" }] },
        { name: "Hero", kind: "server", children: [{ name: "HeroMap", kind: "server", note: "pure SVG + CSS" }] },
        {
          name: "Work",
          kind: "server",
          children: [
            {
              name: "OnvixCase",
              kind: "server",
              children: [
                { name: "Tabs", kind: "client" },
                { name: "ArchitectureMap", kind: "client" },
                { name: "AuthFlowSimulator", kind: "client", note: "lazy chunk" },
                { name: "lib/authFlow.ts", kind: "data", note: "pure, unit-tested" },
              ],
            },
            { name: "RolevanceCase", kind: "server", children: [{ name: "PracticeDemo", kind: "client", note: "lazy chunk" }] },
            { name: "BandelCase", kind: "server", children: [{ name: "StorefrontLab", kind: "client", note: "lazy chunk" }] },
          ],
        },
        { name: "Approach, Stack, Experience", kind: "server", note: "content from /content" },
      ],
    },
  ],
};

const kindStyle = {
  server: { color: "var(--c-db)", label: "RSC" },
  client: { color: "var(--c-auth)", label: "client" },
  data: { color: "var(--c-users)", label: "logic" },
};

function TreeNode({ node, depth }: { node: Node; depth: number }) {
  const [open, setOpen] = useState(depth < 2);
  const hasKids = !!node.children?.length;
  const style = kindStyle[node.kind];
  return (
    <li role="treeitem" aria-expanded={hasKids ? open : undefined} aria-selected={false}>
      <button
        type="button"
        onClick={() => hasKids && setOpen((o) => !o)}
        className={cn("flex min-h-7 w-full items-center gap-2 rounded-[2px] px-1.5 py-1 text-left hover:bg-paper-3 active:bg-paper-3", !hasKids && "cursor-default")}
        tabIndex={hasKids ? 0 : -1}
      >
        <span className="w-3 text-muted">{hasKids ? (open ? "▾" : "▸") : ""}</span>
        <span className="truncate text-ink">{node.name}</span>
        <span className="shrink-0 rounded-[2px] px-1 font-sans text-[11px]" style={{ color: style.color, background: `color-mix(in oklab, ${style.color} 14%, transparent)` }}>
          {style.label}
        </span>
        {node.note ? <span className="hidden truncate font-sans text-muted sm:inline">{node.note}</span> : null}
      </button>
      {hasKids && open ? (
        <ul role="group" className="ml-3 border-l border-rule pl-2">
          {node.children!.map((c) => (
            <TreeNode key={c.name} node={c} depth={depth + 1} />
          ))}
        </ul>
      ) : null}
    </li>
  );
}

export function ComponentTree() {
  return (
    <ul role="tree" aria-label="This site's component tree" className="font-mono text-[0.8125rem]">
      <TreeNode node={tree} depth={0} />
    </ul>
  );
}

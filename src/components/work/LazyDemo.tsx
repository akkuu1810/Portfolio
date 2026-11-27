"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ComponentType } from "react";
import { DemoSkeleton } from "./DemoSkeleton";

/**
 * Interactive demos are client-only and code-split. Each one is fetched,
 * executed and hydrated only when it approaches the viewport, so the initial
 * page ships just the content and the hero.
 */
const registry = {
  architecture: {
    height: 520,
    Component: dynamic(() => import("@/components/onvix/ArchitectureMap").then((m) => m.ArchitectureMap), {
      ssr: false,
      loading: () => <DemoSkeleton height={520} />,
    }),
  },
  auth: {
    height: 560,
    Component: dynamic(() => import("@/components/onvix/AuthFlowSimulator").then((m) => m.AuthFlowSimulator), {
      ssr: false,
      loading: () => <DemoSkeleton height={560} />,
    }),
  },
  tenancy: {
    height: 480,
    Component: dynamic(() => import("@/components/onvix/TenantModel").then((m) => m.TenantModel), {
      ssr: false,
      loading: () => <DemoSkeleton height={480} />,
    }),
  },
  admin: {
    height: 420,
    Component: dynamic(() => import("@/components/onvix/AdminConsole").then((m) => m.AdminConsole), {
      ssr: false,
      loading: () => <DemoSkeleton height={420} />,
    }),
  },
  practice: {
    height: 520,
    Component: dynamic(() => import("@/components/rolevance/PracticeDemo").then((m) => m.PracticeDemo), {
      ssr: false,
      loading: () => <DemoSkeleton height={520} />,
    }),
  },
  storefront: {
    height: 640,
    Component: dynamic(() => import("@/components/bandel/StorefrontLab").then((m) => m.StorefrontLab), {
      ssr: false,
      loading: () => <DemoSkeleton height={640} />,
    }),
  },
  pipeline: {
    height: 380,
    Component: dynamic(() => import("@/components/autodap/PipelineDemo").then((m) => m.PipelineDemo), {
      ssr: false,
      loading: () => <DemoSkeleton height={380} />,
    }),
  },
} satisfies Record<string, { height: number; Component: ComponentType }>;

export type DemoName = keyof typeof registry;

export function LazyDemo({ name }: { name: DemoName }) {
  const { Component, height } = registry[name];
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      const t = setTimeout(() => setNear(true), 0);
      return () => clearTimeout(t);
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref}>
      {near ? <Component /> : <DemoSkeleton height={height} />}
      <noscript>
        <p className="mt-2 text-sm text-muted">This interactive demo needs JavaScript.</p>
      </noscript>
    </div>
  );
}

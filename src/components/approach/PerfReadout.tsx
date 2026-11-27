"use client";

import { useEffect, useState } from "react";

type Metrics = { js: number | null; lcp: number | null; cls: number; requests: number; dom: number };

const kb = (bytes: number) => `${(bytes / 1024).toFixed(0)} KB`;

/** Real numbers measured in your browser for this page, via the Performance APIs. */
export function PerfReadout() {
  const [m, setM] = useState<Metrics | null>(null);

  useEffect(() => {
    let lcp: number | null = null;
    let cls = 0;
    const observers: PerformanceObserver[] = [];
    const observe = (type: string, cb: (list: PerformanceObserverEntryList) => void) => {
      try {
        const o = new PerformanceObserver(cb);
        o.observe({ type, buffered: true });
        observers.push(o);
      } catch {
        /* entry type unsupported in this browser */
      }
    };
    observe("largest-contentful-paint", (list) => {
      const last = list.getEntries().at(-1);
      if (last) lcp = last.startTime;
    });
    observe("layout-shift", (list) => {
      for (const e of list.getEntries() as Array<PerformanceEntry & { value: number; hadRecentInput: boolean }>) {
        if (!e.hadRecentInput) cls += e.value;
      }
    });

    const measure = () => {
      const resources = performance.getEntriesByType("resource") as PerformanceResourceTiming[];
      const scripts = resources.filter((r) => r.initiatorType === "script" || r.name.endsWith(".js"));
      const js = scripts.reduce((sum, r) => sum + (r.encodedBodySize || r.transferSize || 0), 0);
      setM({
        js: js || null,
        lcp,
        cls,
        requests: resources.length + 1,
        dom: document.getElementsByTagName("*").length,
      });
    };
    const t = setTimeout(measure, 300);
    const i = setInterval(measure, 4000);
    return () => {
      clearTimeout(t);
      clearInterval(i);
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  const rows: [string, string, string][] = m
    ? [
        ["JavaScript (compressed)", m.js ? kb(m.js) : "n/a", "all chunks loaded so far"],
        ["Largest Contentful Paint", m.lcp ? `${(m.lcp / 1000).toFixed(2)} s` : "n/a", "target < 2.5 s"],
        ["Cumulative Layout Shift", m.cls.toFixed(3), "target < 0.1"],
        ["Requests", String(m.requests), "no third-party scripts"],
        ["DOM elements", String(m.dom), "kept lean"],
      ]
    : [];

  return (
    <div>
      <p className="mb-3 font-mono text-[11px] text-faint">live · measured in your browser just now</p>
      <dl className="divide-y divide-line rounded-lg border border-line" aria-live="off">
        {m === null ? <div className="px-3 py-6 text-center text-xs text-faint">measuring…</div> : null}
        {rows.map(([k, v, note]) => (
          <div key={k} className="flex items-baseline justify-between gap-3 px-3 py-2">
            <dt className="text-xs">
              {k}
              <span className="block text-[10.5px] text-faint">{note}</span>
            </dt>
            <dd className="font-mono text-sm font-medium">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

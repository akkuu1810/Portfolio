"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Renders a fixed-height placeholder until the block nears the viewport, then
 * mounts its children. Keeps below-the-fold widgets out of initial hydration.
 */
export function Deferred({ children, minHeight }: { children: ReactNode; minHeight: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} style={show ? undefined : { minHeight }}>
      {show ? children : <div aria-hidden className="h-full animate-pulse rounded-lg bg-surface-2/50" style={{ minHeight }} />}
    </div>
  );
}

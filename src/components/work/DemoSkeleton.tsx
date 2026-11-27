/** Placeholder shown while a demo chunk loads — sized to avoid layout shift. */
export function DemoSkeleton({ height = 460 }: { height?: number }) {
  return (
    <div role="status" aria-label="Loading demo" className="card animate-pulse overflow-hidden" style={{ height }}>
      <div className="h-10 border-b border-line bg-surface-2/60" />
      <div className="bg-grid h-full" />
    </div>
  );
}

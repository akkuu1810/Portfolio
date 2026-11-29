/** Placeholder shown while a demo chunk loads, sized to avoid layout shift. */
export function DemoSkeleton({ height = 460 }: { height?: number }) {
  return (
    <div role="status" aria-label="Loading demo" className="crop crop--sheet sheet overflow-hidden" style={{ height }}>
      <div className="h-11 border-b border-rule" />
      <div className="bg-grid h-full" />
    </div>
  );
}

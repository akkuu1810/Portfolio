const scores = [
  { label: "Accessibility", value: 100 },
  { label: "Best Practices", value: 100 },
  { label: "SEO", value: 100 },
  { label: "Performance", value: 85 },
];

function Gauge({ value }: { value: number }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  const color = value >= 90 ? "var(--ok)" : value >= 50 ? "var(--warn)" : "var(--danger)";
  return (
    <svg viewBox="0 0 64 64" className="size-16" aria-hidden>
      <circle cx="32" cy="32" r={r} fill="none" stroke="var(--color-paper-3)" strokeWidth="4" />
      <circle
        cx="32"
        cy="32"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="butt"
        strokeDasharray={`${(value / 100) * c} ${c}`}
        transform="rotate(-90 32 32)"
      />
      <text x="32" y="38" textAnchor="middle" fontSize="18" fill="var(--color-ink)" className="font-serif tabular-nums">
        {value}
      </text>
    </svg>
  );
}

/** Real Lighthouse results for the Bandel pages I owned, including the one that isn't 100. */
export function LighthousePanel() {
  return (
    <div>
      <h4 className="font-display text-[length:var(--text-title)] leading-tight text-ink">Lighthouse, on the pages I owned</h4>
      <ul className="mt-[var(--space-lg)] grid grid-cols-2 gap-[var(--space-lg)] sm:grid-cols-4 lg:grid-cols-2">
        {scores.map((s) => (
          <li key={s.label} className="flex flex-col items-center gap-1.5 text-center">
            <Gauge value={s.value} />
            <span className="text-sm text-ink-2">
              {s.label}
              <span className="sr-only">: {s.value} out of 100</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-[var(--space-lg)] text-sm text-muted">
        Measured scores across the storefront pages I built, reported as they were, including the 85.
      </p>
    </div>
  );
}

/**
 * Decorative preview of the ONVIX architecture shown in full further down.
 * Pure SVG + CSS animation: no JS, no layout cost.
 */
const modules = [
  { label: "Auth", color: "var(--c-auth)", x: 24, y: 250 },
  { label: "Database", color: "var(--c-db)", x: 122, y: 286 },
  { label: "Orgs", color: "var(--c-orgs)", x: 222, y: 286 },
  { label: "Audit", color: "var(--c-audit)", x: 320, y: 250 },
];

export function HeroMap() {
  return (
    <div aria-hidden className="relative">
      <svg viewBox="0 0 420 340" className="w-full overflow-visible">
        {/* edges */}
        <path d="M210 62 V122" stroke="var(--border-strong)" strokeWidth="1.5" fill="none" />
        <path d="M210 62 V122" stroke="var(--accent)" strokeWidth="1.5" fill="none" className="edge-flow" />
        {modules.map((m) => {
          const d = `M210 178 C210 ${m.y - 50}, ${m.x + 38} ${m.y - 60}, ${m.x + 38} ${m.y - 14}`;
          return (
            <g key={m.label}>
              <path d={d} stroke="var(--border-strong)" strokeWidth="1.25" fill="none" />
              <path d={d} stroke={m.color} strokeWidth="1.5" fill="none" className="edge-flow" opacity="0.9" />
            </g>
          );
        })}

        {/* developer app */}
        <g>
          <rect x="140" y="18" width="140" height="44" rx="10" fill="var(--surface)" stroke="var(--border-strong)" />
          <text x="210" y="45" textAnchor="middle" className="fill-[var(--text-muted)] font-mono" fontSize="12">
            developer app
          </text>
        </g>

        {/* platform */}
        <g>
          <circle cx="210" cy="150" r="34" fill="var(--accent)" opacity="0.18" className="pulse-ring" />
          <rect x="130" y="122" width="160" height="56" rx="14" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="210" y="148" textAnchor="middle" className="fill-[var(--text)]" fontSize="15" fontWeight="600">
            ONVIX
          </text>
          <text x="210" y="166" textAnchor="middle" className="fill-[var(--text-faint)] font-mono" fontSize="10">
            multi-tenant BaaS
          </text>
        </g>

        {modules.map((m) => (
          <g key={m.label}>
            <rect
              x={m.x}
              y={m.y - 14}
              width="76"
              height="40"
              rx="9"
              fill="var(--surface)"
              stroke={m.color}
              strokeWidth="1.25"
            />
            <circle cx={m.x + 11} cy={m.y + 6} r="3" fill={m.color} />
            <text x={m.x + 42} y={m.y + 10} textAnchor="middle" className="fill-[var(--text-muted)] font-mono" fontSize="9.5">
              {m.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

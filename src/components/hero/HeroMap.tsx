/**
 * The ONVIX system map, set out like a proof: each layer sits on an orange
 * construction guide with its name read out at the left. The interactive
 * version is further down; this one is a picture of it (aria-hidden, the
 * caption beside it carries the facts).
 */
const modules = [
  { label: "Auth", color: "var(--c-auth)", x: 590 },
  { label: "Database", color: "var(--c-db)", x: 770 },
  { label: "Orgs", color: "var(--c-orgs)", x: 950 },
  { label: "Audit", color: "var(--c-audit)", x: 1130 },
];

const layers = [
  { y: 60, name: "Client" },
  { y: 200, name: "Platform" },
  { y: 340, name: "Modules" },
];

/** Eight short ticks just off the corners of a box: the sheet's crop marks. */
function Crop({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const o = 7;
  const l = 6;
  const d = [
    `M${x - o - l} ${y}h${l}M${x} ${y - o - l}v${l}`,
    `M${x + w + o} ${y}h${l}M${x + w} ${y - o - l}v${l}`,
    `M${x - o - l} ${y + h}h${l}M${x} ${y + h + o}v${l}`,
    `M${x + w + o} ${y + h}h${l}M${x + w} ${y + h + o}v${l}`,
  ].join("");
  return <path d={d} stroke="var(--color-mark)" strokeWidth="1" fill="none" />;
}

export function HeroMap() {
  return (
    <svg viewBox="0 0 1200 400" className="h-auto w-full overflow-visible" aria-hidden="true" focusable="false">
      {/* construction guides */}
      {layers.map((l, i) => (
        <g key={l.name}>
          <path
            d={`M0 ${l.y + 0.5}H1200`}
            pathLength={1}
            stroke="var(--color-accent)"
            strokeWidth="1"
            fill="none"
            className="guide-draw"
            style={{ ["--i" as string]: i }}
          />
          <text x="0" y={l.y - 10} fontSize="14" fontWeight="500" fill="var(--color-muted)" className="font-sans">
            {l.name}
          </text>
        </g>
      ))}
      {/* edges */}
      <path d="M860 84V164" stroke="var(--color-ink)" strokeWidth="1" fill="none" />
      {modules.map((m) => (
        <path key={m.label} d={`M860 236V280H${m.x}V318`} stroke="var(--color-ink)" strokeWidth="1" fill="none" />
      ))}

      {/* developer app */}
      <rect x="770" y="36" width="180" height="48" rx="2" fill="var(--color-paper-hi)" stroke="var(--color-ink)" />
      <Crop x={770} y={36} w={180} h={48} />
      <text x="860" y="65" textAnchor="middle" fontSize="16" fill="var(--color-ink-2)" className="font-sans">
        Developer app
      </text>

      {/* platform */}
      <rect x="740" y="164" width="240" height="72" rx="2" fill="var(--color-paper-hi)" stroke="var(--color-ink)" />
      <Crop x={740} y={164} w={240} h={72} />
      <text x="860" y="204" textAnchor="middle" fontSize="30" fill="var(--color-ink)" className="font-serif">
        ONVIX
      </text>
      <text x="860" y="225" textAnchor="middle" fontSize="13" fill="var(--color-muted)" className="font-sans">
        multi-tenant BaaS
      </text>

      {/* modules */}
      {modules.map((m) => (
        <g key={m.label}>
          <rect x={m.x - 70} y="318" width="140" height="44" rx="2" fill="var(--color-paper-hi)" stroke="var(--color-ink)" />
          <Crop x={m.x - 70} y={318} w={140} h={44} />
          <rect x={m.x - 52} y="336" width="8" height="8" fill={m.color} />
          <text x={m.x + 8} y="345" textAnchor="middle" fontSize="15" fill="var(--color-ink-2)" className="font-sans">
            {m.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

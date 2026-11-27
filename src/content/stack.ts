export type ProjectId = "onvix" | "rolevance" | "bandel" | "autodap" | "dismanto";

export const projectNames: Record<ProjectId, string> = {
  onvix: "ONVIX",
  rolevance: "Rolevance",
  bandel: "Bandel",
  autodap: "AutoDap",
  dismanto: "Dismanto",
};

export type StackLayer = {
  layer: string;
  blurb: string;
  items: { name: string; usedIn: ProjectId[] }[];
};

/** Skills grouped by layer, each mapped to where it was used in production. */
export const stack: StackLayer[] = [
  {
    layer: "Framework",
    blurb: "Rendering, routing, app structure",
    items: [
      { name: "React 19", usedIn: ["onvix", "rolevance", "bandel", "autodap"] },
      { name: "Next.js 15 · App Router", usedIn: ["onvix", "rolevance"] },
      { name: "TypeScript", usedIn: ["onvix", "rolevance", "dismanto"] },
      { name: "Angular", usedIn: ["dismanto"] },
    ],
  },
  {
    layer: "State & data",
    blurb: "Where state lives and how it syncs",
    items: [
      { name: "Redux", usedIn: ["onvix"] },
      { name: "React Context", usedIn: ["onvix", "bandel"] },
      { name: "WebSockets", usedIn: ["onvix"] },
      { name: "REST APIs", usedIn: ["onvix", "autodap", "dismanto"] },
      { name: "NgRx", usedIn: [] },
    ],
  },
  {
    layer: "Styling & UI",
    blurb: "Design systems and component libraries",
    items: [
      { name: "Tailwind CSS 4", usedIn: ["onvix"] },
      { name: "CSS Modules", usedIn: ["onvix"] },
      { name: "SCSS", usedIn: ["bandel"] },
      { name: "Fuse React / MUI", usedIn: ["autodap"] },
      { name: "WCAG accessibility", usedIn: ["bandel"] },
    ],
  },
  {
    layer: "Auth & security",
    blurb: "Identity, sessions, access control",
    items: [
      { name: "Better Auth", usedIn: ["onvix"] },
      { name: "Two-factor auth", usedIn: ["onvix", "rolevance"] },
      { name: "Passkeys", usedIn: ["onvix"] },
      { name: "OAuth / social login", usedIn: ["onvix"] },
      { name: "Role-based access", usedIn: ["onvix", "rolevance"] },
    ],
  },
  {
    layer: "Backend & infra",
    blurb: "Enough backend to own features end to end",
    items: [
      { name: "Node.js", usedIn: ["onvix", "autodap", "dismanto"] },
      { name: "SQL · stored procedures", usedIn: ["autodap", "dismanto"] },
      { name: "Turso · Bunny.net SQL", usedIn: ["onvix"] },
      { name: "DigitalOcean · AWS", usedIn: ["onvix"] },
      { name: "Nx monorepo", usedIn: ["dismanto"] },
    ],
  },
  {
    layer: "Quality",
    blurb: "How regressions get caught",
    items: [
      { name: "Vitest", usedIn: ["onvix"] },
      { name: "React Testing Library", usedIn: ["onvix"] },
      { name: "Playwright", usedIn: ["onvix"] },
      { name: "ESLint 9", usedIn: ["onvix"] },
      { name: "Lighthouse", usedIn: ["bandel"] },
    ],
  },
];

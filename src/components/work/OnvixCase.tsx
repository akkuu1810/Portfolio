import { Tabs } from "@/components/ui/Tabs";
import { ProjectIntro, type ProjectMeta } from "./ProjectIntro";
import { LazyDemo } from "./LazyDemo";

const onvix: ProjectMeta = {
  index: "01",
  name: "ONVIX",
  kind: "Multi-tenant Backend-as-a-Service",
  headline: "A Supabase-style platform: databases, auth, organizations and billing for other developers' apps.",
  problem:
    "Every module had to be tenant-aware, secure by default and operable by staff, with six developers shipping into one codebase. I owned the frontend architecture that made that possible.",
  meta: [
    { label: "Role", value: "Senior Software Engineer, Frontend Lead" },
    { label: "Scope", value: "Frontend and backend" },
    { label: "Team", value: "6 developers" },
    { label: "Period", value: "Feb to Nov 2026" },
    { label: "Company", value: "Zentech Softech" },
  ],
  stack: ["Next.js 15", "React 19", "TypeScript", "Redux", "Tailwind 4", "CSS Modules", "Better Auth", "Turso", "Node.js", "WebSockets"],
  outcomes: [
    { value: "10+", label: "auth flows shipped end to end" },
    { value: "~30%", label: "team efficiency from shared components" },
    { value: "~25%", label: "less effort per new auth flow" },
  ],
};

export function OnvixCase() {
  return (
    <article id="onvix" aria-labelledby="onvix-title" className="cv-auto">
      <ProjectIntro p={onvix} />
      <div className="mt-[var(--space-2xl)]" data-reveal>
        <Tabs
          label="ONVIX walkthrough"
          items={[
            { id: "architecture", label: "Architecture", content: <LazyDemo name="architecture" /> },
            { id: "auth", label: "Auth flows", content: <LazyDemo name="auth" /> },
            { id: "tenancy", label: "Multi-tenancy", content: <LazyDemo name="tenancy" /> },
            { id: "admin", label: "Admin & impersonation", content: <LazyDemo name="admin" /> },
          ]}
        />
      </div>
    </article>
  );
}

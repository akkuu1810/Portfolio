import { Icon, type IconName } from "@/components/ui/Icon";
import { ProjectIntro, type ProjectMeta } from "./ProjectIntro";
import { LazyDemo } from "./LazyDemo";

const rolevance: ProjectMeta = {
  index: "02",
  name: "Rolevance",
  kind: "AI-powered sales practice",
  headline: "Pharmaceutical sales reps rehearse their pitch against simulated customers before the real meeting.",
  problem:
    "A rep's first attempt at a new product pitch shouldn't be in front of a doctor. Rolevance gives them a safe place to practise, and gives managers visibility into who has.",
  meta: [
    { label: "Role", value: "Senior Software Engineer" },
    { label: "Framework", value: "Next.js" },
    { label: "Period", value: "2026" },
    { label: "Company", value: "Zentech Softech" },
  ],
  stack: ["Next.js", "React", "TypeScript", "Role-based views", "2FA"],
};

const contributions: { icon: IconName; title: string; body: string }[] = [
  { icon: "user", title: "Role-based views", body: "Separate experiences for users, managers, admins and owners." },
  { icon: "eye", title: "Manager Board", body: "Built the board managers use to follow their team's practice." },
  { icon: "play", title: "Visual onboarding", body: "Step-by-step tutorials for new users; try the tour in the demo." },
  { icon: "shield", title: "2FA on sign-up & login", body: "Added two-factor authentication to both entry points." },
  { icon: "bolt", title: "Stabilisation", body: "Led the critical and high-priority QA fixes; licensing and usage tracking." },
];

export function RolevanceCase() {
  return (
    <article id="rolevance" aria-labelledby="rolevance-title" className="cv-auto">
      <ProjectIntro p={rolevance} />
      <div className="mt-[var(--space-2xl)] grid gap-[var(--space-2xl)] lg:grid-cols-12 lg:gap-[var(--gap-columns)]" data-reveal>
        <div className="lg:col-span-8">
          <LazyDemo name="practice" />
        </div>
        <div className="lg:col-span-4">
          <h4 className="font-display text-[length:var(--text-title)] leading-tight text-ink">What I shipped</h4>
          <ul className="set mt-[var(--space-md)]">
            {contributions.map((c) => (
              <li key={c.title} className="flex gap-[var(--space-sm)] py-[var(--space-sm)]">
                <Icon name={c.icon} size={16} className="mt-[3px] shrink-0 text-muted" />
                <span>
                  <span className="block font-medium text-ink">{c.title}</span>
                  <span className="block text-sm text-ink-2">{c.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

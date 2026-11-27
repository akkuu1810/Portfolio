import { Icon, type IconName } from "@/components/ui/Icon";
import { ProjectIntro, type ProjectMeta } from "./ProjectIntro";
import { LazyDemo } from "./LazyDemo";

const rolevance: ProjectMeta = {
  index: "02",
  name: "Rolevance",
  kind: "AI-powered sales practice",
  headline: "Pharmaceutical sales reps rehearse their pitch against simulated customers before the real meeting.",
  problem:
    "A rep's first attempt at a new product pitch shouldn't be in front of a doctor. Rolevance gives them a safe place to practise — and gives managers visibility into who has.",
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
  { icon: "play", title: "Visual onboarding", body: "Step-by-step tutorials for new users — try the tour in the demo." },
  { icon: "shield", title: "2FA on sign-up & login", body: "Added two-factor authentication to both entry points." },
  { icon: "bolt", title: "Stabilisation", body: "Led the critical and high-priority QA fixes; licensing and usage tracking." },
];

export function RolevanceCase() {
  return (
    <article id="rolevance" aria-labelledby="rolevance-title" className="cv-auto scroll-mt-24">
      <ProjectIntro p={rolevance} />
      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_300px]" data-reveal>
        <LazyDemo name="practice" />
        <div className="card p-5">
          <p className="eyebrow">What I shipped</p>
          <ul className="mt-4 space-y-4">
            {contributions.map((c) => (
              <li key={c.title} className="flex gap-3">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-line text-orgs">
                  <Icon name={c.icon} size={15} />
                </span>
                <span>
                  <span className="block text-sm font-medium">{c.title}</span>
                  <span className="block text-xs text-muted">{c.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

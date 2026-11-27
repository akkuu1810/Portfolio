"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { DemoFrame } from "@/components/ui/DemoFrame";
import { Segmented } from "@/components/ui/Segmented";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

/* ---------- Scripted, fictional content ---------- */

const products = [
  { id: "cardiolex", name: "Cardiolex 10 mg", area: "Cardiology", audience: "Cardiologist" },
  { id: "glucora", name: "Glucora XR", area: "Endocrinology", audience: "Endocrinologist" },
  { id: "respivan", name: "Respivan inhaler", area: "Pulmonology", audience: "Pulmonologist" },
] as const;

type Turn = { from: "customer" | "rep"; text: string };
type Choice = { label: string; reply: string };

const script: { customer: string; choices: Choice[] }[] = [
  {
    customer: "I'm happy with what I prescribe today. Why should I look at something new?",
    choices: [
      { label: "Lead with patient outcomes", reply: "Fair question — can I share what we've seen for patients who struggle with their current therapy?" },
      { label: "Lead with the product", reply: "It's the newest option available and it's getting a lot of attention." },
    ],
  },
  {
    customer: "Go on. What about cost for my patients?",
    choices: [
      { label: "Acknowledge, then answer", reply: "That matters. Let me walk you through the access programme and typical out-of-pocket costs." },
      { label: "Deflect", reply: "Most patients don't mind once they see the results." },
    ],
  },
];

const steps = ["Choose product", "Review brief", "Practice", "Complete"] as const;

const team = [
  { name: "Priya N.", sessions: 9, product: "Cardiolex 10 mg", last: "Today" },
  { name: "Arjun M.", sessions: 6, product: "Glucora XR", last: "Yesterday" },
  { name: "Sara K.", sessions: 4, product: "Respivan inhaler", last: "2 days ago" },
  { name: "Dev P.", sessions: 2, product: "Cardiolex 10 mg", last: "This week" },
];

/* ---------- Guided tour ---------- */

const tour = [
  { id: "role", title: "Switch views", body: "Reps practise; managers track their team. Each role gets its own view." },
  { id: "steps", title: "Your progress", body: "Every session follows the same four steps, so new reps always know where they are." },
  { id: "stage", title: "Practise here", body: "Rehearse the pitch against a simulated customer before meeting a real one." },
] as const;

type TourId = (typeof tour)[number]["id"];

function TourTarget({
  id,
  active,
  index,
  onNext,
  onClose,
  children,
  className,
  inside = false,
}: {
  id: TourId;
  inside?: boolean;
  active: TourId | null;
  index: number;
  onNext: () => void;
  onClose: () => void;
  children: ReactNode;
  className?: string;
}) {
  const isActive = active === id;
  const ref = useRef<HTMLButtonElement>(null);
  const step = tour.find((t) => t.id === id)!;
  useEffect(() => {
    if (isActive) ref.current?.focus();
  }, [isActive]);
  return (
    <div className={cn("relative rounded-xl transition-shadow", isActive && "z-20 shadow-[0_0_0_3px_var(--accent),0_0_0_9999px_rgb(0_0_0/0.45)]", className)}>
      {children}
      {isActive ? (
        <div
          role="dialog"
          aria-label={`Tour step ${index + 1} of ${tour.length}: ${step.title}`}
          className={cn(
            "fade-up absolute z-30 w-64 max-w-[calc(100vw-4rem)] rounded-xl border border-line bg-surface p-4 shadow-card",
            inside ? "top-3 right-3" : "top-full left-0 mt-3",
          )}
        >
          <p className="font-mono text-[10px] text-accent">
            Tour · {index + 1}/{tour.length}
          </p>
          <p className="mt-1 text-sm font-semibold">{step.title}</p>
          <p className="mt-1 text-xs text-muted">{step.body}</p>
          <div className="mt-3 flex justify-between">
            <button type="button" onClick={onClose} className="text-xs text-muted hover:text-fg">
              Skip
            </button>
            <button ref={ref} type="button" onClick={onNext} className="rounded-md bg-fg px-3 py-1 text-xs font-medium text-bg">
              {index === tour.length - 1 ? "Done" : "Next"}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/* ---------- Demo ---------- */

export function PracticeDemo() {
  const [view, setView] = useState<"rep" | "manager">("rep");
  const [step, setStep] = useState(0);
  const [product, setProduct] = useState<(typeof products)[number]>(products[0]);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [round, setRound] = useState(0);
  const [tourIdx, setTourIdx] = useState<number | null>(null);

  const activeTour = tourIdx === null ? null : tour[tourIdx]!.id;
  const nextTour = () => setTourIdx((i) => (i === null || i >= tour.length - 1 ? null : i + 1));
  const closeTour = () => setTourIdx(null);

  useEffect(() => {
    if (tourIdx === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setTourIdx(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [tourIdx]);

  const startPractice = () => {
    setTurns([{ from: "customer", text: script[0]!.customer }]);
    setRound(0);
    setStep(2);
  };

  const choose = (c: Choice) => {
    const next = round + 1;
    const nextTurns: Turn[] = [...turns, { from: "rep", text: c.reply }];
    if (script[next]) nextTurns.push({ from: "customer", text: script[next]!.customer });
    setTurns(nextTurns);
    setRound(next);
    if (!script[next]) setTimeout(() => setStep(3), 700);
  };

  const restart = () => {
    setStep(0);
    setTurns([]);
    setRound(0);
  };

  const tourProps = { active: activeTour, onNext: nextTour, onClose: closeTour };

  return (
    <DemoFrame
      title="rolevance — practice session"
      hint="Run a practice pitch, or take the onboarding tour"
      toolbar={
        <button
          type="button"
          onClick={() => {
            setView("rep");
            setTourIdx(0);
          }}
          className="inline-flex items-center gap-1.5 rounded-md border border-line px-2 py-0.5 font-mono text-[10px] text-accent hover:border-accent"
        >
          <Icon name="play" size={10} /> onboarding tour
        </button>
      }
    >
      <div className="relative p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <TourTarget id="role" index={0} {...tourProps}>
            <Segmented
              label="View as"
              size="sm"
              value={view}
              onChange={setView}
              options={[
                { value: "rep", label: "Sales rep" },
                { value: "manager", label: "Manager Board" },
              ]}
            />
          </TourTarget>
          <span className="font-mono text-[10px] text-faint">roles: user · manager · admin · owner</span>
        </div>

        {view === "manager" ? (
          <div className="fade-up mt-5">
            <div className="mb-3 flex items-end justify-between">
              <div>
                <p className="eyebrow">Manager Board</p>
                <p className="mt-1 text-sm font-semibold">Team practice this week</p>
              </div>
              <span className="font-mono text-[11px] text-faint">21 sessions</span>
            </div>
            <ul className="space-y-2">
              {team.map((r) => (
                <li key={r.name} className="grid grid-cols-[1fr_auto] items-center gap-3 rounded-lg border border-line bg-surface px-3 py-2.5 sm:grid-cols-[140px_1fr_auto]">
                  <span className="text-sm font-medium">{r.name}</span>
                  <span className="order-3 col-span-2 flex items-center gap-2 sm:order-none sm:col-span-1">
                    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-3">
                      <span className="block h-full rounded-full bg-orgs" style={{ width: `${(r.sessions / 10) * 100}%` }} />
                    </span>
                    <span className="w-6 text-right font-mono text-[11px] text-muted">{r.sessions}</span>
                  </span>
                  <span className="text-right text-[11px] text-faint">
                    {r.product} · {r.last}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <>
            <TourTarget id="steps" index={1} {...tourProps} className="mt-5">
              <ol className="grid grid-cols-4 gap-1.5" aria-label="Session progress">
                {steps.map((s, i) => (
                  <li key={s} aria-current={i === step ? "step" : undefined}>
                    <span className={cn("block h-1 rounded-full", i <= step ? "bg-orgs" : "bg-surface-3")} />
                    <span className={cn("mt-1.5 block truncate text-[10.5px] sm:text-[11px]", i === step ? "font-medium text-fg" : "text-faint")}>
                      {i + 1}. {s}
                    </span>
                  </li>
                ))}
              </ol>
            </TourTarget>

            <TourTarget id="stage" index={2} {...tourProps} inside className="mt-4">
              <div key={step} className="fade-up min-h-[280px] rounded-xl border border-line bg-bg p-4 sm:p-5">
                {step === 0 ? (
                  <div>
                    <p className="text-sm font-semibold">What are you presenting today?</p>
                    <div className="mt-3 grid gap-2 sm:grid-cols-3">
                      {products.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          aria-pressed={product.id === p.id}
                          onClick={() => setProduct(p)}
                          className={cn(
                            "rounded-lg border p-3 text-left transition-colors",
                            product.id === p.id ? "border-orgs bg-[color-mix(in_oklab,var(--c-orgs)_10%,transparent)]" : "border-line hover:border-line-strong",
                          )}
                        >
                          <span className="block text-sm font-medium">{p.name}</span>
                          <span className="block text-[11px] text-faint">{p.area}</span>
                        </button>
                      ))}
                    </div>
                    <p className="mt-2 font-mono text-[10px] text-faint">fictional products</p>
                    <button type="button" onClick={() => setStep(1)} className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-lg bg-fg px-4 text-sm font-medium text-bg">
                      Continue <Icon name="arrowRight" size={14} />
                    </button>
                  </div>
                ) : null}

                {step === 1 ? (
                  <div>
                    <p className="eyebrow">Brief · {product.name}</p>
                    <p className="mt-2 text-sm font-semibold">You&apos;re meeting a {product.audience.toLowerCase()}.</p>
                    <ul className="mt-3 space-y-2 text-sm text-muted">
                      {["Open with the patient problem, not the product", "Expect questions on switching and cost", "Close with a clear next step"].map((t) => (
                        <li key={t} className="flex gap-2">
                          <Icon name="check" size={15} className="mt-0.5 shrink-0 text-orgs" /> {t}
                        </li>
                      ))}
                    </ul>
                    <button type="button" onClick={startPractice} className="mt-5 inline-flex h-9 items-center gap-1.5 rounded-lg bg-fg px-4 text-sm font-medium text-bg">
                      Start practice <Icon name="play" size={13} />
                    </button>
                  </div>
                ) : null}

                {step === 2 ? (
                  <div className="flex h-full flex-col">
                    <p className="flex items-center gap-2 font-mono text-[10.5px] text-faint">
                      <span className="size-1.5 rounded-full bg-ok" /> simulated {product.audience.toLowerCase()} · scripted for this demo
                    </p>
                    <ol className="mt-3 flex-1 space-y-2.5" aria-live="polite">
                      {turns.map((t, i) => (
                        <li key={i} className={cn("fade-up flex", t.from === "rep" && "justify-end")}>
                          <span
                            className={cn(
                              "max-w-[85%] rounded-2xl px-3.5 py-2 text-sm",
                              t.from === "customer" ? "rounded-bl-sm bg-surface-2" : "rounded-br-sm bg-orgs text-[var(--bg)]",
                            )}
                          >
                            <span className="sr-only">{t.from === "customer" ? "Customer: " : "You: "}</span>
                            {t.text}
                          </span>
                        </li>
                      ))}
                    </ol>
                    {script[round] ? (
                      <div className="mt-4 grid gap-2 sm:grid-cols-2">
                        {script[round]!.choices.map((c) => (
                          <button
                            key={c.label}
                            type="button"
                            onClick={() => choose(c)}
                            className="rounded-lg border border-line px-3 py-2 text-left text-xs hover:border-orgs"
                          >
                            <span className="block font-medium">{c.label}</span>
                            <span className="mt-0.5 block text-faint">&ldquo;{c.reply.slice(0, 46)}…&rdquo;</span>
                          </button>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ) : null}

                {step === 3 ? (
                  <div className="grid place-items-center py-6 text-center">
                    <span className="grid size-12 place-items-center rounded-full bg-[color-mix(in_oklab,var(--c-orgs)_16%,transparent)] text-orgs">
                      <Icon name="check" size={24} />
                    </span>
                    <p className="mt-3 text-sm font-semibold">Practice complete · {product.name}</p>
                    <p className="mt-1 max-w-xs text-xs text-muted">Run it again with different answers, or switch to the Manager Board view.</p>
                    <button type="button" onClick={restart} className="mt-4 inline-flex h-8 items-center gap-1.5 rounded-lg border border-line px-3 text-xs">
                      <Icon name="reset" size={13} /> Practise again
                    </button>
                  </div>
                ) : null}
              </div>
            </TourTarget>
          </>
        )}
      </div>
    </DemoFrame>
  );
}

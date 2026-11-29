"use client";

import { useEffect, useMemo, useState } from "react";
import { DemoFrame } from "@/components/ui/DemoFrame";
import { Segmented } from "@/components/ui/Segmented";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import {
  buildFlow,
  methodLabels,
  supportsTwoFactor,
  type AuthMethod,
  type AuthStep,
  type Provider,
} from "@/lib/authFlow";

const methods = (Object.keys(methodLabels) as AuthMethod[]).map((m) => ({ value: m, label: methodLabels[m] }));
const providers: Provider[] = ["Google", "GitHub", "Facebook", "LINE"];

const actorStyle: Record<AuthStep["actor"], string> = {
  user: "var(--c-users)",
  client: "var(--c-core)",
  server: "var(--c-db)",
  provider: "var(--c-orgs)",
  browser: "var(--c-auth)",
};

/* ---------- The mock device screen for each step ---------- */

function Field({ label, value, active, type = "text" }: { label: string; value: string; active?: boolean; type?: string }) {
  return (
    <div>
      <span className="mb-1 block text-[11px] text-faint">{label}</span>
      <div
        className={cn(
          "flex h-9 items-center rounded-lg border bg-bg px-3 font-mono text-xs",
          active ? "border-accent ring-2 ring-accent/25" : "border-line",
        )}
      >
        {type === "password" ? "••••••••••" : value}
        {active ? <span className="caret ml-0.5 h-4 w-px bg-accent" /> : null}
      </div>
    </div>
  );
}

function PrimaryButton({ children, busy }: { children: React.ReactNode; busy?: boolean }) {
  return (
    <div className="flex h-9 items-center justify-center gap-2 rounded-lg bg-fg text-xs font-medium text-bg">
      {busy ? <span className="size-3 animate-spin rounded-full border-2 border-bg/40 border-t-bg" /> : null}
      {children}
    </div>
  );
}

function CodeBoxes({ digits }: { digits: string }) {
  return (
    <div className="flex justify-between gap-1.5">
      {digits.split("").map((d, i) => (
        <span key={i} className="grid h-11 w-9 place-items-center rounded-lg border border-line bg-bg font-mono text-base">
          {d}
        </span>
      ))}
    </div>
  );
}

function DeviceScreen({ step, provider }: { step: AuthStep; provider: Provider }) {
  switch (step.screen) {
    case "credentials":
      return (
        <div className="space-y-3">
          <Field label="Email" value="dev@example.test" />
          <Field label="Password" value="" type="password" active />
          <PrimaryButton>Sign in</PrimaryButton>
          <p className="text-center text-[11px] text-faint">Forgot password?</p>
        </div>
      );
    case "email":
      return (
        <div className="space-y-3">
          <Field label="Email" value="dev@example.test" active />
          <PrimaryButton>{step.id === "forgot" ? "Send reset link" : "Email me a code"}</PrimaryButton>
        </div>
      );
    case "verifying":
      return (
        <div className="grid h-full place-items-center py-6 text-center">
          <div>
            <span className="mx-auto block size-8 animate-spin rounded-full border-2 border-line border-t-accent" />
            <p className="mt-3 text-xs text-muted">Verifying…</p>
          </div>
        </div>
      );
    case "code":
      return (
        <div className="space-y-3">
          <p className="text-xs text-muted">We emailed a 6-digit code to dev@example.test</p>
          <CodeBoxes digits="482913" />
          <PrimaryButton>Verify</PrimaryButton>
        </div>
      );
    case "totp":
      return (
        <div className="space-y-3">
          <p className="flex items-center gap-2 text-xs text-muted">
            <Icon name="shield" size={14} className="text-auth" /> Two-factor authentication
          </p>
          <CodeBoxes digits="907164" />
          <PrimaryButton>Confirm</PrimaryButton>
        </div>
      );
    case "providers":
      return (
        <div className="space-y-2">
          {providers.map((p) => (
            <div
              key={p}
              className={cn(
                "flex h-9 items-center justify-center rounded-lg border text-xs",
                p === provider ? "border-accent bg-accent-soft font-medium" : "border-line text-muted",
              )}
            >
              Continue with {p}
            </div>
          ))}
        </div>
      );
    case "consent":
      return (
        <div className="space-y-3 rounded-lg border border-line bg-bg p-3">
          <p className="text-[11px] text-muted">{provider.toLowerCase()}.com/oauth/authorize</p>
          <p className="text-sm font-medium">Authorize ONVIX demo app?</p>
          <p className="text-[11px] text-muted">Shares your name, email and profile picture.</p>
          <PrimaryButton>Authorize</PrimaryButton>
        </div>
      );
    case "passkey":
      return (
        <div className="grid place-items-center gap-3 py-2 text-center">
          <span
            className={cn(
              "grid size-14 place-items-center rounded-2xl border",
              step.id === "biometric" ? "border-auth bg-[color-mix(in_oklab,var(--c-auth)_14%,transparent)] text-auth" : "border-line text-muted",
            )}
          >
            <Icon name="fingerprint" size={28} />
          </span>
          <p className="text-xs text-muted">{step.id === "biometric" ? "Touch the sensor to continue" : "Sign in with a passkey"}</p>
          {step.id !== "biometric" ? <PrimaryButton>Use passkey</PrimaryButton> : null}
        </div>
      );
    case "inbox":
      return (
        <div className="space-y-2 rounded-lg border border-line bg-bg p-3">
          <p className="text-[11px] text-muted">Inbox, just now</p>
          <p className="text-sm font-medium">Reset your password</p>
          <p className="text-[11px] text-muted">Click the link below to choose a new password. It expires soon.</p>
          <p className="text-xs font-medium text-ink underline decoration-accent">Reset password</p>
        </div>
      );
    case "new-password":
      return (
        <div className="space-y-3">
          <Field label="New password" value="" type="password" active />
          <Field label="Confirm password" value="" type="password" />
          <PrimaryButton>Update password</PrimaryButton>
        </div>
      );
    case "session":
      return (
        <div className="grid place-items-center gap-2 py-4 text-center">
          <span className="grid size-11 place-items-center rounded-full bg-[color-mix(in_oklab,var(--ok)_15%,transparent)] text-ok">
            <Icon name="check" size={22} />
          </span>
          <p className="text-sm font-medium">Signed in</p>
          <p className="text-[11px] text-muted">Cookie set: session, httpOnly, secure</p>
        </div>
      );
    case "dashboard":
      return (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Welcome back</span>
            <span className="size-6 rounded-full bg-surface-3" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-12 rounded-md bg-surface-2" />
            ))}
          </div>
          <div className="h-16 rounded-md bg-surface-2" />
        </div>
      );
    case "signin-again":
      return (
        <div className="space-y-3">
          <p className="rounded-md bg-[color-mix(in_oklab,var(--ok)_12%,transparent)] px-3 py-2 text-[11px] text-ok">
            Password updated. Please sign in.
          </p>
          <Field label="Email" value="dev@example.test" />
          <PrimaryButton>Sign in</PrimaryButton>
        </div>
      );
  }
}

/* ---------- Simulator ---------- */

export function AuthFlowSimulator() {
  const [method, setMethod] = useState<AuthMethod>("password");
  const [twoFactor, setTwoFactor] = useState(true);
  const [provider, setProvider] = useState<Provider>("GitHub");
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  const steps = useMemo(() => buildFlow(method, { twoFactor, provider }), [method, twoFactor, provider]);
  const current = Math.min(index, steps.length - 1);
  const step = steps[current]!;
  const done = current === steps.length - 1;

  // Autoplay walks the flow, then stops on the final step.
  useEffect(() => {
    if (!playing) return;
    if (done) {
      const t = setTimeout(() => setPlaying(false), 0);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setIndex((i) => i + 1), 1600);
    return () => clearTimeout(t);
  }, [playing, done, current]);

  const reset = (fn: () => void) => {
    fn();
    setIndex(0);
    setPlaying(false);
  };

  const requests = steps.slice(0, current + 1).filter((s) => s.request);

  return (
    <DemoFrame
      title="ONVIX auth flow simulator"
      hint="Pick a method, then step through it or press play"
      toolbar={
        <span className="text-[0.8125rem] tabular-nums text-muted">
          Step {current + 1} of {steps.length}
        </span>
      }
    >
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3 border-b border-rule px-4 py-3 sm:px-6">
        <Segmented
          label="Sign-in method"
          size="sm"
          value={method}
          options={methods}
          onChange={(m) => reset(() => setMethod(m))}
        />
        <label className={cn("flex items-center gap-2 text-sm", !supportsTwoFactor(method) && "cursor-not-allowed opacity-40")}>
          <input
            type="checkbox"
            className="size-4 accent-[var(--accent)]"
            checked={twoFactor && supportsTwoFactor(method)}
            disabled={!supportsTwoFactor(method)}
            onChange={(e) => reset(() => setTwoFactor(e.target.checked))}
          />
          2FA enabled
        </label>
        {method === "social" ? (
          <Segmented
            label="Provider"
            size="sm"
            value={provider}
            options={providers.map((p) => ({ value: p, label: p }))}
            onChange={(p) => reset(() => setProvider(p))}
          />
        ) : null}
      </div>

      <div className="grid gap-0 md:grid-cols-[minmax(0,300px)_1fr]">
        {/* Device */}
        <div className="bg-grid flex items-start justify-center border-b border-rule p-5 md:border-r md:border-b-0 sm:p-6">
          <div className="w-full max-w-[260px] rounded-[22px] border border-ink/40 bg-paper-hi p-2">
            <div className="rounded-[16px] border border-line bg-bg-elev p-4">
              <div className="mb-4 flex items-center gap-2">
                <span className="grid size-6 place-items-center rounded-[2px] bg-ink text-[11px] font-medium text-paper">ON</span>
                <span className="text-xs font-medium">Sign in</span>
                <Icon name="lock" size={12} className="ml-auto text-faint" />
              </div>
              <div key={`${method}-${step.id}`} className="fade-up min-h-[188px]">
                <DeviceScreen step={step} provider={provider} />
              </div>
            </div>
          </div>
        </div>

        {/* Timeline + log */}
        <div className="flex min-w-0 flex-col">
          <ol className="flex-1 space-y-1 p-4 sm:p-5" aria-label="Flow steps">
            {steps.map((s, i) => {
              const state = i < current ? "done" : i === current ? "current" : "todo";
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setPlaying(false);
                      setIndex(i);
                    }}
                    aria-current={state === "current" ? "step" : undefined}
                    className={cn(
                      "flex w-full gap-3 rounded-[2px] px-3 py-2 text-left transition-colors duration-[var(--dur-short)] active:bg-paper-3",
                      state === "current" ? "bg-paper-2" : "hover:bg-paper-2",
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border text-[11px] tabular-nums",
                        state === "todo" && "border-line text-faint",
                      )}
                      style={
                        state !== "todo"
                          ? { borderColor: actorStyle[s.actor], color: state === "done" ? "var(--bg)" : actorStyle[s.actor], background: state === "done" ? actorStyle[s.actor] : "transparent" }
                          : undefined
                      }
                    >
                      {state === "done" ? <Icon name="check" size={11} strokeWidth={3} /> : i + 1}
                    </span>
                    <span className="min-w-0">
                      <span className="flex flex-wrap items-baseline gap-x-2">
                        <span className={cn("text-sm", state === "todo" ? "text-muted" : "font-medium")}>{s.title}</span>
                        <span className="text-[11px] text-muted">{s.actor}</span>
                      </span>
                      {state === "current" ? <span className="mt-1 block text-xs text-muted">{s.detail}</span> : null}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="border-t border-rule bg-paper-2 px-4 py-3 font-mono text-[0.8125rem] sm:px-5" aria-label="Request log">
            <p className="mb-1.5 font-sans text-[0.8125rem] text-muted">Network (illustrative)</p>
            <div className="min-h-[58px] space-y-1">
              {requests.length === 0 ? <p className="font-sans text-muted">No requests yet</p> : null}
              {requests.map((s) => (
                <p key={s.id} className="flex min-w-0 gap-2 fade-up">
                  <span className="w-9 shrink-0 font-medium text-ink">{s.request!.method}</span>
                  <span className="min-w-0 truncate text-muted">{s.request!.path}</span>
                  <span className={cn("ml-auto shrink-0", s.request!.status < 300 ? "text-ok" : "text-warn")}>
                    {s.request!.status}
                  </span>
                </p>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 border-t border-rule px-4 py-3 sm:px-5">
            <button
              type="button"
              onClick={() => setIndex((i) => Math.max(0, Math.min(i, steps.length - 1) - 1))}
              disabled={current === 0}
              className="inline-flex h-9 items-center gap-1.5 rounded-[2px] border border-ink/40 px-3 text-sm hover:bg-paper-2 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Icon name="back" size={13} /> Back
            </button>
            <button
              type="button"
              onClick={() => setIndex((i) => Math.min(steps.length - 1, Math.min(i, steps.length - 1) + 1))}
              disabled={done}
              className="inline-flex h-9 items-center gap-1.5 rounded-[2px] bg-ink px-3 text-sm font-medium text-paper hover:bg-ink-2 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next <Icon name="arrowRight" size={13} />
            </button>
            <button
              type="button"
              onClick={() => {
                if (done) setIndex(0);
                setPlaying((p) => !p);
              }}
              aria-pressed={playing}
              className="inline-flex h-9 items-center gap-1.5 rounded-[2px] border border-ink/40 px-3 text-sm hover:bg-paper-2 active:translate-y-px"
            >
              <Icon name={playing ? "pause" : "play"} size={13} /> {playing ? "Pause" : "Play"}
            </button>
            <button
              type="button"
              onClick={() => reset(() => undefined)}
              className="ml-auto inline-flex h-9 items-center gap-1.5 rounded-[2px] px-2 text-sm text-ink-2 hover:text-ink active:translate-y-px"
            >
              <Icon name="reset" size={13} /> Restart
            </button>
          </div>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Step {current + 1} of {steps.length}: {step.title}. {step.detail}
      </p>
    </DemoFrame>
  );
}

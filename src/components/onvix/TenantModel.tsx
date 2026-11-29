"use client";

import { useEffect, useRef, useState } from "react";
import { DemoFrame } from "@/components/ui/DemoFrame";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

type Role = "Owner" | "Admin" | "Member";
type Member = { email: string; role: Role; status: "active" | "pending" };
type Tenant = { id: string; name: string; db: string; members: Member[] };

const initialTenants: Tenant[] = [
  {
    id: "acme",
    name: "Example Clinic",
    db: "example-clinic.db",
    members: [
      { email: "maya@clinic.example", role: "Owner", status: "active" },
      { email: "ravi@clinic.example", role: "Admin", status: "active" },
    ],
  },
  {
    id: "northwind",
    name: "Example Freight",
    db: "example-freight.db",
    members: [{ email: "lee@freight.example", role: "Owner", status: "active" }],
  },
  {
    id: "globex",
    name: "Example Studio",
    db: "example-studio.db",
    members: [
      { email: "sam@studio.example", role: "Owner", status: "active" },
      { email: "ana@studio.example", role: "Member", status: "active" },
    ],
  },
];

function Cylinder({ active, label }: { active: boolean; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <svg viewBox="0 0 48 56" className="h-12 w-10" aria-hidden>
        <ellipse cx="24" cy="10" rx="20" ry="7" fill="var(--surface-2)" stroke={active ? "var(--c-db)" : "var(--border-strong)"} strokeWidth="1.5" />
        <path d="M4 10v34c0 4 9 7 20 7s20-3 20-7V10" fill="var(--surface-2)" stroke={active ? "var(--c-db)" : "var(--border-strong)"} strokeWidth="1.5" />
        <path d="M4 27c0 4 9 7 20 7s20-3 20-7" fill="none" stroke={active ? "var(--c-db)" : "var(--border-strong)"} strokeWidth="1" opacity="0.6" />
        {active ? <ellipse cx="24" cy="10" rx="20" ry="7" fill="var(--c-db)" opacity="0.3" /> : null}
      </svg>
      <span className={cn("text-[11px]", active ? "font-medium text-db" : "text-muted")}>{label}</span>
    </div>
  );
}

export function TenantModel() {
  const [tenants, setTenants] = useState(initialTenants);
  const [selected, setSelected] = useState("northwind");
  const [email, setEmail] = useState("jo@freight.example");
  const [role, setRole] = useState<Role>("Member");
  const [log, setLog] = useState<string[]>([]);
  const [writing, setWriting] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const tenant = tenants.find((t) => t.id === selected)!;
  const domain = tenant.members[0]!.email.split("@")[1];

  const flash = (id: string) => {
    setWriting(id);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setWriting(null), 1400);
  };

  const update = (fn: (t: Tenant) => Tenant) => setTenants((all) => all.map((t) => (t.id === selected ? fn(t) : t)));

  const invite = (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim().toLowerCase();
    if (!value || tenant.members.some((m) => m.email === value)) return;
    update((t) => ({ ...t, members: [...t.members, { email: value, role, status: "pending" }] }));
    setLog((l) => [`POST /organization/invite-member  ${value} → ${tenant.db}`, ...l].slice(0, 4));
    flash(selected);
    setEmail("");
  };

  const accept = (memberEmail: string) => {
    update((t) => ({
      ...t,
      members: t.members.map((m) => (m.email === memberEmail ? { ...m, status: "active" } : m)),
    }));
    setLog((l) => [`POST /organization/accept-invitation  ${memberEmail} → ${tenant.db}`, ...l].slice(0, 4));
    flash(selected);
  };

  return (
    <DemoFrame
      title="ONVIX multi-tenant model"
      hint="Pick a tenant, invite someone, then accept the invite"
    >
      <div className="grid lg:grid-cols-[1.3fr_1fr]">
        {/* Topology */}
        <div className="bg-grid border-b border-rule p-4 sm:p-6 lg:border-r lg:border-b-0">
          <div className="mx-auto max-w-[520px]">
            <div className="rounded-[3px] border border-ink bg-paper-hi px-4 py-3 text-center">
              <p className="text-[0.8125rem] text-muted">Shared</p>
              <p className="text-sm font-semibold">ONVIX platform: app, auth, admin</p>
            </div>
            <div aria-hidden className="mx-auto h-6 w-px bg-ink/50" />
            <div aria-hidden className="mx-auto h-px w-2/3 bg-ink/50" />
            <div role="group" aria-label="Choose a tenant" className="grid grid-cols-3 gap-2 pt-6 sm:gap-3">
              {tenants.map((t) => {
                const isSel = t.id === selected;
                return (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={isSel}
                    onClick={() => {
                      setSelected(t.id);
                      setEmail(`jo@${t.members[0]!.email.split("@")[1]}`);
                    }}
                    className={cn(
                      "relative flex flex-col items-center gap-3 rounded-[3px] border bg-paper-hi px-2 py-3 transition-[border-color,opacity] duration-[var(--dur-short)] active:translate-y-px",
                      isSel ? "border-orgs shadow-[0_0_0_3px_color-mix(in_oklab,var(--c-orgs)_20%,transparent)]" : "border-ink/30 opacity-80 hover:opacity-100",
                    )}
                  >
                    <span aria-hidden className="absolute -top-6 left-1/2 h-6 w-px bg-ink/50" />
                    <span className="text-center">
                      <span className="block text-[11px] text-muted">Tenant</span>
                      <span className="block text-xs font-semibold sm:text-sm">{t.name}</span>
                      <span className="block text-[11px] text-muted">{t.members.length} members</span>
                    </span>
                    <Cylinder active={writing === t.id} label={t.db} />
                  </button>
                );
              })}
            </div>
            <p className="mt-5 flex items-start gap-2 text-sm text-ink-2">
              <Icon name="lock" size={14} className="mt-0.5 shrink-0 text-db" />
              Every write lands only in the selected tenant&apos;s own database: watch which cylinder lights up.
            </p>
          </div>
        </div>

        {/* Org panel */}
        <div className="p-4 sm:p-6">
          <h4 className="font-display text-[length:var(--text-title)] leading-tight text-ink">{tenant.name}</h4>

          <ul className="set mt-4" aria-label={`${tenant.name} members`}>
            {tenant.members.map((m) => (
              <li key={m.email} className="flex items-center gap-3 py-2.5 fade-up">
                <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full bg-paper-3 text-[11px] font-medium">
                  {m.email.slice(0, 2).toUpperCase()}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm">{m.email}</span>
                  <span className="block text-[0.8125rem] text-muted">{m.role}</span>
                </span>
                {m.status === "pending" ? (
                  <button
                    type="button"
                    onClick={() => accept(m.email)}
                    className="shrink-0 rounded-[2px] border border-warn px-2 py-1 text-xs font-medium text-warn hover:bg-warn/10 active:translate-y-px"
                  >
                    Accept invite
                  </button>
                ) : (
                  <span className="shrink-0 text-xs text-ok">Active</span>
                )}
              </li>
            ))}
          </ul>

          <form onSubmit={invite} className="mt-4 flex flex-col gap-2 sm:flex-row">
            <label className="sr-only" htmlFor="invite-email">
              Email to invite
            </label>
            <input
              id="invite-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={`name@${domain}`}
              className="h-10 min-w-0 flex-1 rounded-[2px] border border-[var(--color-muted)] bg-paper px-3 text-sm"
            />
            <label className="sr-only" htmlFor="invite-role">
              Role
            </label>
            <select
              id="invite-role"
              value={role}
              onChange={(e) => setRole(e.target.value as Role)}
              className="h-10 rounded-[2px] border border-[var(--color-muted)] bg-paper px-2 text-sm"
            >
              <option>Member</option>
              <option>Admin</option>
            </select>
            <button type="submit" className="h-10 rounded-[2px] bg-ink px-4 text-sm font-medium text-paper hover:bg-ink-2 active:translate-y-px">
              Invite
            </button>
          </form>

          <div className="mt-4 rounded-[2px] bg-paper-2 p-3 font-mono text-[0.8125rem] text-ink-2" aria-live="polite">
            <p className="font-sans text-muted">Activity (illustrative)</p>
            {log.length === 0 ? <p className="mt-1 font-sans text-muted">Invite someone to see the request</p> : null}
            {log.map((l, i) => (
              <p key={`${l}-${i}`} className={cn("mt-1 break-all", i === 0 && "text-ink")}>
                {l}
              </p>
            ))}
          </div>
        </div>
      </div>
    </DemoFrame>
  );
}

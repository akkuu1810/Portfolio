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
    name: "Acme Health",
    db: "acme-health.db",
    members: [
      { email: "maya@acme.test", role: "Owner", status: "active" },
      { email: "ravi@acme.test", role: "Admin", status: "active" },
    ],
  },
  {
    id: "northwind",
    name: "Northwind",
    db: "northwind.db",
    members: [{ email: "lee@northwind.test", role: "Owner", status: "active" }],
  },
  {
    id: "globex",
    name: "Globex",
    db: "globex.db",
    members: [
      { email: "sam@globex.test", role: "Owner", status: "active" },
      { email: "ana@globex.test", role: "Member", status: "active" },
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
        {active ? <ellipse cx="24" cy="10" rx="20" ry="7" fill="var(--c-db)" opacity="0.25" className="pulse-ring" /> : null}
      </svg>
      <span className={cn("font-mono text-[10px]", active ? "text-db" : "text-faint")}>{label}</span>
    </div>
  );
}

export function TenantModel() {
  const [tenants, setTenants] = useState(initialTenants);
  const [selected, setSelected] = useState("northwind");
  const [email, setEmail] = useState("jo@northwind.test");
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
      title="onvix — multi-tenant model"
      hint="Pick a tenant, invite someone, then accept the invite"
    >
      <div className="grid lg:grid-cols-[1.3fr_1fr]">
        {/* Topology */}
        <div className="bg-grid border-b border-line p-4 sm:p-6 lg:border-r lg:border-b-0">
          <div className="mx-auto max-w-[520px]">
            <div className="rounded-xl border border-accent/60 bg-surface px-4 py-3 text-center">
              <p className="font-mono text-[11px] text-faint">shared</p>
              <p className="text-sm font-semibold">ONVIX platform · app, auth, admin</p>
            </div>
            <div aria-hidden className="mx-auto h-6 w-px bg-line-strong" />
            <div aria-hidden className="mx-auto h-px w-2/3 bg-line-strong" />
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
                      "relative flex flex-col items-center gap-3 rounded-xl border bg-surface px-2 py-3 transition-all",
                      isSel ? "border-orgs shadow-[0_0_0_3px_color-mix(in_oklab,var(--c-orgs)_20%,transparent)]" : "border-line opacity-80 hover:opacity-100",
                    )}
                  >
                    <span aria-hidden className="absolute -top-6 left-1/2 h-6 w-px bg-line-strong" />
                    <span className="text-center">
                      <span className="block font-mono text-[10px] text-faint">tenant</span>
                      <span className="block text-xs font-semibold sm:text-sm">{t.name}</span>
                      <span className="block text-[10px] text-faint">{t.members.length} members</span>
                    </span>
                    <Cylinder active={writing === t.id} label={t.db} />
                  </button>
                );
              })}
            </div>
            <p className="mt-5 flex items-start gap-2 text-xs text-muted">
              <Icon name="lock" size={14} className="mt-0.5 shrink-0 text-db" />
              Every write lands only in the selected tenant&apos;s own database — watch which cylinder lights up.
            </p>
          </div>
        </div>

        {/* Org panel */}
        <div className="p-4 sm:p-6">
          <p className="eyebrow">Organization</p>
          <h4 className="mt-1 text-lg font-semibold">{tenant.name}</h4>

          <ul className="mt-4 divide-y divide-line rounded-xl border border-line" aria-label={`${tenant.name} members`}>
            {tenant.members.map((m) => (
              <li key={m.email} className="flex items-center gap-3 px-3 py-2.5 fade-up">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-surface-3 font-mono text-[10px] uppercase">
                  {m.email.slice(0, 2)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm">{m.email}</span>
                  <span className="block text-[11px] text-faint">{m.role}</span>
                </span>
                {m.status === "pending" ? (
                  <button
                    type="button"
                    onClick={() => accept(m.email)}
                    className="shrink-0 rounded-md border border-warn/50 px-2 py-1 font-mono text-[10px] text-warn hover:bg-warn/10"
                  >
                    pending · accept
                  </button>
                ) : (
                  <span className="shrink-0 font-mono text-[10px] text-ok">active</span>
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
              className="h-9 min-w-0 flex-1 rounded-lg border border-line bg-bg px-3 text-sm"
            />
            <label className="sr-only" htmlFor="invite-role">
              Role
            </label>
            <select
              id="invite-role"
              value={role}
              onChange={(e) => setRole(e.target.value as Role)}
              className="h-9 rounded-lg border border-line bg-bg px-2 text-sm"
            >
              <option>Member</option>
              <option>Admin</option>
            </select>
            <button type="submit" className="h-9 rounded-lg bg-fg px-3 text-sm font-medium text-bg">
              Invite
            </button>
          </form>

          <div className="mt-4 rounded-lg border border-line bg-bg p-3 font-mono text-[10.5px] text-muted" aria-live="polite">
            <p className="text-faint">activity · illustrative</p>
            {log.length === 0 ? <p className="mt-1 text-faint">— invite someone to see the request —</p> : null}
            {log.map((l, i) => (
              <p key={`${l}-${i}`} className={cn("mt-1 break-all", i === 0 && "text-fg")}>
                {l}
              </p>
            ))}
          </div>
        </div>
      </div>
    </DemoFrame>
  );
}

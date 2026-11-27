"use client";

import { useEffect, useRef, useState } from "react";
import { DemoFrame } from "@/components/ui/DemoFrame";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

type User = { id: string; name: string; email: string; org: string; role: string; sessions: number };
type AuditEvent = { id: number; type: string; actor: string; target?: string; at: string; tone: "info" | "warn" | "ok" };

const users: User[] = [
  { id: "u1", name: "Maya Patel", email: "maya@acme.test", org: "Acme Health", role: "Owner", sessions: 2 },
  { id: "u2", name: "Lee Chen", email: "lee@northwind.test", org: "Northwind", role: "Owner", sessions: 1 },
  { id: "u3", name: "Ana Ruiz", email: "ana@globex.test", org: "Globex", role: "Member", sessions: 3 },
  { id: "u4", name: "Ravi Shah", email: "ravi@acme.test", org: "Acme Health", role: "Admin", sessions: 1 },
];

const sections = ["Users", "Organizations", "Tenants", "Staff", "Billing plans", "Audit logs", "Email templates", "Auth providers"];

const ambient: Omit<AuditEvent, "id" | "at">[] = [
  { type: "user.signed_in", actor: "lee@northwind.test", tone: "info" },
  { type: "org.member_invited", actor: "maya@acme.test", target: "jo@acme.test", tone: "info" },
  { type: "session.created", actor: "ana@globex.test", tone: "info" },
  { type: "two_factor.enabled", actor: "ravi@acme.test", tone: "ok" },
];

let seq = 0;
const stamp = () => {
  const d = new Date();
  return d.toTimeString().slice(0, 8);
};

export function AdminConsole() {
  const [impersonating, setImpersonating] = useState<User | null>(null);
  const [events, setEvents] = useState<AuditEvent[]>([]);
  const [live, setLive] = useState(true);
  const [announce, setAnnounce] = useState("");
  const ambientIdx = useRef(0);

  const push = (e: Omit<AuditEvent, "id" | "at">) =>
    setEvents((list) => [{ ...e, id: ++seq, at: stamp() }, ...list].slice(0, 7));

  // Simulated WebSocket feed: events arrive without polling.
  useEffect(() => {
    if (!live) return;
    const t = setInterval(() => {
      const e = ambient[ambientIdx.current++ % ambient.length]!;
      push(e);
    }, 3200);
    return () => clearInterval(t);
  }, [live]);

  const start = (u: User) => {
    setImpersonating(u);
    setAnnounce(`Now viewing as ${u.name}. Audit event recorded.`);
    push({ type: "admin.impersonation_started", actor: "staff@onvix.test", target: u.email, tone: "warn" });
  };
  const stop = () => {
    if (impersonating) {
      push({ type: "admin.impersonation_stopped", actor: "staff@onvix.test", target: impersonating.email, tone: "ok" });
    }
    setImpersonating(null);
    setAnnounce("Impersonation stopped. Audit event recorded.");
  };
  const revoke = (u: User) => {
    setAnnounce(`Session revoked for ${u.name}.`);
    push({ type: "session.revoked", actor: "staff@onvix.test", target: u.email, tone: "warn" });
  };

  return (
    <DemoFrame
      title={impersonating ? `onvix — viewing as ${impersonating.email}` : "onvix — admin console"}
      hint="Impersonate a user, then stop — every action streams into the audit log"
      toolbar={
        <button
          type="button"
          onClick={() => setLive((l) => !l)}
          aria-pressed={live}
          className="flex items-center gap-1.5 rounded-md border border-line px-2 py-0.5 font-mono text-[10px] text-muted"
        >
          <span className={cn("size-1.5 rounded-full", live ? "bg-ok" : "bg-faint")} />
          ws {live ? "connected" : "paused"}
        </button>
      }
    >
      <div className="grid xl:grid-cols-[1fr_300px]">
        <div className="min-w-0">
          {impersonating ? (
            <div className="fade-up">
              <div className="flex flex-wrap items-center gap-3 border-b border-warn/40 bg-[color-mix(in_oklab,var(--warn)_14%,transparent)] px-4 py-2.5 text-sm">
                <Icon name="eye" size={16} className="text-warn" />
                <span className="min-w-0 flex-1">
                  Viewing as <strong className="font-semibold">{impersonating.name}</strong>
                  <span className="text-muted"> · {impersonating.org}</span>
                </span>
                <button type="button" onClick={stop} className="rounded-md bg-fg px-3 py-1 text-xs font-medium text-bg">
                  Stop impersonating
                </button>
              </div>
              <div className="p-4 sm:p-6">
                <p className="text-sm text-muted">The app as {impersonating.name.split(" ")[0]} sees it:</p>
                <div className="mt-4 rounded-xl border border-line bg-bg p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold">{impersonating.org}</span>
                    <span className="font-mono text-[11px] text-faint">{impersonating.role}</span>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {["Projects", "Members", "API keys"].map((l, i) => (
                      <div key={l} className="rounded-lg border border-line bg-surface p-3">
                        <p className="text-[11px] text-faint">{l}</p>
                        <p className="mt-1 text-lg font-semibold">{[4, 6, 2][i]}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 h-20 rounded-lg bg-surface-2" />
                </div>
              </div>
            </div>
          ) : (
            <div className="grid md:grid-cols-[170px_1fr]">
              <nav aria-label="Admin sections (illustration)" className="hidden border-r border-line p-3 md:block">
                <ul className="space-y-0.5">
                  {sections.map((s, i) => (
                    <li
                      key={s}
                      className={cn("rounded-md px-2.5 py-1.5 text-xs", i === 0 ? "bg-surface-2 font-medium" : "text-muted")}
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="min-w-0 p-4 sm:p-5">
                <div className="mb-3 flex items-center justify-between">
                  <h4 className="text-sm font-semibold">Users</h4>
                  <span className="font-mono text-[11px] text-faint">{users.length} of 1,284</span>
                </div>
                <div className="overflow-x-auto rounded-lg border border-line">
                  <table className="w-full min-w-[520px] text-left text-xs">
                    <thead className="bg-surface-2 text-faint">
                      <tr>
                        <th scope="col" className="px-3 py-2 font-medium">User</th>
                        <th scope="col" className="px-3 py-2 font-medium">Organization</th>
                        <th scope="col" className="px-3 py-2 font-medium">Sessions</th>
                        <th scope="col" className="px-3 py-2 font-medium"><span className="sr-only">Actions</span></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                      {users.map((u) => (
                        <tr key={u.id}>
                          <td className="px-3 py-2.5">
                            <span className="block font-medium">{u.name}</span>
                            <span className="text-faint">{u.email}</span>
                          </td>
                          <td className="px-3 py-2.5 text-muted">
                            {u.org} · {u.role}
                          </td>
                          <td className="px-3 py-2.5">
                            <button
                              type="button"
                              onClick={() => revoke(u)}
                              className="font-mono text-[11px] text-muted underline decoration-dotted underline-offset-2 hover:text-fg"
                              aria-label={`Revoke a session for ${u.name}`}
                            >
                              {u.sessions} · revoke
                            </button>
                          </td>
                          <td className="px-3 py-2.5 text-right">
                            <button
                              type="button"
                              onClick={() => start(u)}
                              className="inline-flex items-center gap-1 rounded-md border border-line px-2 py-1 text-[11px] hover:border-admin hover:text-admin"
                              aria-label={`Impersonate ${u.name}`}
                            >
                              <Icon name="eye" size={12} /> Impersonate
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Audit stream */}
        <aside className="border-t border-line bg-bg p-4 xl:border-t-0 xl:border-l" aria-label="Audit log stream">
          <div className="mb-3 flex items-center justify-between">
            <p className="eyebrow">Audit log</p>
            <span className="font-mono text-[10px] text-faint">real-time</span>
          </div>
          <ol className="space-y-1.5 font-mono text-[10.5px]">
            {events.length === 0 ? <li className="text-faint">waiting for events…</li> : null}
            {events.map((e) => (
              <li key={e.id} className="fade-up rounded-md border border-line bg-surface px-2.5 py-1.5">
                <span className="flex justify-between gap-2">
                  <span
                    className={cn(
                      "truncate",
                      e.tone === "warn" && "text-warn",
                      e.tone === "ok" && "text-ok",
                      e.tone === "info" && "text-audit",
                    )}
                  >
                    {e.type}
                  </span>
                  <span className="shrink-0 text-faint">{e.at}</span>
                </span>
                <span className="block truncate text-muted">
                  {e.actor}
                  {e.target ? ` → ${e.target}` : ""}
                </span>
              </li>
            ))}
          </ol>
        </aside>
      </div>
      <p className="sr-only" aria-live="polite">{announce}</p>
    </DemoFrame>
  );
}

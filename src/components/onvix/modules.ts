export type ModuleId = "core" | "auth" | "database" | "users" | "orgs" | "billing" | "audit" | "admin";

export type PlatformModule = {
  id: ModuleId;
  name: string;
  tagline: string;
  color: string;
  what: string;
  built: string[];
  tags: string[];
  request: string;
};

/** Content for the architecture map. Everything here is from the shipped scope. */
export const platformModules: PlatformModule[] = [
  {
    id: "core",
    name: "Platform app",
    tagline: "Next.js 15 · App Router",
    color: "var(--c-core)",
    what: "The application every module plugs into: routing, route protection, the API layer and the shared UI system.",
    built: [
      "Architected the App Router structure and middleware route protection",
      "Tenant-aware API layer reused by every feature",
      "Reusable component system — Tailwind CSS 4 + CSS Modules, Redux + React Context",
      "Code reviews for a 6-developer team; Vitest, RTL and Playwright on critical flows",
    ],
    tags: ["Next.js 15", "React 19", "TypeScript", "Redux", "Tailwind 4"],
    request: "GET /dashboard  →  middleware: session ok",
  },
  {
    id: "auth",
    name: "Authentication",
    tagline: "10+ sign-in & security flows",
    color: "var(--c-auth)",
    what: "How end users and staff prove who they are, and how sessions are kept and revoked.",
    built: [
      "Email + password, email OTP, password reset",
      "Two-factor auth and passkeys",
      "Google, Facebook, GitHub and LINE sign-in",
      "Built as reusable workflows — new flows took ~25% less effort",
    ],
    tags: ["Better Auth", "Sessions", "WebAuthn", "OAuth"],
    request: "POST /api/auth/sign-in/email  →  200",
  },
  {
    id: "database",
    name: "Database",
    tagline: "One database per tenant",
    color: "var(--c-db)",
    what: "Each tenant's data lives in its own isolated database, so one tenant can never read another's rows.",
    built: [
      "Tenant-aware data access from the frontend through the shared API layer",
      "Node.js APIs on the database-per-tenant architecture",
    ],
    tags: ["Turso", "Bunny.net SQL", "Isolation"],
    request: "POST /api/tenants/:id/query  →  tenant DB only",
  },
  {
    id: "users",
    name: "Users",
    tagline: "Accounts, sessions, activity",
    color: "var(--c-users)",
    what: "Managing the people on the platform — their profiles, active sessions and activity.",
    built: [
      "User management screens with session management",
      "User-activity API in Node.js",
      "Live session state over WebSockets instead of polling",
    ],
    tags: ["WebSockets", "Node.js", "Redux"],
    request: "GET /api/users/:id/sessions  →  200",
  },
  {
    id: "orgs",
    name: "Organizations",
    tagline: "Teams, roles, invitations",
    color: "var(--c-orgs)",
    what: "Groups users into organizations with roles, and brings new members in by invitation.",
    built: ["Organization management UI", "Team invitation flow — UI and the Node.js API behind it"],
    tags: ["RBAC", "Invitations"],
    request: "POST /api/organization/invite-member  →  200",
  },
  {
    id: "billing",
    name: "Billing plans",
    tagline: "Plans managed by operators",
    color: "var(--c-billing)",
    what: "The plans tenants subscribe to, configured by platform operators.",
    built: ["Billing-plan management inside the admin console"],
    tags: ["Admin"],
    request: "PATCH /api/admin/plans/:id  →  200",
  },
  {
    id: "audit",
    name: "Audit logs",
    tagline: "Real-time event stream",
    color: "var(--c-audit)",
    what: "A trail of who did what on the platform, streamed to the admin console as it happens.",
    built: ["Real-time audit views over WebSockets, replacing continuous API polling"],
    tags: ["WebSockets", "Streaming UI"],
    request: "ws  ←  audit.event { type: 'user.signed_in' }",
  },
  {
    id: "admin",
    name: "Admin console",
    tagline: "Operate the whole platform",
    color: "var(--c-admin)",
    what: "One control panel for staff: users, organizations, tenants, staff, billing plans, audit logs, email templates and auth providers.",
    built: [
      "Engineered the admin / staff control panel end to end",
      "Staff user impersonation for support",
      "Email-template and auth-provider management",
    ],
    tags: ["Complex tables", "Permissions", "Impersonation"],
    request: "POST /api/admin/impersonate-user  →  200",
  },
];

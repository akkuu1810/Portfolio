export type Role = {
  company: string;
  title: string;
  period: string;
  location: string;
  summary: string;
  projects?: { name: string; href?: string; note: string }[];
};

export const experience: Role[] = [
  {
    company: "Zentech Softech",
    title: "Senior Software Developer",
    period: "Feb 2026 — Nov 2026",
    location: "Ahmedabad, India",
    summary:
      "Frontend Lead on a six-engineer team building a multi-tenant BaaS — owning frontend architecture, code reviews, and the auth and admin surface.",
    projects: [
      { name: "ONVIX", href: "#onvix", note: "Frontend Lead" },
      { name: "Rolevance", href: "#rolevance", note: "Senior Software Engineer" },
    ],
  },
  {
    company: "Gateway Group of Companies",
    title: "Software Developer",
    period: "Nov 2023 — Jan 2026",
    location: "Ahmedabad, India",
    summary:
      "Built three product frontends across React and Angular, including one architected from scratch, inside an Nx monorepo.",
    projects: [
      { name: "Bandel", href: "#bandel", note: "Architected from scratch" },
      { name: "AutoDap", href: "#autodap", note: "React + API/SQL tuning" },
      { name: "Dismanto", href: "#dismanto", note: "Angular frontend lead" },
    ],
  },
  {
    company: "Cognitionteam",
    title: "Junior Software Developer",
    period: "Jun 2023 — Nov 2023",
    location: "Ahmedabad, India",
    summary: "Responsive, cross-browser Angular applications with TypeScript and REST API integration.",
  },
  {
    company: "Technomark Solutions",
    title: "Software Developer Intern",
    period: "Jan 2023 — Jun 2023",
    location: "Ahmedabad, India",
    summary: "Angular SPAs with reusable components, services and routing.",
  },
];

export const education = {
  degree: "B.E. Information Technology",
  school: "Marwadi University, Rajkot",
  period: "2019 — 2023",
  detail: "CGPA 8.58",
};

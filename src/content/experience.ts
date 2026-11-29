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
    period: "Feb to Nov 2026",
    location: "Ahmedabad, India",
    summary:
      "Senior Software Engineer and Frontend Lead on a six-engineer team building a multi-tenant BaaS, across the frontend architecture, the Node.js APIs, code reviews, and the auth and admin surface. Frontend Lead on Rolevance.",
    projects: [
      { name: "ONVIX", href: "#onvix", note: "Senior Software Engineer, Frontend Lead" },
      { name: "Rolevance", href: "#rolevance", note: "Frontend Lead" },
    ],
  },
  {
    company: "Gateway Group of Companies",
    title: "Software Developer",
    period: "Nov 2023 to Jan 2026",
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
    period: "Jun to Nov 2023",
    location: "Ahmedabad, India",
    summary: "Responsive, cross-browser Angular applications with TypeScript and REST API integration.",
  },
  {
    company: "Technomark Solutions",
    title: "Software Developer Intern",
    period: "Jan to Jun 2023",
    location: "Ahmedabad, India",
    summary: "Angular SPAs with reusable components, services and routing.",
  },
];

export const education = {
  degree: "B.E. Information Technology",
  school: "Marwadi University, Rajkot",
  period: "2019 to 2023",
  detail: "CGPA 8.58",
};

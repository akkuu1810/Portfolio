const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a /public asset path with the deployment base path. */
export const asset = (path: string) => `${basePath}${path}`;

export const site = {
  name: "Akanksha Kshatriya",
  shortName: "Akanksha",
  initials: "AK",
  title: "Senior Software Engineer",
  focus: "React.js, Next.js, TypeScript",
  location: "Ahmedabad, India",
  url: "https://akkuu1810.github.io/Portfolio",
  description:
    "Senior Software Engineer with 3.5+ years building production React and Next.js applications, most recently Frontend Lead on ONVIX, a multi-tenant Backend-as-a-Service platform (frontend and Node.js backend), and on Rolevance.",
  email: "kshatriyaakanksha22@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/akanksha-kshatriya-230183219/",
    github: "https://github.com/akkuu1810",
    source: "https://github.com/akkuu1810/Portfolio",
  },
  resumes: [
    {
      label: "Frontend résumé",
      detail: "React and Next.js, PDF",
      href: asset("/resume/Akanksha-Kshatriya-Senior-Frontend.pdf"),
    },
    {
      label: "Full-stack résumé",
      detail: "Next.js and Node.js, PDF",
      href: asset("/resume/Akanksha-Kshatriya-Senior-Fullstack.pdf"),
    },
  ],
} as const;

export const nav = [
  { href: "#work", label: "Work" },
  { href: "#approach", label: "Approach" },
  { href: "#stack", label: "Stack" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
] as const;

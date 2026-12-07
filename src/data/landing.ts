import type { IconName } from "./graphics";

// Content for the landing page. Square-bracket values are placeholders
// from the approved design that still need Zero's real content.

export const profile = {
  name: "Ahmad Fathan Hanif",
  role: "Software Engineer",
  // One line under the role: the kind of engineering, for recruiters.
  focus: "Focused on backend systems, web applications, and maintainable software.",
  summary:
    "I build products to be as easy to use as possible, by looking at them from the user's side first.",
  location: "Bandung, Indonesia",
  paletteCredit: "Moegi & Sumi · Wada No. 276",
};

// Search and link-preview text. The description ends with profile.summary,
// so editing the summary above updates the hero and search results together.
export const seo = {
  title: `${profile.name} | ${profile.role}`,
  description: `${profile.role} in ${profile.location}, building with C#, .NET and Blazor. ${profile.summary}`,
  siteName: profile.name,
  alternateName: "TiveCS",
  image: "/og-image.png",
  imageAlt: `${profile.name}, ${profile.role}, tivecs.my.id`,
};

export type Band = {
  href: string;
  label: string;
  hint: string;
  icon: IconName;
  swatch: string;
  hex: string;
  bg: string;
  download?: boolean;
};

// Order chosen by Zero: Resume sits nearest the centre of attention.
export const bands: Band[] = [
  { href: "#experience", label: "Experience", hint: "Work & story", icon: "briefcase", swatch: "Sumi", hex: "#1C1C1C", bg: "var(--color-sumi)" },
  { href: "#projects", label: "Projects", hint: "Selected work", icon: "folder", swatch: "Eosine Pink", hex: "#F37F94", bg: "var(--color-eosine)" },
  { href: "#stack", label: "Stack", hint: "Tools I use", icon: "stack", swatch: "Yellow Green", hex: "#AFD472", bg: "var(--color-yellow-green)" },
  { href: "#contact", label: "Contact Me", hint: "Get in touch", icon: "chat", swatch: "Seashell Pink", hex: "#FDD4BD", bg: "var(--color-seashell)" },
  // [RESUME PDF] not provided yet: drop the file at public/resume.pdf.
  { href: "/resume.pdf", label: "Resume", hint: "Download PDF", icon: "fileDown", swatch: "Moegi", hex: "#A7C957", bg: "var(--color-moegi)", download: true },
];

// `did` lists contributions you owned; leave it empty until you have them.
// `projects` are file names in src/content/projects/ that this job links to.
export const jobs: {
  when: string;
  title: string;
  note: string;
  did: string[];
  stack: string;
  projects: string[];
}[] = [
  {
    when: "Feb 2025 – now",
    title: "Software Engineer, PT. LEN Industri",
    note: "New modules, improvements and bug fixes for LEN's internal platform, built on request from each work unit and following its procedures.",
    did: ["QA on another module of the platform: end-to-end tests with Playwright (ongoing)."],
    stack: "C# · .NET · Blazor",
    projects: ["audit-module", "blazor-ui-component-library"],
  },
  {
    when: "2023",
    title: "Fullstack Developer Intern, Telkom Witel Solo",
    note: "Built AMDA, an app for tracking repair work on mass network outages: each job's progress, its before, during and after photo evidence, and the materials used, which roll up into a bill of quantities exported to Excel.",
    did: [],
    stack: "React · NestJS · PostgreSQL",
    projects: ["amda"],
  },
];

export const story: { when: string; title: string; note: string; project?: string }[] = [
  {
    when: "2024",
    title: "Graduated, with SIABDes TAXIon",
    project: "siabdes-taxion",
    note: "Capstone: an accounting app for village-owned enterprises (BUMDes), following the SAK EMKM standard. Built with NestJS, Next.js, Tailwind CSS, PostgreSQL, MinIO and Docker.",
  },
  { when: "2023", title: "React", note: "Learned React." },
  { when: "2022", title: "Switched to web development", note: "Back ends with NestJS." },
  { when: "2020", title: "College", note: "Telkom University, Rekayasa Perangkat Lunak (bachelor's)." },
  { when: "2018", title: "Java", note: "Wrote Java to extend what Minecraft could do." },
  { when: "~2016–17", title: "First lines of code", note: "Skript, a Minecraft scripting plugin, in 8th grade." },
];

// Where each tool was used, shown under its name. Change a label here when
// it changes, e.g. Go from "Learning" to "Personal" once that project exists.
export const usedAt: Record<string, string> = {
  Java: "Personal",
  "C#": "Work",
  TypeScript: "Internship · Capstone",
  Go: "Learning",
  ".NET": "Work",
  Blazor: "Work",
  React: "Internship · Capstone",
  "Next.js": "Capstone",
  NestJS: "Internship · Capstone",
  "Node.js": "Internship · Capstone",
  Echo: "Learning",
  "Tailwind CSS": "Capstone",
  PostgreSQL: "Internship · Capstone",
  MariaDB: "Work",
  Docker: "Work · Capstone",
  Playwright: "Work",
  AWS: "Learning",
};

export const stackGroups: { label: string; icon: IconName; items: string[] }[] = [
  { label: "Languages", icon: "code", items: ["Java", "C#", "TypeScript", "Go"] },
  { label: "Frameworks & runtimes", icon: "package", items: [".NET", "Blazor", "React", "Next.js", "NestJS", "Node.js", "Echo", "Tailwind CSS"] },
  { label: "Databases", icon: "database", items: ["PostgreSQL", "MariaDB"] },
  { label: "Tooling & cloud", icon: "wrench", items: ["Docker", "Playwright", "AWS"] },
];

export const contacts: { label: string; value: string; href: string; icon: IconName }[] = [
  { label: "GitHub", value: "github.com/TiveCS", href: "https://github.com/TiveCS", icon: "github" },
  { label: "LinkedIn", value: "Ahmad Fathan Hanif", href: "https://www.linkedin.com/in/ahmad-fathan-hanif/", icon: "linkedin" },
  { label: "Email", value: "ahmadfathanhanif@gmail.com", href: "mailto:ahmadfathanhanif@gmail.com", icon: "envelope" },
];

// Shortcuts under the hero copy: the blog first, then the contact links.
export const shortcuts: { label: string; href: string; icon: IconName }[] = [
  { label: "Blog", href: "/blog", icon: "book" },
  ...contacts.map(({ label, href, icon }) => ({ label, href, icon })),
];

// Links that leave the site open in a new tab.
export const isExternal = (href: string) => /^https?:\/\//.test(href);
export const newTab = (href: string) =>
  isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};

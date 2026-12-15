import type { IconName } from "./graphics";

// Content for the landing page. Square-bracket values are placeholders
// from the approved design that still need Zero's real content.

export const profile = {
  name: "Ahmad Fathan Hanif",
  role: "Software Engineer",
  employer: "PT. LEN Industri",
  // Shown top-left in the hero, where a recruiter's eye starts.
  openTo: "Open to Software Engineer roles",
  // The hero's main line: a short before-and-after story, not a slogan.
  hook: "I joined Indonesia's state-owned electronics and defence company without knowing C#. Within a year, I was improving how my team builds and tests software.",
  // Used only in the search and link-preview description (see seo below).
  summary:
    "I build products to be as easy to use as possible, by looking at them from the user's side first.",
  location: "Bandung, Indonesia",
  paletteCredit: "Moegi & Sumi · Wada No. 276",
};

// Three proof lines under the hero story. Each one is a fact, not an adjective.
export const proof: { label: string; text: string }[] = [
  { label: "Raises the bar", text: "Brought the team's first unit tests and a testable component library." },
  { label: "Relied on", text: "The engineer a 9-person capstone team relied on most." },
  { label: "Ships", text: "Built for two audit units at LEN, and used by Telkom." },
];

// "1 yr 10 mo" from a start month to the build date. The site rebuilds on
// every push, so this stays close to current without manual edits.
export function tenure(startYear: number, startMonth: number, now = new Date()): string {
  const months = (now.getFullYear() - startYear) * 12 + (now.getMonth() + 1 - startMonth);
  const y = Math.floor(months / 12);
  const m = months % 12;
  return [y && `${y} yr`, m && `${m} mo`].filter(Boolean).join(" ") || "new";
}
export const lenTenure = tenure(2025, 2);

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
  // Top of the band: a two-line preview of the section, so the bands read
  // as a summary before anyone scrolls.
  preview: [string, string];
  download?: boolean;
};

// Order chosen by Zero: Resume sits nearest the centre of attention.
export const bands: Band[] = [
  { href: "#experience", label: "Experience", hint: "Work & story", icon: "briefcase", swatch: "Sumi", hex: "#1C1C1C", bg: "var(--color-sumi)", preview: ["PT. LEN Industri", lenTenure] },
  { href: "#projects", label: "Projects", hint: "Selected work", icon: "folder", swatch: "Eosine Pink", hex: "#F37F94", bg: "var(--color-eosine)", preview: ["5 projects", "2 at LEN"] },
  { href: "#stack", label: "Stack", hint: "Tools I use", icon: "stack", swatch: "Yellow Green", hex: "#AFD472", bg: "var(--color-yellow-green)", preview: ["C#, .NET", "React, NestJS"] },
  { href: "#contact", label: "Contact Me", hint: "Get in touch", icon: "chat", swatch: "Seashell Pink", hex: "#FDD4BD", bg: "var(--color-seashell)", preview: ["Open to", "new roles"] },
  // Shown only once public/resume.pdf exists (see src/utils/resume.ts).
  { href: "/resume.pdf", label: "Resume", hint: "Download PDF", icon: "fileDown", swatch: "Moegi", hex: "#A7C957", bg: "var(--color-moegi)", preview: ["CV", "PDF"], download: true },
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
    when: `Feb 2025 – now · ${lenTenure}`,
    title: "Software Engineer, PT. LEN Industri",
    note: "Build and improve the internal systems LEN's units run their work on, each built to that unit's own procedures.",
    did: [
      "Made the Audit module easier and safer to change: restructured its code and added its first automated tests.",
      "Built LEN's own interface component library (with AI writing the code), replacing two paid vendor kits so the team could design the screens users needed and test them automatically.",
      "Also worked on the KMS and KPI modules, and write end-to-end tests with Playwright for another module (ongoing).",
    ],
    stack: "C# · .NET · Blazor · MariaDB",
    projects: ["audit-module", "blazor-ui-component-library"],
  },
  {
    when: "Jul – Aug 2023",
    title: "Fullstack Developer Intern, Telkom Witel Solo",
    note: "Built AMDA in two months. Telkom Witel Solo used it to track outage repairs, from photo evidence to a bill of quantities in Excel.",
    did: ["Wrote all of AMDA's code by hand, front end and back end, as the only developer."],
    stack: "React · NestJS · PostgreSQL",
    projects: ["amda"],
  },
];

export const story: { when: string; title: string; note: string; project?: string }[] = [
  {
    when: "2024",
    title: "Graduated, with SIABDes TAXIon",
    project: "siabdes-taxion",
    note: "Capstone: back-end developer on a 4-engineer team building accounting software for village-owned enterprises (BUMDes), with 5 accounting experts on the SAK EMKM rules.",
  },
  { when: "2022", title: "Switched to web development", note: "Back ends with NestJS, then React and Next.js in 2023." },
  { when: "2020", title: "College", note: "Telkom University, Rekayasa Perangkat Lunak (bachelor's)." },
  { when: "2018", title: "Java", note: "Wrote Java to extend what Minecraft could do." },
  { when: "~2016–17", title: "First lines of code", note: "Skript, a Minecraft scripting plugin, in 8th grade." },
];

// Where each tool was used, shown under its name. Change a label here when
// it changes, e.g. Go from "Learning" to "Personal" once that project exists.
export const usedAt: Record<string, string> = {
  Java: "Personal",
  "C#": "Work",
  Redis: "Work · Internship",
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

// Grouped by how each tool is used, so depth reads at a glance.
export const stackGroups: { label: string; items: string[] }[] = [
  { label: "At work now", items: ["C#", ".NET", "Blazor", "MariaDB", "Redis", "Docker", "Playwright"] },
  { label: "Shipped in projects", items: ["TypeScript", "React", "Next.js", "NestJS", "Node.js", "Tailwind CSS", "PostgreSQL", "Java"] },
  { label: "Learning now", items: ["Go", "Echo", "AWS"] },
];

// Closing pitch above the contact links.
export const pitch = {
  title: "Looking for a Software Engineer?",
  text: "I'm open to backend, frontend or fullstack roles, and to freelance projects.",
};

export const contacts: { label: string; value: string; href: string; icon: IconName }[] = [
  { label: "GitHub", value: "github.com/TiveCS", href: "https://github.com/TiveCS", icon: "github" },
  { label: "LinkedIn", value: "Ahmad Fathan Hanif", href: "https://www.linkedin.com/in/ahmad-fathan-hanif/", icon: "linkedin" },
  { label: "Email", value: "ahmadfathanhanif@gmail.com", href: "mailto:ahmadfathanhanif@gmail.com", icon: "envelope" },
];

// Text links beside the hero's main buttons.
export const heroLinks = contacts.filter((c) => c.label !== "Email");

// Links that leave the site open in a new tab.
export const isExternal = (href: string) => /^https?:\/\//.test(href);
export const newTab = (href: string) =>
  isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};

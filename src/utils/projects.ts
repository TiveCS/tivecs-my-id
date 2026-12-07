import { getCollection, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projects">;

// Published projects in their chosen order. Drafts show only in `pnpm dev`.
export async function getProjects(): Promise<Project[]> {
    const all = await getCollection("projects", ({ data }) => import.meta.env.DEV || !data.draft);
    return all.sort((a, b) => a.data.order - b.data.order);
}

// A project has a case study once the body under its header has text.
export const hasCaseStudy = (p: Project) => (p.body ?? "").trim().length > 0;

// Its case study page, or its row on /projects until the case study exists.
export const projectHref = (p: Project) => (hasCaseStudy(p) ? `/projects/${p.id}/` : `/projects/#${p.id}`);

// Status, where and period in one line for cards, skipping what's missing.
export const projectMeta = (p: Project) => [p.data.where, p.data.period].filter(Boolean).join(" · ");

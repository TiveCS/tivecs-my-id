import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"blog">;

// Published posts, newest first. Drafts are included only in `pnpm dev`.
export async function getPosts(): Promise<Post[]> {
    const posts = await getCollection("blog", ({ data }) => import.meta.env.DEV || !data.draft);
    return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

// Roughly 200 words a minute, ignoring code fences.
export function readingMinutes(body = ""): number {
    const words = body.replace(/```[\s\S]*?```/g, " ").split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 200));
}

const fmt = (d: Date, opts: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...opts }).format(d);

export const dayMonth = (d: Date) => fmt(d, { day: "2-digit", month: "short" });
export const fullDate = (d: Date) => fmt(d, { day: "numeric", month: "short", year: "numeric" });

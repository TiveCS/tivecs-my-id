import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Blog posts are plain .md files in src/content/blog/. The file name is the
// URL: my-post.md becomes /blog/my-post. Files that start with "_" (like the
// template) are ignored. A post with a missing or wrong header field stops
// the build, so a broken post can't go live.
const blog = defineCollection({
    loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/blog" }),
    schema: z.object({
        title: z.string().min(1),
        description: z.string().min(1),
        date: z.coerce.date(),
        tags: z.array(z.string()).default([]),
        // Drafts show in `pnpm dev` but never on the live site.
        draft: z.boolean().default(false),
    }),
});

// Projects are .md files in src/content/projects/. The header holds the
// facts shown on the project cards; the body below it is the case study.
// A project gets its own page at /projects/<file-name> only once the body
// has text, so a card never links to an empty page. Leave a field out
// rather than writing a placeholder: empty fields are simply not shown.
const projects = defineCollection({
    loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/projects" }),
    schema: z.object({
        name: z.string().min(1),
        // Lower numbers come first in every list.
        order: z.number(),
        // Featured projects also appear on the home page.
        featured: z.boolean().default(false),
        where: z.string().min(1),
        period: z.string().optional(),
        status: z.string().optional(),
        summary: z.string().optional(),
        part: z.string().optional(),
        role: z.string().optional(),
        team: z.string().optional(),
        stack: z.array(z.string()).default([]),
        // Case study: what you did next to what the team did.
        did: z.array(z.string()).default([]),
        teamDid: z.array(z.string()).default([]),
        // Case study: the delivery track, e.g. Built (done), UAT (now), Production (next).
        stages: z
            .array(z.object({ label: z.string(), state: z.enum(["done", "now", "next"]) }))
            .default([]),
        // Optional note at the top of the case study, e.g. what is recreated.
        note: z.string().optional(),
        draft: z.boolean().default(false),
    }),
});

export const collections = { blog, projects };

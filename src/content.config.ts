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

export const collections = { blog };

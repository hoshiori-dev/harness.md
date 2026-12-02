import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// The specification lives outside `site/` and is read where it is:
// the site never keeps a copy of its text.

const spec = defineCollection({
  loader: glob({
    base: "../spec",
    pattern: "spec*.md",
    // `spec.md` -> `en`, `spec.zh.md` -> `zh`
    generateId: ({ entry }) => (entry === "spec.md" ? "en" : entry.replace(/^spec\.|\.md$/g, "")),
  }),
});

const docs = defineCollection({
  loader: glob({ base: "./src/content/docs", pattern: "*/*.md" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number(),
  }),
});

export const collections = { spec, docs };

import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const posts = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./content/posts" }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    date: z.string(),
    category: z.string().default("Uncategorised"),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { posts };

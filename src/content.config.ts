import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

// Define collections
const rules = defineCollection({
  loader: glob({ base: "./src/collections/rules", pattern: "**/*.{md,mdx}" }),
  schema: () =>
    z.object({
      title: z.string(),
      description: z.string(),
      updated: z.coerce.date().optional(), // Transform string to Date object
    }),
});

// Export a single `collections` object to register your collection(s)
export const collections = { rules };

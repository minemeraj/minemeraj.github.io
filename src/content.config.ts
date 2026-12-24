import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

const commonFields = {
  title: z.string(),
  description: z.string(),
  meta_title: z.string().optional(),
  date: z.coerce.date().optional(),
  image: z.string().optional(),
  draft: z.boolean(),
};

const blogSchema = z.object({
  title: z.string(),
  meta_title: z.string().optional(),
  description: z.string().optional(),
  date: z.coerce.date().optional(),
  updated: z.coerce.date().optional(),
  image: z.string().optional(),
  author: z.string().default("Admin"),
  categories: z.array(z.string()).default(() => ["others"]),
  tags: z.array(z.string()).default(() => ["others"]),
  keywords: z.array(z.string()).optional(),
  faqs: z
    .array(
      z.object({
        question: z.string(),
        answer: z.string(),
      }),
    )
    .optional(),
  draft: z.boolean().optional(),
});

const pageSchema = z.object({
  ...commonFields,
});

export const collections = {
  blog: defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/blog" }),
    schema: blogSchema,
  }),
  blogDe: defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/blog-de" }),
    schema: blogSchema,
  }),
  about: defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/about" }),
    schema: pageSchema,
  }),
  aboutDe: defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/about-de" }),
    schema: pageSchema,
  }),
  pages: defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/pages" }),
    schema: pageSchema,
  }),
  pagesDe: defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/pages-de" }),
    schema: pageSchema,
  }),
};

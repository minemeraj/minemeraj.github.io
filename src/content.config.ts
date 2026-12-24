import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

const commonFields = {
  title: z.string(),
  description: z.string(),
  meta_title: z.string().optional(),
  // z.coerce.date() handles both Date objects and ISO string dates from frontmatter (Zod 4)
  date: z.coerce.date().optional(),
  image: z.string().optional(),
  draft: z.boolean(),
};

// Post collection schema
const blogSchema = z.object({
  title: z.string(),
  meta_title: z.string().optional(),
  description: z.string().optional(),
  date: z.coerce.date().optional(),
  updated: z.coerce.date().optional(),
  image: z.string().optional(),
  author: z.string().default("Admin"),
  // Use factory functions for mutable array defaults (Zod 4 best practice)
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

const authorsSchema = z.object({
  ...commonFields,
  social: z
    .array(
      z
        .object({
          name: z.string().optional(),
          icon: z.string().optional(),
          link: z.string().optional(),
        })
        .optional(),
    )
    .optional(),
  draft: z.boolean().optional(),
});

const pageSchema = z.object({
  ...commonFields,
});

const homepageSchema = z.object({
  banner: z.object({
    title: z.string(),
    content: z.string(),
    image: z.string(),
    button: z.object({
      enable: z.boolean(),
      label: z.string(),
      link: z.string(),
    }),
  }),
  features: z.array(
    z.object({
      title: z.string(),
      image: z.string(),
      content: z.string(),
      bulletpoints: z.array(z.string()),
      button: z.object({
        enable: z.boolean(),
        label: z.string(),
        link: z.string(),
      }),
    }),
  ),
});

const ctaSectionSchema = z.object({
  enable: z.boolean(),
  title: z.string(),
  description: z.string(),
  image: z.string(),
  button: z.object({
    enable: z.boolean(),
    label: z.string(),
    link: z.string(),
  }),
});

const testimonialSectionSchema = z.object({
  enable: z.boolean(),
  title: z.string(),
  description: z.string(),
  testimonials: z.array(
    z.object({
      name: z.string(),
      avatar: z.string(),
      designation: z.string(),
      content: z.string(),
    }),
  ),
});

const blogCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/blog" }),
  schema: blogSchema,
});

const authorsCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/authors" }),
  schema: authorsSchema,
});

const pagesCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/pages" }),
  schema: pageSchema,
});

const aboutCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/about" }),
  schema: pageSchema,
});

const contactCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/contact" }),
  schema: pageSchema,
});

const homepageCollection = defineCollection({
  loader: glob({ pattern: "**/-*.{md,mdx}", base: "src/content/homepage" }),
  schema: homepageSchema,
});

const ctaSectionCollection = defineCollection({
  loader: glob({
    pattern: "call-to-action.{md,mdx}",
    base: "src/content/sections",
  }),
  schema: ctaSectionSchema,
});

const testimonialSectionCollection = defineCollection({
  loader: glob({
    pattern: "testimonial.{md,mdx}",
    base: "src/content/sections",
  }),
  schema: testimonialSectionSchema,
});

const blogDeCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/blog-de" }),
  schema: blogSchema,
});

const authorsDeCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/authors-de" }),
  schema: authorsSchema,
});

const pagesDeCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/pages-de" }),
  schema: pageSchema,
});

const aboutDeCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/about-de" }),
  schema: pageSchema,
});

const contactDeCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/contact-de" }),
  schema: pageSchema,
});

const homepageDeCollection = defineCollection({
  loader: glob({ pattern: "**/-*.{md,mdx}", base: "src/content/homepage-de" }),
  schema: homepageSchema,
});

const ctaSectionDeCollection = defineCollection({
  loader: glob({
    pattern: "call-to-action.{md,mdx}",
    base: "src/content/sections-de",
  }),
  schema: ctaSectionSchema,
});

const testimonialSectionDeCollection = defineCollection({
  loader: glob({
    pattern: "testimonial.{md,mdx}",
    base: "src/content/sections-de",
  }),
  schema: testimonialSectionSchema,
});

// Export collections
export const collections = {
  // Pages
  homepage: homepageCollection,
  blog: blogCollection,
  authors: authorsCollection,
  pages: pagesCollection,
  about: aboutCollection,
  contact: contactCollection,

  // sections
  ctaSection: ctaSectionCollection,
  testimonialSection: testimonialSectionCollection,

  // German translations
  homepageDe: homepageDeCollection,
  blogDe: blogDeCollection,
  authorsDe: authorsDeCollection,
  pagesDe: pagesDeCollection,
  aboutDe: aboutDeCollection,
  contactDe: contactDeCollection,
  ctaSectionDe: ctaSectionDeCollection,
  testimonialSectionDe: testimonialSectionDeCollection,
};

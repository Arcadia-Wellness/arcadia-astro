import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// ─── Experiences (formerly "services") ───────────────────────────────────────
// Core wellness offerings: forest bathing, yoga, tea, permaculture, terrariums
const experiences = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/experiences" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      titleZh: z.string().optional(),
      tagline: z.string(),
      taglineZh: z.string().optional(),
      description: z.string(),
      descriptionZh: z.string().optional(),
      image: z.object({
        url: image(),
        alt: z.string(),
      }).optional(),
      duration: z.string().optional(),
      groupSize: z.string().optional(),
      season: z.array(z.enum(["spring", "summer", "autumn", "winter", "all"])).default(["all"]),
      tags: z.array(z.string()).default([]),
    }),
});

// ─── Gallery (formerly "projects") ───────────────────────────────────────────
// Photo stories, seasonal documentation, land restoration journey
const gallery = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/gallery" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      titleZh: z.string().optional(),
      season: z.string().optional(),
      summary: z.string(),
      summaryZh: z.string().optional(),
      image: z.object({
        url: image(),
        alt: z.string(),
      }),
      images: z.array(
        z.object({
          url: image(),
          alt: z.string(),
        })
      ).optional(),
      date: z.coerce.date().optional(),
    }),
});

// ─── Journal (formerly "posts") ──────────────────────────────────────────────
// Seasonal blog — nature observations, updates, wellness insights
const journal = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/journal" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      titleZh: z.string().optional(),
      pubDate: z.coerce.date(),
      description: z.string(),
      descriptionZh: z.string().optional(),
      image: z.object({
        url: image(),
        alt: z.string(),
      }),
      tags: z.array(z.string()),
      lang: z.enum(["en", "zh"]).default("en"),
    }),
});

// ─── Legal ───────────────────────────────────────────────────────────────────
const legal = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/legal" }),
  schema: z.object({
    pubDate: z.coerce.date(),
    title: z.string(),
    description: z.string(),
  }),
});

// ─── Export ──────────────────────────────────────────────────────────────────
export const collections = {
  experiences,
  gallery,
  journal,
  legal,
};

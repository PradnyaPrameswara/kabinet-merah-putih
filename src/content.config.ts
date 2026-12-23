import { defineCollection, reference } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";
import { CATEGORIES } from "@/data/categories";

const localized = z.object({ id: z.string(), en: z.string() });

const photos = defineCollection({
  loader: file("src/content/photos.json"),
  schema: ({ image }) =>
    z.object({
      src: image(),
      alt: localized,
      author: z.string(),
      license: z.string(),
      licenseUrl: z.url().optional(),
      page: z.url(),
      date: z.iso.date().optional(),
    }),
});

const documents = defineCollection({
  loader: glob({ pattern: "*.md", base: "src/content/documents" }),
  schema: z.object({
    title: localized,
    summary: localized,
    category: z.enum(CATEGORIES),
    date: z.coerce.date(),
    number: z.string().optional(),
    featured: z.boolean().default(false),
    homepage: z.boolean().default(true),
    photo: reference("photos").optional(),
    source: z.object({ name: z.string(), url: z.url() }),
  }),
});

const leaders = defineCollection({
  loader: glob({ pattern: "*.md", base: "src/content/leaders" }),
  schema: z.object({
    name: z.string(),
    office: localized,
    order: z.number().int(),
    photo: reference("photos"),
    summary: localized,
    milestones: z.array(z.object({ year: z.string(), text: localized })),
    source: z.object({ name: z.string(), url: z.url() }),
  }),
});

/* English Markdown bodies. Ids mirror the source entry, e.g. `documents/perpres-5-2025`. */
const translations = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "src/content/en" }),
});

const priorities = defineCollection({
  loader: file("src/content/priorities.json"),
  schema: z.object({
    order: z.number().int(),
    photo: reference("photos"),
    crop: z.enum(["top", "center"]),
    morePhotos: z.array(reference("photos")),
    tab: localized,
    heading: localized,
    summary: localized,
    points: z.array(localized),
    related: z.array(reference("documents")),
    metrics: z.array(
      z.object({ value: localized, label: localized, sourceUrl: z.url() }),
    ),
  }),
});

const offices = defineCollection({
  loader: file("src/content/offices.json"),
  schema: z.object({
    group: z.enum(["coordinating", "ministries", "equivalent"]),
    order: z.number().int(),
    office: localized,
    holder: z.string().optional(),
    source: z.url(),
  }),
});

const palace = defineCollection({
  loader: file("src/content/palace.json"),
  schema: z.object({
    order: z.number().int(),
    photo: reference("photos"),
    title: localized,
    paragraphs: z.array(localized),
    source: z.object({ name: z.string(), url: z.url() }),
  }),
});

export const collections = { photos, documents, leaders, translations, priorities, offices, palace };

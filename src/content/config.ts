import { defineCollection, z } from "astro:content";

const heroCollection = defineCollection({
  type: "data",
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    background: z.string(),
    actions: z.array(
      z.object({
        label: z.string(),
        href: z.string(),
      }),
    ),
  }),
});

const portfolioCollection = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    cover: z.string(),
    date: z.coerce.date(),
    featured: z.boolean().optional().default(false),
  }),
});

const workCollection = defineCollection({
  type: "data",
  schema: z.object({
    images: z.array(
      z.object({
        url: z.string(),
        alt: z.string(),
      }),
    ),
  }),
});

const settingsCollection = defineCollection({
  type: "data",
  schema: z.object({
    whatsappUrl: z.string(),
    socialLinks: z.array(
      z.object({
        name: z.string(),
        url: z.string(),
        icon: z.string(),
      }),
    ),
  }),
});

export const collections = {
  hero: heroCollection,
  portfolio: portfolioCollection,
  work: workCollection,
  settings: settingsCollection,
};

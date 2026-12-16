import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    /** Shorter <title> for search results (≤ 62 chars). */
    seoTitle: z.string().max(62).optional(),
    description: z.string(),
    /** Cover in public/images/blog (WebP, 1200×630, with a -480 version). */
    image: z.string(),
    imageAlt: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.string(),
    /** Short title for cards and the breadcrumb (keeps the keyword out of repeated lists). */
    cardTitle: z.string(),
    /** One-line summary for cards. */
    summary: z.string(),
    /** Page on the site this article supports (internal link card). */
    related: z.object({ href: z.string(), label: z.string() }).optional(),
  }),
});

export const collections = { blog };

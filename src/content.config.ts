import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({
    base: './src/content/blog',
    pattern: '**/index.mdx',
    // rope/index.mdx becomes /blog/rope/; nested article folders also work.
    generateId: ({ entry }) => entry.replace(/\/index\.mdx$/, ''),
  }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    date: z.iso.date(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { blog };

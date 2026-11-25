import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const insights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    market: z.string(),
    category: z.string(),
    sources: z.array(z.object({ title: z.string(), url: z.string() })).optional()
  })
});

export const collections = { insights };

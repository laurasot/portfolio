import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    // Dónde se publicó primero (p. ej. Medium).
    original: z.string().url().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };

import {defineCollection, z} from 'astro:content';
import {glob} from 'astro/loaders';

const essays = defineCollection({
  loader: glob({pattern: '**/*.md', base: './src/content/essays'}),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    date: z.coerce.date(),
    topic: z.enum(['Systems', 'Craft', 'Notes']),
    readMinutes: z.number().int().positive(),
    draft: z.boolean().default(false),
  }),
});

export const collections = {essays};

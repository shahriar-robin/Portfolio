import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Card tones (INST.md §3). Order in the grid alternates brand and neutral
 * tones so terracotta and eucalyptus never sit side by side.
 */
export const projectTones = ['terracotta', 'ink', 'sand', 'eucalyptus'] as const;
export type ProjectTone = (typeof projectTones)[number];

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    order: z.number().int(),
    letter: z.string().max(2),
    year: z.number().int(),
    title: z.string(),
    subtitle: z.string(),
    tagline: z.string(),
    tags: z.array(z.string()).min(1),
    tone: z.enum(projectTones),
    /** True while the card copy or case study is still a placeholder. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };

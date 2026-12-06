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
  schema: ({ image }) =>
    z.object({
      // ---- Card (home page) ----
      order: z.number().int(),
      letter: z.string().max(2),
      year: z.number().int(),
      title: z.string(),
      subtitle: z.string(),
      tagline: z.string(),
      tags: z.array(z.string()).min(1),
      tone: z.enum(projectTones),

      // ---- Case study (/work/[slug]) ----
      /** One-line role, e.g. "Design, iOS development, App Store launch". */
      role: z.string(),
      /** The problem: what the client or users needed. */
      problem: z.string(),
      /** What I built, as short bullet points. */
      built: z.array(z.string()).min(1),
      /** The outcome, in a sentence or two. */
      result: z.string(),
      /** Headline numbers for the result. Leave empty until real numbers exist. */
      metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
      /** Screenshots shown in iPhone frames (put files in src/assets/projects/). */
      media: z
        .array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() }))
        .default([]),
      /** External links (App Store page, live site, playable game). */
      links: z.array(z.object({ label: z.string(), href: z.string().url() })).default([]),

      /** True while any of the copy above is still a placeholder. */
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects };

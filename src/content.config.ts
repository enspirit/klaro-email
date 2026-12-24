import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { clientKeys } from './data/clients';
import { habitKeys } from './data/habits';

/* The first folder of a text is its language: src/content/<collection>/<language>/. */
const markdown = (folder: string) => glob({ base: `./src/content/${folder}`, pattern: '**/*.md' });
const status = z.enum(['draft', 'published']);

/** The habits, their how-tos, and what else the blog says. What an article is depends on its frontmatter:
 *  a habit and a client make a how-to; a habit alone, the article of the habit; neither, a post. */
const articles = defineCollection({
  loader: markdown('articles'),
  schema: z
    .object({
      title: z.string(),
      /** What a search engine shows under the title. */
      description: z.string().max(170),
      status,
      habit: z.enum(habitKeys).optional(),
      client: z.enum(clientKeys).optional(),
      publishedOn: z.coerce.date().optional(),
      updatedOn: z.coerce.date().optional(),
      /** When somebody last followed the steps in the mail client itself. */
      testedOn: z.coerce.date().optional(),
      /** The pages of the mail client the steps come from. */
      sources: z.array(z.object({ title: z.string(), url: z.url() })).default([]),
      related: z.array(reference('articles')).default([]),
    })
    .refine((a) => !a.client || a.habit, 'A how-to says its habit as well as its client.')
    .refine((a) => a.status === 'draft' || a.publishedOn, 'A published article says since when: publishedOn.')
    .refine((a) => a.status === 'draft' || !a.client || a.testedOn, 'A how-to is published once its steps were tried: testedOn.'),
});

const legal = defineCollection({
  loader: markdown('legal'),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),
    status,
    updatedOn: z.coerce.date().optional(),
    /** The text it was adapted from. */
    source: z.string().optional(),
  }),
});

export const collections = { articles, legal };

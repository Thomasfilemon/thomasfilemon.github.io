import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects', generateId: ({entry}) => entry.replace(/\.md$/, '') }),
  schema: z.object({
    title: z.string().min(1),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    language: z.enum(['en', 'id']),
    description: z.string().min(1),
    status: z.enum(['production', 'in-development', 'experimental', 'freelance']),
    featured: z.boolean().default(false),
    published: z.boolean().default(false),
    technologies: z.array(z.string().min(1)),
    repository: z.url({protocol: /^https?$/}).optional(),
    demo: z.url({protocol: /^https?$/}).optional(),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    coverWidth: z.number().int().positive().optional(),
    coverHeight: z.number().int().positive().optional(),
    coverCaption: z.string().optional(),
    architecture: z.array(z.string().min(1)).min(2).max(5).optional(),
    publicationDate: z.coerce.date().optional(),
  }).refine(p => !p.cover || Boolean(p.coverAlt?.trim() && p.coverWidth && p.coverHeight), { message: 'Cover image requires alternative text and dimensions', path: ['coverAlt'] }),
});
export const collections = { projects };

import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string().min(1),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    language: z.enum(['en', 'id']),
    description: z.string().min(1),
    status: z.enum(['production', 'in-development', 'experimental']),
    featured: z.boolean().default(false),
    published: z.boolean().default(false),
    technologies: z.array(z.string().min(1)),
    repository: z.url({protocol: /^https?$/}).optional(),
    demo: z.url({protocol: /^https?$/}).optional(),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    publicationDate: z.coerce.date().optional(),
  }).refine(p => !p.cover || Boolean(p.coverAlt?.trim()), { message: 'Cover image requires alternative text', path: ['coverAlt'] }),
});
export const collections = { projects };

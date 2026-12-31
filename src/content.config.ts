import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const fields = {
  title: z.string(),
  dates: z.string(),
  context: z.string(),
  summary: z.string(),
  order: z.number().int(),
}
const githubUrl = z.url({ protocol: /^https$/, hostname: /^github\.com$/ })
const score = z.object({
  accuracy: z.number().min(0).max(100),
  mae: z.number().nonnegative(),
})
const experiment = score.extend({
  label: z.string().min(1),
  description: z.string().min(1),
})
const words = z.number().int().positive()
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    ...fields,
    urlSlug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    tagline: z.string().trim().min(1).optional(),
    field: z.string(),
    yelpful: z.object({
      bert: score,
      distilbert: score,
      shared: experiment.extend({ split: words }),
      separate: experiment.extend({ splits: z.tuple([words, words]) }),
      feature: experiment,
    }).optional(),
    featured: z.boolean().default(false),
    collaborators: z.array(z.object({
      name: z.string().trim().min(1),
      url: z.url({ protocol: /^https$/ }).optional(),
    })).default([]),
    report: z.url({ protocol: /^https$/ }).optional(),
    devpost: z.url({ protocol: /^https$/, hostname: /^devpost\.com$/ }).optional(),
    screenshots: z.array(z.object({
      src: z.string().regex(/^\/[a-z0-9-]+\.(jpg|png|webp)$/),
      width: z.number().int().positive(),
      height: z.number().int().positive(),
      alt: z.string().min(1),
      caption: z.string().min(1),
      video: z.object({
        label: z.string().trim().min(1),
        url: z.url({ protocol: /^https$/ }),
      }).optional(),
    })).min(1).optional(),
    replay: z.object({
      src: z.string().regex(/^\/[a-z0-9-]+\.webp$/),
      earlier: z.string(),
      later: z.string(),
      caption: z.string(),
    }).optional(),
    repo: z.union([
      githubUrl,
      z.array(z.object({ label: z.string().trim().min(1), url: githubUrl })).min(1)
    ]).optional(),
    demo: z.url({ protocol: /^https$/ }).optional(),
    demoLabel: z.string().trim().min(1).default('Watch the team demo on YouTube')
  })
})
const experience = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/experience' }),
  schema: z.object(fields)
})
export const collections = { projects, experience }

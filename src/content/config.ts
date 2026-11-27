import { defineCollection, z } from 'astro:content';

const casesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    seoTitle: z.string(),
    metaDescription: z.string(),
    category: z.string(),
    categoryLabel: z.string(),
    date: z.string(),
    clientContext: z.string(),
    impactMetrics: z.array(z.object({
      label: z.string(),
      value: z.string(),
    })),
    techStack: z.array(z.string()),
    keywords: z.array(z.string()),
    heroDiagram: z.string().optional(),
    videoUrl: z.string().optional(),
    liveDemoUrl: z.string().optional(),
    featured: z.boolean().default(false),
    faq: z.array(z.object({
      question: z.string(),
      answer: z.string(),
    })).default([]),
  }),
});

const insightsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    metaDescription: z.string().optional(),
    excerpt: z.string(),
    category: z.string(),
    publishedAt: z.string(),
    readTime: z.string(),
    author: z.string().default('Yevhen Danyleichenko'),
    sourceUrl: z.string().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = {
  cases: casesCollection,
  insights: insightsCollection,
};

import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const studies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/studies' }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string(),
    authors: z.string(),
    institution: z.string(),
    year: z.number(),
    url: z.url(),
    design: z.string(), // e.g. "RCT", "Survey", "EEG lab study"
    sample: z.string(),
    peerReviewed: z.boolean(),
    strength: z.enum(['strong', 'moderate', 'preliminary', 'contested']),
    domain: z.array(z.enum(['writing', 'coding', 'decisions', 'learning', 'medicine', 'work'])),
    finding: z.string(), // one sentence, plain language
    conflicts: z.string().optional(),
    reviewed: z.boolean().default(false), // true once a human has checked against the source
    // margin notes: limits, published challenges, author responses, later updates
    notes: z.array(z.object({
      kind: z.enum(['limitation', 'challenge', 'response', 'update']),
      text: z.string(),
      source: z.object({ label: z.string(), url: z.url() }).optional(),
    })).default([]),
  }),
});

const practices = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/practices' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(), // the habit in one line
    order: z.number(),
    contexts: z.array(z.enum(['writing', 'coding', 'decisions', 'learning', 'work'])),
    evidence: z.array(reference('studies')).default([]),
  }),
});

export const collections = { studies, practices };

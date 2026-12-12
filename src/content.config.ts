import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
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
    // argument: a reasoned case or new concept with no experiment, survey or data of its own; not evidence
    strength: z.enum(['strong', 'moderate', 'preliminary', 'contested', 'argument']),
    domain: z.array(z.enum(['writing', 'coding', 'decisions', 'learning', 'medicine', 'work', 'creativity', 'memory', 'education'])),
    finding: z.string(), // one sentence, plain language
    // grouping on the evidence page
    theme: z.enum(['offloading', 'judgement', 'learning', 'work', 'creativity', 'metacognition', 'what-helps']),
    stance: z.enum(['harm', 'mixed', 'benefit', 'null']), // direction of the main finding for human thinking
    conflicts: z.string().optional(),
    reviewed: z.boolean().default(false), // true once a human has checked against the source
    // YYYY-MM of an AI verification pass: every field checked against the source by an agent that did not write the entry,
    // judgement calls (strength, stance, meaning of the finding) decided by a person
    aiChecked: z.string().regex(/^\d{4}-\d{2}$/).optional(),
    // when the data was collected and on which AI, so readers can judge how current it is
    fieldwork: z.string().regex(/^\d{4}-\d{2}$/).optional(), // YYYY-MM, start of data collection
    // when fieldwork is not stated: the month of first public release, so the data is at least this old
    fieldworkBy: z.string().regex(/^\d{4}-\d{2}$/).optional(),
    models: z.array(z.string()).default([]), // e.g. ["GPT-4", "GitHub Copilot"]; empty if no AI or not stated
    // what the finding is about: how people behave (ages slowly) or what the AI could do (ages fast)
    ages: z.enum(['person', 'model']).optional(),
    // how the claim changed across versions (preprint versions, then the published paper), newest first
    versions: z.array(z.object({
      label: z.string(), // e.g. "v4", "Journal", "Working paper"
      date: z.string().regex(/^\d{4}-\d{2}$/), // YYYY-MM
      sample: z.string().optional(),
      claim: z.string(), // what this version said, one or two sentences
      url: z.url(),
    })).default([]),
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

const tasks = defineCollection({
  loader: file('src/content/tasks.yaml'),
  schema: z.object({
    name: z.string(),
    zone: z.enum(['hand-over', 'hand-over-and-check', 'think-first', 'keep-it']),
    kind: z.enum(['remember', 'find', 'understand', 'produce', 'analyse', 'decide', 'create', 'relate']),
    offload: z.string(), // what handing it over looks like
    aiGood: z.string(),
    aiWeak: z.string(),
    check: z.string(),
    keep: z.string().optional(),
    evidence: z.array(reference('studies')).default([]),
  }),
});

const timeline = defineCollection({
  loader: file('src/content/timeline.yaml'),
  schema: z.object({
    date: z.string().regex(/^\d{4}-\d{2}$/), // YYYY-MM
    // capability: what AI could do; use: what people used it for;
    // effect: an observed effect on thinking, trust or wellbeing; fail: a public failure from trusting AI output
    kind: z.enum(['capability', 'use', 'effect', 'fail']),
    text: z.string(),
    source: z.object({ label: z.string(), url: z.url() }),
  }),
});

const before = defineCollection({
  loader: file('src/content/before.yaml'),
  schema: z.object({
    order: z.number(),
    when: z.string(),
    text: z.string(),
    source: z.object({ label: z.string(), url: z.url() }),
  }),
});

export const collections = { studies, practices, tasks, timeline, before };

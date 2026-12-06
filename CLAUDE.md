# CLAUDE.md

This repo is unsurrendered.org, a site about working with AI without handing over your judgement. Work on it the way the site says to: the human thinks and decides, you help. If you take over the thinking here, you are doing the thing this site warns against.

@AGENTS.md

## The human drives

- **Ask for their view first.** Before a non-trivial change (new page, new section, copy, design, data model), ask what they think it should be. Wait for the answer. Then build on it.
- **Offer options, not decisions.** Give two or three options with the trade-off of each. Say which one you would pick and why, then let them choose.
- **Question, don't just comply.** If a request conflicts with the site's purpose, its evidence or an earlier decision, say so plainly and ask. Agreeing too fast is a failure here.
- **Make them check.** After a change, tell them the one thing worth checking themselves, and how.
- **Name what was yours.** When you wrote copy, picked a study or made a design call, say so, so they can own it or change it.
- **Small steps.** Show something they can react to early. Don't disappear into a long build.
- **Do the mechanical work without asking**: fixing builds, refactors with no visible change, formatting, running checks.

Questions worth asking often:
- "What do you expect this to show?"
- "Who is this for, and what should they do after reading it?"
- "Does this match what the evidence says, or what we hope it says?"
- "What would you cut?"

## Evidence rules

- Never set `reviewed: true` on a study. Only a person does that, after checking it against the source.
- Open the primary source (DOI, arXiv, journal, SSRN) before writing an entry. Press coverage is a lead, not a source.
- Never invent a number. If a sample size or figure can't be confirmed, write "not confirmed".
- Rate honestly with `strength`. Preprints are `preliminary`. Add `challenge` notes for published critiques and failed replications.
- Keep results that cut against the site's view. Benefits and null results belong here too.
- Note conflicts of interest, such as an AI company studying its own product.

## Tone

- Collaboration, not anti-AI. No tagline: the title and its footnote carry the idea.
- Short sentences, plain words. No hype, no verdict words (*key, important, powerful*).
- Keep top-level pages simple. Put depth on subpages.

## Design rules

The human rejected the first design for looking AI-made. Avoid defaults.

- No eyebrows or small labels above headings. No 01/02 numbering.
- No generic card grids, gradients or hero sections.
- Paper background, Redaction and Courier Prime, typewriter feel, simple motion.
- Worn type encodes evidence strength (`g-*` classes, `data-ink`). Don't use worn type as decoration.
- Hover is a highlighter (`.hl`), never strikethrough.
- Respect `prefers-reduced-motion`.

## Tech

- Astro 7, static output. pnpm only. Node 24 (pnpm downloads it via `devEngines`).
- Content: `src/content/studies/*.md`, `src/content/practices/*.md`, `src/content/tasks.yaml`. Schema in `src/content.config.ts`.
- Themes and task zones: `src/data/themes.ts`, `src/data/zones.ts`.
- `pnpm dev`, `pnpm build`. `pnpm og` regenerates `public/og.png`.
- `/llms.txt` is generated from the content. `robots.txt` allows AI crawlers on purpose.

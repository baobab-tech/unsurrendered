# Contributing

Thanks for helping. The most useful contributions are corrections to existing studies, new studies, and published critiques of studies already here.

## Before you start

- **A wrong figure or claim?** Open an issue or a pull request that changes the study file. Link the source page that shows the right value.
- **A new study?** Check it is not already in [`src/content/studies/`](src/content/studies). Then add a file (template below).
- **A critique, failed replication or author response?** Add it as a note on the study it concerns.
- **Site design or copy?** Open an issue first, so we can talk about it before you build.

## Rules for evidence

The full method, including how studies are found and checked and what is still open, is in [`docs/research/README.md`](docs/research/README.md).

- Use the primary source: the paper, preprint, DOI or working paper. Press coverage is a lead, not a source.
- Never estimate a number. If the source does not give it, write `not confirmed`.
- Rate it honestly (see the table in the [README](README.md#how-the-evidence-works)). Preprints are `preliminary`.
- Results that show benefits, no effect, or that cut against this site's view are welcome.
- Note conflicts of interest, such as an AI company studying its own product.
- Paraphrase. Do not paste text from papers.
- Leave `reviewed: false`. A maintainer sets it to `true` after checking the entry against the source.
- Do not commit PDFs. Many papers cannot be redistributed. Link to them instead.

## Study template

Save as `src/content/studies/<first-author>-<topic>-<year>.md`.

```markdown
---
title: "Full paper title"
shortTitle: "2–5 word title"
authors: "Surname et al."
institution: "Main institution(s)"
year: 2026
url: "https://doi.org/..."
design: "e.g. Preregistered experiment, 2 conditions"
sample: "e.g. 1,604 adults (Prolific, US)"
peerReviewed: false
strength: preliminary     # strong | moderate | preliminary | contested | argument (no data of its own)
theme: judgement          # offloading | judgement | metacognition | learning | creativity | work | what-helps
stance: harm              # harm | mixed | benefit | "null"
domain: [decisions]       # writing, coding, decisions, learning, medicine, work, creativity, memory, education
finding: "One plain sentence, under 30 words."
conflicts: "Only if relevant"   # delete this line if none
reviewed: false
notes:
  - kind: limitation      # limitation | challenge | response | update
    text: "One or two plain sentences."
    source: { label: "Short label", url: "https://..." }   # optional
---

## What they did

Two or three plain sentences.

## What they found

Two or three plain sentences. Exact figures only if the source gives them.
```

## Writing style

Short sentences, plain words. Lead with the fact. No hype, and no words like *key*, *important* or *powerful*.

## Check your change

```bash
pnpm install
pnpm build
```

The build checks every study against the schema in `src/content.config.ts` and fails on a missing or wrong field.

## Using AI to contribute

Fine, and in keeping with the site. Read [`CLAUDE.md`](CLAUDE.md) first and point your assistant at it. You are responsible for checking every figure against the source before you open a pull request.

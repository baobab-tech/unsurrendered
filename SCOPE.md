# Unsurrendered — scope draft v0.1

Working document. Open questions are marked **Q:**.

## Premise

People now hand many small decisions and much drafting to AI. Research on "cognitive surrender" (Wharton), "cognitive offloading" and skill loss (Anthropic, Microsoft/CMU, MIT Media Lab) shows real effects, some measured after 10 minutes of use. The evidence is mixed in places. The site states both.

Tagline candidates:
- Keep your mind in the loop.
- Use AI without handing over your judgement.
- Slow Intelligence, a counter to Super Intelligence.

## Audiences

1. **Individuals** who use AI daily and feel their own thinking thinning out.
2. **Educators, managers, NGO and public-sector leads** who set AI rules for others.
3. **Researchers and journalists** who want an honest map of the evidence.

**Q:** Which audience is first? The draft assumes 1, with 3 served by the knowledge base.

## Three pillars

| Pillar | What it holds | Tone |
|---|---|---|
| **Acknowledge** | Short essay/manifesto: what is happening, why it is not only a personal failing, what "Slow Intelligence" means | Plain, calm, not alarmist |
| **Practice** | Simple habits, one per card: draft first, commit to an answer before asking, ask "why" before "what", hints not answers | Practical, 30-second reads |
| **Evidence** | Knowledge base: one entry per study, with plain summary, method, sample size, peer-review status, strength rating, conflicts of interest, and the tips it supports | Precise, sourced |

Tips link to the studies that support them. Studies link to the tips they support.

## Site map (v1)

- `/` — hero line, the three pillars, latest studies
- `/manifesto` — Slow Intelligence
- `/practices` — habit cards, filterable by context (writing, coding, decisions, learning)
- `/practices/[slug]`
- `/evidence` — study table, filterable by strength, domain, year
- `/evidence/[slug]`
- `/about` — who runs it, method for rating evidence, no-affiliate statement

## Later (v2+), from the earlier brainstorm

- **Friction kits**: system prompts, Claude skills, MCP configs that make the model ask you first
- **Offload ledger**: log decisions handed to AI in a week, mark the ones to take back
- **Surrender test**: quiz where the AI is sometimes wrong, to check your calibration
- **Sector guidance**: policy templates for NGOs and public bodies
- **Living tracker**: an agent that finds new studies and drafts entries for human review

## Evidence rating (draft)

| Rating | Meaning |
|---|---|
| Strong | Peer-reviewed RCT or replicated result, adequate sample |
| Moderate | Peer-reviewed, single study or observational with controls |
| Preliminary | Preprint, small sample, or not yet replicated |
| Contested | Later work failed to replicate or contradicts it |

## Tech (proposed)

- **Astro** static site. Studies and practices are Markdown files with typed frontmatter, so the knowledge base lives in git and accepts pull requests.
- Hosting: Vercel or Cloudflare Pages. **Q:** preference?
- No tracking beyond privacy-friendly page counts. No AI chatbot on the site in v1.

## Open questions

- **Q:** Personal project, or under an organisation (e.g. Baobab Tech)?
- **Q:** Accept public contributions to the evidence base from day 1?
- **Q:** Newsletter ("Slow Intelligence") in v1?
- **Q:** Visual tone: quiet editorial (serif, paper, lots of white) or bolder activist?

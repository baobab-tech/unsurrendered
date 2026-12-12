[![unsurrendered intelligence](public/og.png)](https://unsurrendered.org)

# unsurrendered.org

A site about using AI without handing over your judgement. Not anti-AI: about working with it well.

It has four parts:

- **[Practices](https://unsurrendered.org/practices)**: six habits, each tied to the studies behind it.
- **[Task map](https://unsurrendered.org/map)**: which tasks to hand to AI, which to check, which to keep.
- **[Evidence](https://unsurrendered.org/evidence)**: 60+ studies on how AI use changes thinking, grouped by theme, with limits and critiques in the margin.
- **[Timeline](https://unsurrendered.org/timeline)**: from Plato's worry about writing to AI agents, with capabilities, uses, research and public failures.

## How the evidence works

Each study is one Markdown file in [`src/content/studies/`](src/content/studies). Its frontmatter holds the source, design, sample, a one-sentence finding and margin notes (limitations, challenges, author responses, updates).

Ratings:

| Rating | Meaning |
|---|---|
| strong | peer-reviewed randomised trial, or replicated, with an adequate sample |
| moderate | peer-reviewed single study, or controlled observational work |
| preliminary | preprint or working paper, small sample, or self-report |
| contested | later work failed to replicate it or points the other way |
| argument | a reasoned case or new concept with no experiment or data of its own; not evidence |

On the site, type wears down as evidence gets weaker. Results that cut against the site's view stay in.

Every entry starts as a **draft** (`reviewed: false`). It loses the draft stamp only when a person has checked it against the source.

## Made with AI

A person and Claude (Anthropic) built this together. The person sets direction and makes the final call; the AI searches, drafts, codes and proposes. [`CLAUDE.md`](CLAUDE.md) holds the rules any AI working on this repo follows, starting with: the human drives.

## Run it

```bash
pnpm install
pnpm dev
```

pnpm downloads Node 24 itself (`devEngines` in `package.json`). Other commands:

- `pnpm build`: static build to `dist/`
- `pnpm og`: regenerate the share image `public/og.png`

Pushes to `main` deploy to unsurrendered.org on Vercel.

## Where things are

| Path | What |
|---|---|
| `src/content/studies/*.md` | the evidence base |
| `src/content/practices/*.md` | the six habits |
| `src/content/tasks.yaml` | task map entries |
| `src/content/timeline.yaml`, `before.yaml` | timeline entries |
| `src/content.config.ts` | schemas for all of the above |
| `src/data/` | theme and task-zone labels |
| `src/pages/llms.txt.ts` | `/llms.txt`, generated from the content |
| `docs/research/` | the research method ([README](docs/research/README.md)), open items and background notes |

## Related research

- [research-ai-harms](https://github.com/baobab-tech/research-ai-harms): documented harms from LLMs and chatbots to their users.
- [research-ai-energy](https://github.com/baobab-tech/research-ai-energy): energy, emissions, water and grid impacts of AI and data centres.

## Licence

- Code: [MIT](LICENSE).
- Written content (studies, practices, task map, timeline, notes in `src/content/` and `docs/`): [CC BY 4.0](LICENSE-CONTENT). Reuse it with credit to unsurrendered.org.
- Linked papers stay under their publishers' terms.

## Contribute

Corrections and new studies are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

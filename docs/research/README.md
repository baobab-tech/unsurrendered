# How the research is done

This is the working method behind the evidence base, the timeline and the task map. Use it to add studies, check existing ones, or pick up the open questions at the end.

State on 12 December 2026: 68 studies (none marked `reviewed: true`; all but 3 marked `aiChecked`), 32 timeline entries plus 8 before 2020, 21 task map entries, 7 practices.

## Principles

- **The human drives.** A person sets the questions and makes the final call. AI searches, drafts and checks. See [`CLAUDE.md`](../../CLAUDE.md).
- **Primary sources only.** Press coverage is a lead. The entry cites the paper, preprint, working paper, court record or official statement.
- **No number from memory.** If the source does not give it, the field says `not confirmed`.
- **Keep what cuts against us.** Benefits, null results, failed replications and critiques stay in. The site is about working with AI well, not against it.
- **Recent first, with context.** Most entries are 2025–2026, including preprints. Older work stays only where newer work builds on it.

## Finding studies

### Themes

Searches run per theme. Each study belongs to one (`theme` in the frontmatter):

| Theme | Covers | Studies now |
|---|---|---|
| `offloading` | memory, offloading, search and AI summaries, ambient AI | 9 |
| `judgement` | trust, automation bias, sycophancy, following wrong advice | 8 |
| `metacognition` | knowing what you know, calibration, overconfidence | 5 |
| `learning` | students and novices, tutors with and without guardrails | 12 |
| `creativity` | idea quality vs diversity, homogenisation | 7 |
| `work` | productivity vs skill, deskilling, agents at work | 15 |
| `what-helps` | interventions: forcing functions, plan review, hints | 6 |

### Search approach

1. Start from a question, not a conclusion: "what happens to X when people use AI for Y?"
2. Search journals, arXiv, SSRN, PsyArXiv, OSF, NBER, medRxiv, ACM DL (CHI, CSCW, IUI) and EdArXiv. Prefer 2025–2026.
3. Follow citations both ways: what a study cites, and who later cites or critiques it.
4. For each candidate, look for a critique, comment, failed replication or author response. Add any you find as notes.
5. Check the study is not already in `src/content/studies/` (search by first author and title). Parallel searches produced duplicates before.

### Running research with AI agents

Research was run with several AI agents in parallel, one theme each, then a separate verification pass. That split works: the agent that finds a study should not be the only one that checks it.

Brief for a search agent (adapt the themes):

> Find 6–10 studies on [theme], prioritising 2025–2026 (preprints welcome, marked preliminary). Verify each by opening the primary source. Never invent numbers: write "not confirmed". Write one file per study in `src/content/studies/` using the template in CONTRIBUTING.md. Don't edit existing files. Report: slug, strength, stance, and what could not be verified.

Brief for a verification agent:

> Cross-check these entries against their primary sources: [slugs]. Check every field (title, authors, year, design, sample, finding, body, notes). Fix what is wrong, replace "not confirmed" where the source confirms it, add an `update` note if a preprint has since been published. Change strength only if clearly wrong, and say why. Keep `reviewed: false`. Report per study: ok, or old → new.

Agents report what they could not open. Treat those gaps as open items (list below), not as confirmed.

## Checking a study

Order of trust, highest first:

1. Full text (journal, PMC, arXiv HTML or PDF, SSRN, author pages)
2. The journal abstract plus a preprint of the same study (say which version was read in a note)
3. Crossref or repository records, for citation details only
4. Press releases and news, only for leads and clearly attributed quotes

Paywalled papers can be checked from a full-text copy a contributor has legitimate access to. **Never commit PDFs.** The `papers/` folder is gitignored for that reason.

Things that went wrong before and are worth checking every time:

- Headline figures that apply only to a subset (e.g. "followed wrong answers 80% of the time" was only for trials where people chose to consult the AI).
- Preprint versions changing numbers (one coding study went from 17% to about 15 points between versions).
- Effects attributed to the wrong group (a writing study's "helped one group more" was per suggestion, not overall).
- Samples counted before exclusions or dropout.
- A "published comment" that is in fact an unreviewed arXiv post.

## Rating

| Rating | Rule |
|---|---|
| `strong` | peer-reviewed randomised trial, or replicated, with an adequate sample |
| `moderate` | peer-reviewed single study, or controlled observational work |
| `preliminary` | preprint or working paper, small sample (under about 50 people, even if peer-reviewed; decided 8 December 2026), self-report only, or unreplicated |
| `contested` | later work failed to replicate it or points the other way |

`fieldwork` (YYYY-MM, when data collection started), `models` (the AI tools tested) and `ages` say how current a finding is. `ages: model` means the finding depends on what the AI could do (productivity, output quality, accuracy, one model's behaviour); `ages: person` means it is about a human tendency likely to hold with better AI (automation bias, offloading, overconfidence). When the source does not state when data was collected, leave `fieldwork` out and, if known, set `fieldworkBy` to the month the study was first made public (the data is at least that old). Model findings are marked "may be dated" 12 months after fieldwork, which tells readers to look for newer work. The rule lives in `src/data/dated.ts`. Check the newly dated list at each monthly update.

`stance` is the direction of the main finding for human thinking: `harm`, `mixed`, `benefit` or `"null"`.

Margin notes (`notes`) have four kinds: `limitation`, `challenge` (published critique or failed replication), `response` (from the authors), `update` (later version or publication).

Only a person sets `reviewed: true`, after checking the entry against the source. `aiChecked` (YYYY-MM) marks an AI verification pass: an agent that did not write the entry checked every field against the full source, and a person decided every change to strength, stance or meaning. Entries whose full source no agent could open stay unmarked.

## The timeline

Entries live in `src/content/timeline.yaml` (2020 onwards) and `src/content/before.yaml` (earlier). Research findings appear on the timeline automatically from the studies.

Kinds:

- `capability`: what AI could do, from the developer's own announcement or paper, with that caveat in the text where it matters.
- `use`: what people used it for, from surveys or usage reports. Say how the data was gathered when it is unusual (e.g. a ranking built from forum posts).
- `effect`: an observed effect on thinking, trust or wellbeing that is not a study already in the evidence base.
- `fail`: a public failure from trusting AI output unchecked. State the basis for the AI link if it is not official.

Handle self-harm and suicide soberly: prefer regulator and policy actions over individual tragedies, and no method details.

Pre-2020 background and its sources: [`pre-2020-offloading.md`](pre-2020-offloading.md).

## Task map and practices

- The task map (`src/content/tasks.yaml`) sorts tasks by two questions: how easy is the AI's output to check, and is it a skill you want to keep. Each task links to supporting studies with `evidence: [slug, ...]`.
- Practices (`src/content/practices/`) must each rest on named studies. When the evidence shifts, revise the practice. In late 2026 the set was rewritten to cover agents, sycophancy and ambient AI, and to use examples beyond coding. In December 2026 it was revised after the verification pass, and a practice on novices versus experts was added.

## Open items

Verification pass of 8 December 2026: 52 decisions for a person, with the source evidence for each, in [`verification-2026-12-08.md`](verification-2026-12-08.md).

Partly checked: details came from abstracts, preprints or secondary sources because the full text was blocked or paywalled.

- `cheng-sycophantic-ai-prosocial-2026`: Science full text; sample and 49% figure from the abstract.
- `meincke-idea-diversity-2025`: checked against the preprint; per-study sample sizes not given.
- `zhou-creative-scar-2026`: checked against the 2024 preprint, not the 2026 journal version.
- `schwarcz-ai-lawyering-rct-2025`: journal sample not checked (working paper used).
- `qazi-physician-llm-automation-bias-2025`: full text blocked.
- `sparrow-google-effects-memory-2011`: per-experiment samples are in the supplement.
- `oneill-ai-education-meta-analyses-audit-2026`: abstract and record read; selection method not confirmed.

Not yet AI-checked:

- `marcoccia-ai-advice-dont-know-2026`: added 12 December 2026 from the full arXiv v1 PDF; needs a verification pass by a different agent.

Decisions not yet made:

- Whether argument papers with no new data belong anywhere on the site. Two seen in December 2026, not added as studies: Quattrociocchi, Capraro & Perc 2025, "Epistemological Fault Lines Between Human and Artificial Intelligence" ([arXiv:2512.19466](https://arxiv.org/abs/2512.19466), names *epistemia*; linked from the Marcoccia entry), and Capraro 2026, "LLMorphism: When humans come to see themselves as language models" ([arXiv:2605.05419](https://arxiv.org/abs/2605.05419); the author says there is no evidence yet on how common it is or what it does).

- Whether to add a **wellbeing / emotional support** theme. Candidates found but not added: Fang et al. 2025 (MIT Media Lab and OpenAI, 4-week trial on chatbot use and loneliness, [arXiv:2503.17473](https://arxiv.org/abs/2503.17473)), Heinz et al. 2025 (Therabot trial, NEJM AI, [doi:10.1056/AIoa2400802](https://doi.org/10.1056/AIoa2400802)).
- Whether to merge or split themes as they grow (`work` is the largest).

Gaps in the evidence (worth searching next):

- Agents: no randomised trial yet on skill or comprehension effects of delegating whole tasks.
- Ambient AI (summaries, autocomplete): effects on depth of knowledge, beyond click-through.
- Long-term effects: almost all studies measure days or weeks.
- Non-English and Global South settings: few studies outside the US and Europe.
- Older adults and children.
- Interventions tested in real workplaces, not only labs.

## Ideas not yet built

From the original scope: friction kits (prompts and settings that make a model ask you first), an offload ledger (log what you handed over), a calibration quiz where the AI is sometimes wrong, and sector guidance for organisations on which skills to keep human.

## Related evidence bases

- [research-ai-harms](https://github.com/baobab-tech/research-ai-harms): documented harms from chatbots to their users.
- [research-ai-energy](https://github.com/baobab-tech/research-ai-energy): energy, emissions, water and grid impacts of AI.

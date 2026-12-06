---
title: "How AI Impacts Skill Formation"
shortTitle: "AI assistance and coding mastery"
authors: "Shen & Tamkin"
institution: "Anthropic"
year: 2026
url: "https://arxiv.org/abs/2601.20245"
design: "Preregistered randomized trial: learning a new Python library with or without an AI assistant"
sample: "52 mostly junior developers (26 per group), plus four pilots"
peerReviewed: false
strength: preliminary
domain: [coding, learning]
theme: learning
stance: mixed
finding: "Developers who learned with AI help scored about 15 percentage points lower on a quiz, but three of six usage patterns preserved learning."
conflicts: "Conducted through the Anthropic Fellows Program, by an AI company about its own product category."
reviewed: false
notes:
  - kind: limitation
    text: "Preprint on arXiv. Small sample, one library and a 35-minute task. The six usage patterns come from small subgroups (2 to 7 people each), so they are descriptive."
    source: { label: "Anthropic summary", url: "https://www.anthropic.com/research/AI-assistance-coding-skills" }
  - kind: update
    text: "Version 3 of the preprint (November 2026) corrected numerical issues. The gap is now 4.15 of 27 points, about 15.4%; version 1 and Anthropic's summary give 17%."
    source: { label: "arXiv:2601.20245v3", url: "https://arxiv.org/abs/2601.20245v3" }
---

## What they did

Developers who had used Python weekly for over a year learned Trio, an async library new to them. Half had a GPT-4o chat assistant; half had only web search. They did two coding tasks in 35 minutes, then a quiz without help.

## What they found

The AI group scored about 4 points lower on a 27-point quiz, a gap of about 15% (d = 0.74, p = 0.01). The gap was largest on debugging questions. The AI group was not significantly faster. People who asked conceptual questions, asked for explanations with code, or generated code and then worked to understand it scored as well as the no-AI group. People who delegated the code to AI scored lowest.

## Why it matters here

It suggests that *how* you use AI shapes what you learn, which is the basis for the practices on this site.

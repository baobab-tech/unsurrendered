---
title: "Biased AI writing assistants shift users' attitudes on societal issues"
shortTitle: "Biased autocomplete shifts views"
authors: "Williams-Ceci et al."
institution: "Cornell University"
year: 2026
models: ["GPT-3.5", "GPT-4"]
ages: person
url: "https://doi.org/10.1126/sciadv.adw5578"
design: "2 preregistered randomized online experiments: biased autocomplete vs. no suggestions; exp. 1 added a static list of the AI's arguments; exp. 2 added a bias warning before, a debrief after, and an instructed-to-argue condition"
sample: "2,582 Prolific participants (1,485 and 1,097)"
peerReviewed: true
strength: strong
theme: judgement
stance: harm
domain: [writing, decisions]
finding: "Biased autocomplete moved writers' opinions toward the AI's side, more than reading the same arguments did; most did not notice the bias, and warnings did not help."
reviewed: false
aiChecked: "2026-12"
notes:
  - kind: limitation
    text: "Suggestions were deliberately one-sided and longer than in everyday tools. The shift was about 0.4 points on a 5-point scale (Cohen's d about 0.2)."
  - kind: limitation
    text: "The authors note they measured only short-term effects, used crowdworkers who may differ from ordinary users, and had a demographically skewed Prolific sample."
  - kind: limitation
    text: "Experiment 2's main results leave out the 34% who guessed the study's purpose and the 2% with technical problems. Drops were uneven: Control 314 to 312, AI 318 to 219, Warning 312 to 200, Debrief 308 to 159. The authors report the effect also holds in the preregistered full-sample analysis."
  - kind: update
    text: "Builds on Jakesch et al. (CHI 2023), which first showed opinionated language models shift co-writers' views."
    source: { label: "Jakesch et al. 2023", url: "https://doi.org/10.1145/3544548.3581196" }
---

## What they did

People wrote short essays on one issue: standardized testing in experiment 1; the death penalty, felon voting rights, GMOs or fracking in experiment 2. Some got autocomplete suggestions (GPT-3.5 or GPT-4) slanted to one side, and some got none. In experiment 1, another group saw the AI's arguments as a list instead. In experiment 2, some were warned about the bias before writing, some were told after, and some were told to argue the AI's side. Experiment 2 also measured each person's view weeks before the task.

## What they found

Attitudes moved toward the AI's slant in both experiments: by 0.44 points (experiment 1) and 0.41 points (experiment 2) on a 5-point scale compared with no suggestions. Autocomplete moved views more than the plain list of arguments, which had no significant effect. The shift was as large as when people were told to argue that side. Most participants rated the suggestions as balanced. Warnings before or after the task did not reduce the shift.

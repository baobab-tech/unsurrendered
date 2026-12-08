---
title: "AI Assistance Reduces Persistence and Hurts Independent Performance"
shortTitle: "Effects after one short session"
authors: "Liu et al."
institution: "Carnegie Mellon, UC Berkeley, Oxford, MIT, UCLA"
year: 2026
models: ["GPT-5"]
ages: person
url: "https://arxiv.org/abs/2604.04721"
design: "Three randomized controlled trials, one short session of AI use then a test without AI (13 to 15 minutes in total)"
sample: "1,222 participants recruited online (Prolific, US); 1,058 after exclusions"
peerReviewed: true
strength: moderate
domain: [learning]
theme: learning
stance: harm
finding: "After one short session (13 to 15 minutes) with an AI helper, people solved fewer problems without it and gave up more often."
reviewed: false
aiChecked: "2026-12"
versions:
  - label: "arXiv v6 (COLM 2026)"
    date: "2026-10"
    sample: "1,222 recruited; 1,058 after exclusions (Experiment 1: 305)"
    claim: "People who had AI help solved fewer problems without it and gave up more often. Experiment 1: 57% vs 74% solved. The abstract no longer says the effects appear after about 10 minutes."
    url: "https://arxiv.org/abs/2604.04721v6"
  - label: "arXiv v1"
    date: "2026-04"
    sample: "1,222 recruited; 1,060 after exclusions (Experiment 1: 307)"
    claim: "After only about 10 minutes of AI help, people solved fewer problems without it and gave up more often. Experiment 1: 57% vs 73% solved."
    url: "https://arxiv.org/abs/2604.04721v1"
notes:
  - kind: update
    text: "Published as a conference paper at COLM 2026 (Conference on Language Modeling). First posted on arXiv in April 2026; version 6 is from October 2026."
  - kind: limitation
    text: "Each session lasted about 13 to 15 minutes, so it says nothing about long-term effects."
  - kind: limitation
    text: "In Experiment 2, the larger study, the rise in giving up was not statistically significant. The drop in solved problems was smaller there."
  - kind: limitation
    text: "Experiment 1 excluded 43 of 163 control participants but 6 of 191 AI participants. The authors say this could inflate the gap. Experiment 2 added a pretest and had even exclusions (11.7% vs 12.9%), and the gap held."
---

## The idea

"Desirable difficulties" is the productive struggle that builds skill. AI removes it by default.

## What they did

People worked on fraction problems (Experiments 1 and 2) or SAT-style reading questions (Experiment 3). One group had a GPT-5 assistant in a sidebar during a short learning phase; the other worked alone. Then everyone answered test questions without AI and could skip any question.

## What they found

The AI group solved fewer test problems in all three experiments: 57% vs 74%, 71% vs 77%, and 76% vs 89%. They also skipped more questions in Experiments 1 and 3. In Experiment 2, people who said they mainly used the AI for direct answers did worst, but that comparison is not randomized.

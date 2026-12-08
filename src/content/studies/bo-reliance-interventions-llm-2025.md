---
title: "To Rely or Not to Rely? Evaluating Interventions for Appropriate Reliance on Large Language Models"
shortTitle: "Reliance interventions for LLMs"
authors: "Bo, Wan & Anderson"
institution: "University of Toronto"
year: 2025
models: ["GPT-4o"]
ages: person
url: "https://arxiv.org/abs/2412.15584"
design: "Randomised online experiment: 3 interventions vs control, answer-then-advice-then-revise"
sample: "400 US participants recruited (Prolific); 397 analysed after 3 failed attention checks, 98 to 100 per condition"
peerReviewed: true
strength: moderate
theme: what-helps
stance: mixed
domain: [decisions]
finding: "Hiding the AI's answer or highlighting uncertain words cut overreliance, mostly by making people ignore good advice too. A plain disclaimer helped on one task."
reviewed: false
aiChecked: "2026-12"
notes:
  - kind: challenge
    text: "Reducing overreliance is not the same as improving judgement. Most interventions traded overreliance for underreliance."
  - kind: limitation
    text: "Two lab tasks (LSAT questions and numeric image estimation). Published at CHI 2025."
---

## What they did

Participants answered LSAT logical reasoning questions and image-based estimation questions on their own, then saw pre-generated GPT-4o advice and could change their answer. The advice came with one of three interventions: a reliance disclaimer, highlighted uncertain words, or an answer left implicit. A control group saw plain advice.

## What they found

The interventions reduced over-reliance on confident but wrong LLM advice. They generally did not improve appropriate reliance, because people also relied less on correct advice. Only the reliance disclaimer improved appropriate reliance, and only on the LSAT task. In some conditions people became more confident after wrong reliance decisions.

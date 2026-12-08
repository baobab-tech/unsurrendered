---
title: "Does Writing with Language Models Reduce Content Diversity?"
shortTitle: "Writing with LMs"
authors: "Padmakumar & He"
institution: "New York University"
year: 2024
fieldwork: "2023-03"
models: ["GPT-3 (davinci)", "InstructGPT (text-davinci-003)"]
ages: model
url: "https://arxiv.org/abs/2309.05196"
design: "Controlled writing experiment (ICLR 2024)"
sample: "38 writers, 300 essays"
peerReviewed: true
strength: preliminary
theme: creativity
stance: harm
domain: [writing, creativity]
finding: "Essays co-written with InstructGPT were more alike across writers; essays with the older GPT-3 were not."
reviewed: false
aiChecked: "2026-12"
notes:
  - kind: limitation
    text: "Only 38 writers, each doing 1 to 3 sessions. Uses 2022-era models (davinci and text-davinci-003). The drop came mostly from text the model contributed, not from what writers wrote themselves."
---

## What they did

Writers hired on Upwork wrote argumentative essays alone, with GPT-3, or with InstructGPT, a model tuned on human feedback. Each session had one essay in each setting, in random order. Each setting produced 100 essays on 10 topics. The researchers measured lexical and content diversity across essays.

## What they found

Writing with InstructGPT reduced diversity: essays by different authors became more similar in wording and key points. Writing with GPT-3 did not. Homogenization scores were 0.1536 writing alone, 0.1578 with GPT-3 and 0.1660 with InstructGPT; the difference is significant but small. The authors suggest that tuning models on human feedback may make output more uniform.

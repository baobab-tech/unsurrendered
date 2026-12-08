---
title: "Automating the data extraction process for systematic reviews using GPT-4o and o3"
shortTitle: "AI pulls data from trials"
authors: "Kataoka, Takayama et al."
institution: "Kyoto University and SRWS-PSG, Japan (lead authors)"
year: 2025
fieldworkBy: "2025-09"
models: ["GPT-4o", "o3"]
ages: model
url: "https://doi.org/10.1017/rsm.2025.10030"
design: "Development and validation study of an automated GPT-4o and o3 data-extraction system, scored against human extraction"
sample: "290 RCTs for development (10-fold cross-validation, 5 RCTs evaluated per fold); 5 new RCTs and 10 psoriasis RCTs for validation"
peerReviewed: true
strength: preliminary
theme: work
stance: mixed
domain: [work, medicine]
finding: "Run without a human in the loop, GPT-4o matched human data extraction from new trials 61.6% of the time and o3 75.3%, with numbers less accurate than text, so the authors say it cannot yet replace a human for numeric data."
reviewed: false
aiChecked: "2026-12"
conflicts: "The authors built and evaluated their own open-source system. One author is a part-time employee of Fitting Cloud Inc., stated as outside the submitted work."
notes:
  - kind: limitation
    text: "Small validation sets: 5 new trials from an updated insomnia search and 10 psoriasis trials. All three datasets are medical RCTs."
  - kind: limitation
    text: "The 96.3% figure is for the 10 psoriasis trials, a dataset with few missing variables, after the authors changed their extraction method on that dataset. The first method scored 84.4%."
  - kind: limitation
    text: "Measures what the AI could do, not how reviewers behave when they check its output. Human extraction is the reference standard, not a competitor."
  - kind: limitation
    text: "The source does not say when data collection started. The updated search for the 5 new trials was run on 17 June 2024. o3 was tested later, after its April 2025 release."
---

## What they did

The team built a system that reads trial papers (text, tables and figures) and extracts the data a systematic review needs, with no human input during extraction. They tuned prompts with GPT-4o on 290 trials from a published review of therapy for insomnia. They then tested it on 5 trials from an updated search of the same review and on 10 psoriasis trials used in an earlier study. Human-extracted data were the reference standard: from the original review, from two independent reviewers for the 5 new trials, and from the earlier study for the psoriasis trials. For numbers only exact matches counted; for text, two reviewers judged whether the meaning matched.

## What they found

On the development trials, GPT-4o reached 72.3% accuracy across all variables. On the 5 new trials, GPT-4o reached 61.6% and o3 reached 75.3%. Text variables (country, design, drug names, outcome definitions) were extracted more accurately than numbers: for o3, 81.7% for text and 74.2% for numbers. On the 10 psoriasis trials, GPT-4o scored 84.4% at first and 96.3% with a revised method, the same as an earlier study that used Claude 2 with manual interaction. The authors suggest the system could stand in for one of two human reviewers for text variables, but not for numeric data.

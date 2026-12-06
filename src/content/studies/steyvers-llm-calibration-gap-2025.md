---
title: "What Large Language Models Know and What People Think They Know"
shortTitle: "The calibration gap"
authors: "Steyvers et al."
institution: "University of California, Irvine"
year: 2025
url: "https://doi.org/10.1038/s42256-024-00976-7"
design: "Online experiments rating LLM answers with default vs confidence-matched explanations"
sample: "301 participants in main experiments, plus 81 in a supplementary one (Prolific, US)"
peerReviewed: true
strength: moderate
theme: metacognition
stance: mixed
domain: [decisions]
finding: "People trusted AI answers more than the AI's own confidence justified, but wording explanations to show the AI's uncertainty narrowed the gap."
reviewed: false
notes:
  - kind: limitation
    text: "Uses quiz questions (MMLU and short answers) with GPT-3.5, PaLM2 and GPT-4o. Everyday use may differ."
  - kind: limitation
    text: "Measures how well people judge the AI's accuracy, not their judgement of their own knowledge."
---

## What they did

Participants read LLM answers and explanations to multiple-choice and short-answer questions, then rated how likely each answer was correct. Some saw default explanations; others saw explanations rewritten to match the model's internal confidence.

## What they found

With default explanations, people were overconfident and barely told right from wrong answers (AUC about 0.59–0.60, against 0.75–0.78 for the model's own confidence). Longer explanations raised confidence without improving accuracy. Explanations that signalled the model's uncertainty narrowed both gaps.

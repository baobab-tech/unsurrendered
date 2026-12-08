---
title: "What Large Language Models Know and What People Think They Know"
shortTitle: "The calibration gap"
authors: "Steyvers et al."
institution: "University of California, Irvine"
year: 2025
models: ["GPT-3.5 (gpt-3.5-turbo-instruct)", "PaLM2 (text-bison@002)", "GPT-4o-mini"]
ages: person
url: "https://doi.org/10.1038/s42256-024-00976-7"
design: "2 online experiments (6 groups): rating LLM answers with default explanations, then with explanations varying in stated confidence and length"
sample: "301 participants (Prolific, US native English speakers)"
peerReviewed: true
strength: moderate
theme: metacognition
stance: mixed
domain: [decisions]
finding: "People trusted AI answers more than the AI's own confidence justified, but explanations that matched the AI's uncertainty narrowed the gap."
reviewed: false
aiChecked: "2026-12"
notes:
  - kind: limitation
    text: "Uses quiz questions (MMLU multiple choice and TriviaQA short answers) with GPT-3.5, PaLM2 and GPT-4o-mini. The authors note longer open-ended answers were not tested."
  - kind: limitation
    text: "The narrower gap comes from re-analysing experiment 2 responses whose explanation style matched the model's confidence, not from a separate live test. Participants' own answers did not get more accurate."
  - kind: limitation
    text: "Measures how well people judge the AI's accuracy, not their judgement of their own knowledge."
---

## What they did

Participants read LLM answers and explanations to multiple-choice or short-answer questions, then rated how likely each answer was correct. In experiment 1 they saw the model's default explanations. In experiment 2 the explanations said "not sure", "somewhat sure" or "sure", in long, short or uncertainty-only versions. The authors then picked the responses where the stated confidence matched the model's internal confidence.

## What they found

With default explanations, people were overconfident and barely told right from wrong answers (AUC about 0.59–0.60, against 0.75–0.78 for the model's own confidence). Longer explanations raised confidence without improving discrimination. When the stated confidence matched the model's internal confidence, both gaps narrowed.

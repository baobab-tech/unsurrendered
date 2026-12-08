---
title: "When AI Co-Scientists Fail: SPOT—a Benchmark for Automated Verification of Scientific Research"
shortTitle: "AI checking published papers for errors"
authors: "Son et al."
institution: "OneLineAI, EleutherAI, KAIST AI, Boeing Korea, Yonsei University, MIT"
year: 2025
fieldworkBy: "2025-05"
models: ["OpenAI o3", "GPT-4.1", "Gemini 2.5 Pro", "Gemini 2.0 Flash-Lite", "Claude 3.7 Sonnet (with and without thinking)", "Qwen2.5-VL-72B and 32B", "Llama 4 Maverick and Scout"]
ages: model
url: "https://arxiv.org/abs/2505.11855"
design: "Benchmark: AI models asked to find every error in full published papers, scored against errors the original authors had admitted"
sample: "83 papers with 91 author-confirmed errors (59 led to errata, 32 to retractions), 10 models, 8 runs each. No people were tested."
peerReviewed: false
strength: preliminary
theme: work
stance: harm
domain: [work]
finding: "Asked to find known errors in published papers, the best AI model (o3) found 21% of them, and only 6% of what it flagged matched a known error. Other models did worse."
reviewed: false
aiChecked: "2026-12"
notes:
  - kind: limitation
    text: "Preprint on arXiv (version 1, May 2025), marked by the authors as work in progress. Not peer reviewed."
  - kind: limitation
    text: "No human baseline. The paper does not show how well people would find the same errors."
  - kind: limitation
    text: "Only author-admitted errors count as correct. A model flag outside that list counts as a false positive even if it is a real error. In the expert case studies the authors found one such error, a units typo they suspect is real."
  - kind: limitation
    text: "Models tested were those available in spring 2025. Newer models may score differently."
  - kind: limitation
    text: "GPT-4.1 decides whether a model's flagged error matches a known error, so scoring itself relies on an AI."
---

## What they did

The authors collected papers, mostly published from 2024 onwards, where the original authors had admitted an error, through a retraction or a reply on PubPeer. Errors included wrong equations or proofs (37), duplicated figures (27) and data that did not match between text, tables and figures (18). Each model got the full paper as text and images, about 12,000 tokens of text and 18 images on average, and was asked to list every error. Each model ran 8 times per paper.

## What they found

o3 scored best: 21.1% recall (share of known errors found) and 6.1% precision (share of its flags that matched a known error). Gemini 2.5 Pro found 10.1%, Claude 3.7 Sonnet with thinking and GPT-4.1 each 6.0%. Open models stayed near zero. Across 8 runs, models rarely found the same errors twice, and their stated confidence was mostly near zero. In expert case studies, models flagged correct maths as wrong and misread values in the text, mistakes the authors compare to a student's.

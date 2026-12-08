---
title: "Automation of Systematic Reviews with Large Language Models"
shortTitle: "AI screening and extraction for systematic reviews"
authors: "Cao et al."
institution: "University of Toronto; Harvard Medical School"
year: 2025
models: ["GPT-4.1", "o3-mini-high", "GPT-5", "Gemini 2.0 Flash"]
ages: model
fieldworkBy: "2025-06"
url: "https://doi.org/10.1101/2025.06.13.25329541"
design: "Validation study of an LLM workflow (otto-SR) against dual human reviewers and commercial tools on past systematic reviews, plus a reproduction of 12 Cochrane reviews"
sample: "Screening: 32,357 citations from 5 reviews (humans: 1,767-citation sample, 4 postgraduate reviewers). Extraction: 4,459 data points from 495 studies in 7 reviews (humans: 1,453 data points from 156 studies)"
peerReviewed: false
strength: preliminary
theme: work
stance: benefit
domain: [medicine, work]
finding: "An AI workflow missed fewer relevant studies and extracted data more accurately than pairs of trained human reviewers, though extraction was judged against a standard partly built from the AI's own disagreements."
conflicts: "Three authors (Cao, Cento, Sang) founded and hold equity in Otto Science Institute; four more (Bobrovitz, Moher, Tricco, Budak) hold equity. One author (R.K. Arora) works at OpenAI, whose models the workflow uses, and owns its stock. The developers evaluated their own tool."
reviewed: false
aiChecked: "2026-12"
versions:
  - label: "v4"
    date: "2026-05"
    claim: "Same results as v3. The stated update is a fix to figure rendering."
    url: "https://www.medrxiv.org/content/10.1101/2025.06.13.25329541v4"
  - label: "v3"
    date: "2026-02"
    claim: "Adds a risk-of-bias phase (GPT-5, 345 studies from 12 reviews) and two more commercial tools (Nested Knowledge, DistillerSR, evaluated January 2026). Screening and extraction results for otto-SR and humans unchanged; Elicit extraction accuracy now 76.0%."
    url: "https://www.medrxiv.org/content/10.1101/2025.06.13.25329541v3"
  - label: "v1"
    date: "2025-06"
    claim: "Screening and extraction only, with Elicit as the one commercial comparison. Extraction accuracy 93.1% for otto-SR, 79.7% for dual human reviewers, 74.8% for Elicit."
    url: "https://www.medrxiv.org/content/10.1101/2025.06.13.25329541v1"
notes:
  - kind: limitation
    text: "The human 81.7% full-text screening sensitivity excludes one review where humans scored 44.1%. With it, human sensitivity was 63.3%. Humans screened a 1,767-citation sample, not all 32,357."
  - kind: limitation
    text: "The abstract gives otto-SR screening sensitivity 96.7% and specificity 97.9%. The results text gives 96.2% and 96.9% for full-text screening. The source of the abstract figures is not confirmed."
  - kind: limitation
    text: "The extraction reference standard came from blinded adjudication of disagreements between otto-SR and the original authors. An LLM judged whether each extracted value matched. The paper also states 4,495 data points in the abstract and 4,459 in the results."
  - kind: limitation
    text: "Reviews were picked by convenience sampling. The workflow read only the main text of articles, not supplements. Preprint, not peer-reviewed."
---

## What they did

The team built otto-SR, an LLM workflow for systematic reviews. It used GPT-4.1 to screen articles, o3-mini-high to extract data and GPT-5 to rate risk of bias. Gemini 2.0 Flash turned PDFs into text. They ran it on past reviews and compared it with the original authors' decisions, with four postgraduate reviewers working in pairs, and with commercial tools. They then used it to reproduce and update 12 reviews from the April 2024 Cochrane issue.

## What they found

After full-text screening, otto-SR found 96.2% of relevant studies. Pairs of human reviewers found 63.3%, or 81.7% without their worst review. Both rejected over 96% of irrelevant studies. In data extraction, otto-SR was 93.1% accurate and human pairs 79.7%. When otto-SR and the original authors disagreed, blinded reviewers sided with otto-SR in 69.3% of cases. In the Cochrane reproduction, otto-SR found all 64 included studies and 54 more eligible ones that the original reviews may have missed. With these, two reviews gained a statistically significant result and one lost it.

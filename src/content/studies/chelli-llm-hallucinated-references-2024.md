---
title: "Hallucination Rates and Reference Accuracy of ChatGPT and Bard for Systematic Reviews: Comparative Analysis"
shortTitle: "Made-up references"
authors: "Chelli et al."
institution: "Groupe Kantys, Nice; Université Côte d'Azur"
year: 2024
fieldwork: "2023-07"
models: ["GPT-3.5 (text-davinci-002-render-sha)", "GPT-4 (gpt-4-32k-0314)", "Bard (PaLM 2)"]
ages: model
url: "https://doi.org/10.2196/53164"
design: "Comparison: 3 chatbots given the inclusion criteria of 11 published systematic reviews, their reference lists checked against the reviews' own"
sample: "11 systematic reviews on rotator cuff (shoulder) conditions, with 109 references; 362 references returned by the chatbots (471 in total)"
peerReviewed: true
strength: moderate
theme: judgement
stance: harm
domain: [medicine]
finding: "Asked to find studies for medical systematic reviews, chatbots made up 29% to 91% of the references they gave, and found at most 14% of the studies the human reviewers had included."
reviewed: false
aiChecked: "2026-12"
conflicts: "The first author co-founded and holds shares in EasyMedStat, the statistics software used for the analysis. It is not the tool being tested."
notes:
  - kind: limitation
    text: "Tests chatbots producing references when asked, with no list of candidate papers to check. The paper does not say whether the chatbots could search the web. It does not test AI checking sources a person gives it."
  - kind: limitation
    text: "2023 models: GPT-3.5, GPT-4 and Bard. All 11 reviews are on one topic, rotator cuff conditions, published in 2020."
  - kind: limitation
    text: "A reference counted as made up if any 2 of title, first author or year were wrong. The authors say other prompts might give better results; for each review they kept whichever of 2 prompts returned more references."
  - kind: limitation
    text: "The paper gives Bard's rate as 91.4% in the abstract and 91.3% in the discussion (95 of 104)."
---

## What they did

The authors found 11 systematic reviews of randomised trials on rotator cuff conditions, published in 2020, through a PubMed search on 27 July 2023. For each review they gave GPT-3.5, GPT-4 and Bard the review's inclusion criteria and asked for matching randomised studies published before 2021. Each request started a fresh chat. They checked every returned reference: did it exist, was it in the original review, did it meet the criteria, and were its details correct.

## What they found

Share of references that were made up: 39.6% for GPT-3.5 (55 of 139), 28.6% for GPT-4 (34 of 119) and 91.4% for Bard (95 of 104). Share of returned references that were in the original review: 9.4%, 13.4% and 0%. Share of the reviews' 109 studies the chatbots found: 11.9% for GPT-3.5, 13.7% for GPT-4 and none for Bard.

Among real references from the GPT models, only 39% to 49% were randomised trials, as the prompt required. Titles and journal names were mostly correct. DOIs were correct for 16% to 20%. The chatbots often told users to do their own research, but never asked them to check the references were real.

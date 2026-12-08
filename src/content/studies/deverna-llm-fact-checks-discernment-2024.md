---
title: "Fact-checking information from large language models can decrease headline discernment"
shortTitle: "AI fact checks did not help people"
authors: "DeVerna, Yan, Yang & Menczer"
institution: "Indiana University"
year: 2024
fieldwork: "2023-03"
models: ["ChatGPT (GPT-3.5, January 2023 version)"]
ages: model
url: "https://doi.org/10.1073/pnas.2322823121"
design: "Preregistered randomised online experiment: 40 real political headlines with no fact check, ChatGPT fact checks (shown or optional), or human-written fact checks"
sample: "2,159 US adults (Qualtrics, quota-matched to the US population), split into a belief group (1,049) and a sharing group (1,110)"
peerReviewed: true
strength: moderate
theme: judgement
stance: mixed
domain: [decisions]
finding: "ChatGPT fact checks did not help people tell true from false headlines, and lowered belief in true headlines it wrongly called false; human-written fact checks helped."
reviewed: false
aiChecked: "2026-12"
versions:
  - label: "Journal"
    date: "2024-12"
    sample: "2,159 participants"
    claim: "Adds a human-written fact check condition, collected in 2024 at reviewers' request. Human fact checks raised discernment; ChatGPT fact checks did not."
    url: "https://doi.org/10.1073/pnas.2322823121"
  - label: "v1"
    date: "2023-08"
    sample: "1,548 participants"
    claim: "AI fact checks did not change people's ability to tell true from false headlines, and were harmful when the AI mislabelled true headlines or was unsure about false ones. No human fact check condition."
    url: "https://arxiv.org/abs/2308.10800v1"
notes:
  - kind: limitation
    text: "The human fact check condition was collected a year later (March to June 2024) than the control and ChatGPT conditions (March 2023). The authors say they cannot rule out that time explains part of the difference. Human fact checks also opened with a clear true or false verdict, while ChatGPT was unsure about 13 of 20 true headlines."
  - kind: limitation
    text: "One model, one prompt, one response per headline, generated on 25 January 2023 without web search. ChatGPT called 18 of 20 false headlines false, but only 3 of 20 true headlines true. Newer models with search may do better."
  - kind: limitation
    text: "The harms by headline type (true headlines called false, false headlines marked unsure) come from exploratory analyses added to the preregistered design. Effects are small to moderate (d about 0.2 to 0.4)."
  - kind: limitation
    text: "Many people failed the attention check (50% to 67% by condition) and were excluded. Belief and sharing were self-reported in a survey, with 40 US political headlines only."
---

## What they did

US adults saw 40 real political news stories, half true and half false. One group said whether they believed each headline. Another said whether they would share it. Within each group, people saw no fact check, a ChatGPT fact check under every headline, a button to reveal the ChatGPT fact check, or a human-written fact check. The ChatGPT fact checks came from asking it whether the claim was likely true. People were told the fact checks came from ChatGPT.

## What they found

ChatGPT fact checks did not change how well people told true from false headlines, whether shown by default or on request. Human fact checks raised belief discernment by about 18 points and sharing discernment by about 9 points, mostly by raising belief in true headlines. When ChatGPT wrongly called a true headline false, belief in it fell by about 13 points. When ChatGPT was unsure about a false headline, belief in it rose by about 9 points. When ChatGPT correctly called a true headline true, willingness to share it rose by about 11 points. People who chose to view the ChatGPT fact checks were more likely to believe false headlines, even ones the AI had called false, which suggests many had made up their minds first.

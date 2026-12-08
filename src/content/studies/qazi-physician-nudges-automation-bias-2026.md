---
title: "Mitigating Automation Bias in Physician-LLM Diagnostic Reasoning Using Behavioral Nudges: A Randomized Controlled Trial"
shortTitle: "Accuracy cues help doctors catch chatbot errors"
authors: "Qazi et al."
institution: "Lahore University of Management Sciences"
year: 2026
fieldwork: 2026-01
models: ["ChatGPT-5.1", "Claude Sonnet 4.5", "Gemini 2.5 Pro Thinking", "GPT-4o"]
ages: person
url: "https://doi.org/10.64898/2026.06.01.26354596"
design: "Single-blind randomized trial: ChatGPT-5.1 advice, half with planted errors, with or without accuracy and confidence cues"
sample: "72 physicians in Pakistan (36 per arm) with 20 hours of AI-literacy training; 432 cases"
peerReviewed: false
strength: preliminary
theme: what-helps
stance: benefit
domain: [medicine, decisions]
finding: "When ChatGPT advice came with its benchmark accuracy and a traffic-light confidence signal from three other AIs, AI-trained doctors scored 7.6 percentage points higher on diagnostic reasoning."
reviewed: false
aiChecked: "2026-12"
notes:
  - kind: limitation
    text: "medRxiv preprint, not yet peer reviewed (version 2, 5 June 2026, read in full text). Written case vignettes, one 75-minute session, and errors planted in three of six cases. Does not show whether the effect lasts or doctors get used to the cues."
  - kind: limitation
    text: "The 7.6 points is the prespecified primary outcome, adjusted for experience, LLM use and gender in a mixed model. The split by error and error-free cases was post hoc and first appears in version 2: +10.3 points on cases with errors, +5.0 (not significant) on correct ones."
  - kind: limitation
    text: "Subgroup results are descriptive, not formal tests. The gain was seen in doctors with 8 years' practice or less and in women, not in more experienced doctors or men."
  - kind: limitation
    text: "The two cues were tested together, so which one helped is unknown. The confidence signal came from three other AIs rating each answer; how well it separated the flawed answers from the correct ones is in a supplement not checked here."
  - kind: limitation
    text: "Same research group as the earlier trial, and three of the authors wrote the cases, planted the errors and graded the answers (blinded to group). Funded by the LUMS Learning Institute, whose AI training cohorts the doctors were recruited from. No competing interests declared."
---

## What they did

Doctors diagnosed six written case vignettes in 75 minutes. For each, they could click to see a fixed ChatGPT-5.1 recommendation. Three of the six recommendations contained deliberate, clinically significant errors. In the treatment group, each recommendation came with ChatGPT's accuracy on standard medical benchmarks and a red, orange or green signal based on the average confidence of Claude Sonnet 4.5, Gemini 2.5 Pro and GPT-4o in that answer. The control group saw the recommendations alone. Both groups could also use ordinary search, with Google's AI Overviews blocked.

## What they found

Mean diagnostic reasoning score per case was 82.8% with the cues and 75.6% without, an adjusted gap of 7.6 percentage points (95% CI 1.4 to 13.9). Top-choice diagnosis accuracy was 79.5% against 69.1% (adjusted gap 10.9 points). Doctors opened the AI advice in 92% of cases with the cues and 94% without, not a significant difference. Doctors with the cues spent about 52 seconds longer per case, not a significant difference.

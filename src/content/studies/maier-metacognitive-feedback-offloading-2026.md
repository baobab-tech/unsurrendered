---
title: "Designing Against Deskilling: Metacognitive Feedback Reduces Cognitive Offloading to LLM Assistants"
shortTitle: "Feedback against deskilling"
authors: "Maier et al."
institution: "LMU Munich"
year: 2026
fieldwork: "2026-08"
models: ["GPT-OSS-120B"]
ages: person
url: "https://arxiv.org/abs/2609.20143"
design: "Preregistered randomised online experiment, 2x2 design plus no-AI control"
sample: "704 participants (Prolific, UK)"
peerReviewed: false
strength: preliminary
theme: what-helps
stance: benefit
domain: [learning]
finding: "Telling learners what offloading to an AI costs them made them ask for fewer answers, and possibly do a little better on an immediate test without AI."
reviewed: false
aiChecked: "2026-12"
notes:
  - kind: limitation
    text: "Preprint (arXiv, September 2026), not yet peer reviewed."
  - kind: limitation
    text: "One simple task (fraction arithmetic) and a short session. A reward for using less AI help cut overall AI use but had no detectable effect on asking for answers or on test scores."
  - kind: limitation
    text: "Both main effects are borderline and rest on one-sided tests: fewer answers requested (95% CI 0.22 to 1.00, one-sided p = .026) and the test gain (OR 1.51, 95% CI 0.98 to 2.33, one-sided p = .030). AI access itself did not detectably lower test scores in this single short session (0.65 vs 0.62, p = .244), so no deskilling was shown here for the feedback to prevent."
---

## What they did

Participants practised fraction arithmetic with an LLM assistant that gave solutions only when asked, then took a test without AI. They were randomly assigned to metacognitive feedback (making the effect of offloading on their learning explicit), an effort-based reward for using less help, both, neither, or no AI at all.

## What they found

Metacognitive feedback lowered the odds of asking the AI for answers (odds ratio 0.47, 95% CI 0.22 to 1.00) and raised the odds of solving test problems unaided (odds ratio 1.51, 95% CI 0.98 to 2.33). Both tests were one-sided, as preregistered. The effort-based reward lowered overall AI use (odds ratio 0.39) but had no detectable effect on asking for answers or on test scores. The no-AI control did not score significantly better than the AI-only group (0.65 vs 0.62 correct).

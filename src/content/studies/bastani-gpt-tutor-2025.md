---
title: "Generative AI without guardrails can harm learning: Evidence from high school mathematics"
shortTitle: "AI without guardrails"
authors: "Bastani et al."
institution: "University of Pennsylvania (Wharton)"
year: 2025
fieldwork: 2023-09
models: ["GPT-4 (GPT Base, standard ChatGPT-style interface)", "GPT-4 (GPT Tutor, prompted with solutions and hints)"]
ages: person
url: "https://doi.org/10.1073/pnas.2422633122"
design: "Field RCT in one Turkish high school, randomised by classroom, preregistered"
sample: "Nearly 1,000 students in about 50 grade 9–11 maths classes; the main analysis leaves out honors classes, which were not randomly filled (the paper gives no exact count)"
peerReviewed: true
strength: strong
theme: learning
stance: mixed
domain: [learning, education]
finding: "Plain ChatGPT boosted practice scores but students did worse on exams once it was removed; a tutor-style version largely avoided the harm."
reviewed: false
aiChecked: "2026-12"
notes:
  - kind: limitation
    text: "The guardrailed GPT Tutor avoided most of the harm. The result is about an unrestricted chat interface, not AI tutoring in general."
  - kind: limitation
    text: "Maths only, one school in one country, four class sessions. The authors say partner-school limits kept them to short-term outcomes."
  - kind: limitation
    text: "Run in autumn 2023 with GPT-4. The authors note that models and students' habits with AI have changed since."
---

## What they did

At one large high school in Turkey, about 50 maths classes held four 90-minute review sessions in autumn 2023. Classes were randomly assigned to no AI, "GPT Base" (a standard ChatGPT-style GPT-4 interface) or "GPT Tutor" (GPT-4 prompted with the teacher's solution and hints, told not to give answers). Students used the AI only during the practice part of each session. Each session ended with a closed-book exam on similar problems.

## What they found

On practice problems, grades were 48% higher with GPT Base and 127% higher with GPT Tutor than in the no-AI classes. On the closed-book exam, GPT Base students scored 17% lower than the no-AI group. GPT Tutor students scored about the same as the no-AI group. Chat logs suggest GPT Base students mostly asked for answers. Students misjudged their own learning. GPT Base students did not notice they did worse. GPT Tutor students thought they did better on the exam, though they did not.

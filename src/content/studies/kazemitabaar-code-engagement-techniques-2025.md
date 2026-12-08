---
title: "Exploring the Design Space of Cognitive Engagement Techniques with AI-Generated Code for Enhanced Learning"
shortTitle: "Engaging with AI code"
authors: "Kazemitabaar et al."
institution: "University of Toronto; Carnegie Mellon University"
year: 2025
models: ["GPT-4"]
ages: person
url: "https://doi.org/10.1145/3708359.3712104"
design: "Two experiments: between-subjects comparison of techniques, then within-subjects test of the best two"
sample: "82 (study 1) and 42 (study 2) undergraduates from a data structures course at one university"
peerReviewed: true
strength: preliminary
theme: what-helps
stance: benefit
domain: [coding, learning]
finding: "Having learners say what each step should do before the AI reveals the code helped them judge their own skill more accurately."
reviewed: false
aiChecked: "2026-12"
notes:
  - kind: limitation
    text: "Small samples from one course; participants were intermediate programming students, not complete novices. In study 1 the learning gain for the best technique did not reach statistical significance (p = .058); the authors say the study was underpowered."
  - kind: limitation
    text: "Friction costs time: the step-by-step technique took about 1.8 times as long as just getting the code, and the tracing technique about 2.7 times."
  - kind: limitation
    text: "In study 2, test scores did not differ between techniques (p = .150). The self-assessment effect is a modest correlation (r = .26)."
---

## What they did

The team built seven ways to make learners engage with AI-written Python code before using it, such as reordering scrambled lines, finding injected bugs, or tracing execution. They compared these with simply receiving code and an explanation, then refined the two best techniques and tested them again. Published at ACM IUI 2025.

## What they found

"Lead-and-Reveal", where the AI asks the learner to state what to do at each step before showing the code, was the most balanced. In study 2 it brought learners' sense of their own coding ability closer to their real ability, without raising reported workload. It took about 1.8 times as long as the baseline, and some techniques raised frustration.

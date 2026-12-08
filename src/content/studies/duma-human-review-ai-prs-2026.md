---
title: "These Aren't the Reviews You're Looking For: How Humans Review AI-Generated Pull Requests"
shortTitle: "Who reviews agent PRs"
authors: "Duma et al."
institution: "Nicolaus Copernicus University in Toruń"
year: 2026
models: []
ages: person
url: "https://arxiv.org/abs/2605.02273"
design: "Observational mining study of GitHub pull requests (AIDev dataset), agent vs. human authors in the same repositories"
sample: "33,596 agent-authored PRs; 9,616 agent and 5,574 human PRs in shared repositories"
peerReviewed: true
strength: moderate
theme: work
stance: harm
domain: [coding, work]
finding: "Most agent-written pull requests had no recorded review, and those reviewed were mostly reviewed by other AI agents rather than humans."
reviewed: false
aiChecked: "2026-12"
notes:
  - kind: limitation
    text: "Descriptive only: it counts recorded reviews, not review quality, and can miss silent approvals. Accepted at EASE 2026."
  - kind: challenge
    text: "In shared repositories, human participation was almost the same for agent PRs (30.1%) and human PRs (30.8%), so low oversight is not unique to agent code."
---

## What they did

The team analysed review activity on agent-written pull requests on GitHub. They compared them with human-written pull requests in the same repositories and classified who reviewed and what human comments did.

## What they found

In repositories with 100+ stars, 61% of agent PRs had no recorded review. In repositories with both agent and human PRs, the figure was 29%. Of reviewed agent PRs, 59% were reviewed only by agents, 10% only by humans, and 31% by both. On agent PRs, 26% of human comments steered the agent rather than evaluating the code, compared with 2% on human PRs. The authors warn that review counts may overstate human oversight in agentic workflows.

---
title: "Comparing Human Oversight Strategies for Computer-Use Agents"
shortTitle: "Overseeing browser agents"
authors: "Chen et al."
institution: "Johns Hopkins University, University of Notre Dame, Northeastern University"
year: 2026
url: "https://arxiv.org/abs/2604.04918"
design: "Within-subjects experiment, 4 oversight strategies, live web tasks with one embedded risky action each"
sample: "48 adults (Prolific), 192 sessions"
peerReviewed: false
strength: preliminary
theme: work
stance: harm
domain: [work, decisions]
finding: "Users blocked only 21% of risky agent actions; plan review cut risky actions upstream but made people scrutinise less during execution."
reviewed: false
notes:
  - kind: limitation
    text: "arXiv preprint (2026), not yet peer reviewed. Small sample, researcher-built websites, one risky action per task."
---

## What they did

Participants supervised a browser agent doing live web tasks. Each task hid one problematic action: a privacy leak, a prompt injection, or a dark pattern. Four oversight designs were compared, from confirming each action to reviewing a plan before execution.

## What they found

Risky actions reached execution in 138 sessions, and users blocked 29 of them (21%). Oversight strategy changed how often risky actions occurred but not users' ability to intervene (p = .37). Plan-based designs made risky actions less likely (odds ratio 0.24), mostly because the agent avoided them, not because users caught them. Users often stepped in too early or too late, and judged whether an action was correct rather than safe.

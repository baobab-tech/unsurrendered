---
title: "Comparing Human Oversight Strategies for Computer-Use Agents"
shortTitle: "Overseeing browser agents"
authors: "Chen et al."
institution: "Johns Hopkins University, University of Notre Dame, Northeastern University, Illinois Institute of Technology, University of Illinois Urbana-Champaign"
year: 2026
models: ["Gemini 3.1 Flash-Lite"]
ages: person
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
aiChecked: "2026-12"
versions:
  - label: "v2"
    date: "2026-09"
    sample: "48 adults, 192 sessions"
    claim: "Users blocked 29 of 138 risky actions that reached execution (21%), with no reliable difference between strategies. Plan-based strategies cut the odds of a risky action by 76% (OR 0.24), and strategy now also predicted whether risky actions ended uncorrected."
    url: "https://arxiv.org/abs/2604.04918v2"
  - label: "v1"
    date: "2026-04"
    sample: "48 adults, 4 sessions each"
    claim: "Strategy shaped exposure to risky actions (plan-based OR 0.25) but not users' success at stopping them (9.2% to 26.4%) or final attack success. Outcomes varied more by task context than by strategy. No pooled block rate was given."
    url: "https://arxiv.org/abs/2604.04918v1"
notes:
  - kind: limitation
    text: "arXiv preprint (v1 April 2026, v2 September 2026), not yet peer reviewed. Small sample, researcher-built websites, one risky action per task. One agent model (Gemini 3.1 Flash-Lite)."
---

## What they did

Participants supervised a browser agent doing live web tasks. Each task hid one problematic action: a privacy leak, a prompt injection, or a dark pattern. Four oversight designs were compared, from confirming each action to reviewing a plan before execution.

## What they found

Risky actions reached execution in 138 sessions, and users blocked 29 of them (21%). Oversight strategy changed how often risky actions occurred but not users' ability to intervene (p = .37). Plan-based designs made risky actions less likely (odds ratio 0.24), mostly because the agent avoided them, not because users caught them. Users often stepped in too early or too late, and judged whether an action was correct rather than safe.

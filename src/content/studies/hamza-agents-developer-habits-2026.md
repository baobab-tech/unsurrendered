---
title: "Does Working with AI Agents Change How Developers Code, Test, and Review?"
shortTitle: "Agents and developer habits"
authors: "Hamza, Siemon & Awan"
institution: "LUT University"
year: 2026
models: ["GitHub Copilot", "Claude Code"]
ages: person
url: "https://doi.org/10.4230/LIPIcs.ESEM.2026.67"
design: "Longitudinal before/after study with difference-in-differences against non-agent repositories"
sample: "669 developer-repository pairs in 103 repositories with agent activity; 228 control pairs in 148 repositories without agents"
peerReviewed: true
strength: moderate
theme: work
stance: "null"
domain: [coding, work]
finding: "Coding agents did not reduce developers' own effort; testing rose slightly and PR descriptions grew longer. Faster, more permissive reviews also appeared in repositories without agents."
reviewed: false
aiChecked: "2026-12"
notes:
  - kind: limitation
    text: "Observational GitHub data (AIDev dataset). Measures traces like PR length and review timing, not skill or understanding."
  - kind: limitation
    text: "Adoption is a repository event: the first agent-authored pull request. It does not show which developers used agents. Window is 7 months before and after. Short \"emerging results\" paper."
  - kind: challenge
    text: "Tests automation complacency directly and finds little sign of it, unlike lab studies of agent oversight."
---

## What they did

The authors tracked 11 coding, testing and review metrics for developers before and after the first agent-authored pull request in their repository, from agents such as GitHub Copilot and Claude Code. They compared them with developers in repositories without agent activity.

## What they found

The one large agent-linked effect was longer pull request descriptions (up 76.8%). All three testing measures improved slightly, also against controls. Coding effort stayed stable. Reviews became faster, less detailed and more permissive, but the same trend appeared in control repositories, so the authors attribute it to wider changes, not agent adoption.

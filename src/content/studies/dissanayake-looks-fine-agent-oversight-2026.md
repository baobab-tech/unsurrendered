---
title: "Looks Fine to Me: Understanding Oversight in Agentic Interactions"
shortTitle: "Missing silent agent bugs"
authors: "Dissanayake et al."
institution: "National University of Singapore, MIT Media Lab"
year: 2026
url: "https://arxiv.org/abs/2610.27801"
design: "Formative study plus within-subjects lab experiment; agent gave correct output, silent defects, or visible failures"
sample: "12 (formative) and 36 (main study) young adults"
peerReviewed: false
strength: preliminary
theme: judgement
stance: harm
domain: [coding]
finding: "People supervising a coding agent missed most silent defects while rating their confidence high; a visible failure just before seemed to make them more careful."
reviewed: false
aiChecked: "2026-12"
notes:
  - kind: limitation
    text: "arXiv preprint (October 2026), not yet peer reviewed. Short Python tasks with seeded defects and a small, young sample."
  - kind: limitation
    text: "The visible-failure comparison rests on 6 people in one group (1 of 11 defects caught vs 12 of 24, p = .046). The authors call it suggestive."
---

## What they did

Participants did short Python tasks with a coding agent. Some agent outputs were correct, some had silent defects, and some failed visibly. Researchers logged behaviour, gaze and physiology, and asked about confidence.

## What they found

Only 28% resolved a silent defect in the first round, rising to 51% in the second. In 79% of missed silent defects, people rated their confidence 4 or 5 out of 5. Right after a visible failure, 50% caught the next silent defect, versus 9% when a correct task came between. More skilled programmers caught more, and catching defects took about twice as long.

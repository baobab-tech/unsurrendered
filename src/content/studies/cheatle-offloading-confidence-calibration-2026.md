---
title: "Accurate but Not Confident or Confident but Not Accurate? Cognitive Offloading Impairs Confidence Calibration in Human-AI Teams"
shortTitle: "Offloading and calibration"
authors: "Cheatle & Banks"
institution: "University of Surrey"
year: 2026
models: ["GPT-4o (temperature 0.2)"]
ages: person
url: "https://escholarship.org/uc/item/2019k2kh"
design: "Online experiment, 4 groups: no support, memory aid, GPT-4o judgement support, or both; 8 medical diagnosis vignettes each"
sample: "106 adults on Prolific after exclusions (153 recruited); 23–28 per group"
peerReviewed: true
strength: preliminary
theme: metacognition
stance: harm
domain: [decisions]
finding: "People who leaned on AI for decisions judged their own accuracy worse; those offloading judgement tended to be overconfident, those offloading memory and judgement tended to be underconfident."
reviewed: false
aiChecked: "2026-12"
notes:
  - kind: update
    text: "Checked against the full paper in the CogSci 2026 proceedings. The same title also appeared as a CHI 2026 extended abstract."
    source: { label: "CHI 2026 extended abstract", url: "https://doi.org/10.1145/3772363.3798384" }
  - kind: limitation
    text: "Small groups (23–28 people) of lay participants judging written medical cases, 8 cases each."
  - kind: limitation
    text: "The authors say their explanations (disengagement, feeding the AI confirming cues) are speculative and were not measured directly."
  - kind: limitation
    text: "The one significant test is that calibration differed across groups (F(3,102) = 3.02, p = .033), with the unaided group best calibrated. The over- and underconfidence directions are group means (+.06 and −.12, SD about .25) that were not tested against zero or against each other."
---

## What they did

Participants read medical case descriptions page by page and chose a diagnosis. One group had no help. One could save chosen facts to see again at the end (memory support). One recalled facts from memory and sent them with a first guess to GPT-4o, which ranked likely diagnoses (judgement support). One got both: their saved facts went to GPT-4o. After each case they rated their confidence.

## What they found

Accuracy was similar across groups overall. On hard cases, the group with both kinds of support was most accurate (56% vs 32% unaided). Unaided participants had the best match between confidence and accuracy. Handing over judgement made people overconfident. Handing over both memory and judgement made them underconfident: more accurate, but not more sure. Final answers matched the AI's top suggestion in 90% of cases, often because people already agreed with it before seeing it.

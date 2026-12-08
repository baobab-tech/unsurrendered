---
title: "The Impact of Google AI Overviews on Publisher Traffic and User Experience: Evidence from a Field Experiment"
shortTitle: "AI Overviews cut clicks"
authors: "Agarwal & Sen"
institution: "Indian School of Business, Carnegie Mellon University"
year: 2026
fieldwork: "2026-01"
models: ["Google AI Overviews", "Google AI Mode (Gemini)"]
ages: person
url: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6513059"
design: "Preregistered randomized field experiment via Chrome extension: normal Google (AI Overviews shown) vs. Overviews hidden vs. redirect to AI Mode, 2 weeks"
sample: "1,065 US desktop Chrome users from Prolific (396 control, 374 Overviews hidden, 295 AI Mode)"
peerReviewed: false
strength: preliminary
theme: offloading
stance: harm
domain: [learning]
finding: "On searches where it appeared, Google's AI Overview cut clicks to outside websites by about 40% and raised zero-click searches by about a third, with no gain in user satisfaction."
reviewed: false
aiChecked: "2026-12"
notes:
  - kind: limitation
    text: "SSRN working paper (version dated July 2026), not peer reviewed. Measures clicks and satisfaction, not what people learned."
  - kind: limitation
    text: "The authors treat the AI Mode arm as exploratory because far more of its users dropped out. They also say the null result for ad clicks has little power, and time-on-site results only cover people who clicked."
  - kind: limitation
    text: "The harm shown is to traffic and publishers: fewer clicks to outside sites. The study does not show harm to what users know."
  - kind: update
    text: "First randomized test of the pattern Pew observed in 2025 browsing data."
    source: { label: "Pew 2025", url: "https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/" }
---

## What they did

A Chrome extension randomly assigned participants to normal Google search, Google with AI Overviews removed, or redirection to Google's AI Mode. Participants searched as usual for two weeks between January and February 2026 while the extension logged searches and clicks. An end-of-study survey asked about satisfaction and ease of finding information.

## What they found

Overviews appeared on about 41% of searches. On those searches, people clicked 0.37 outside links per search with the overview and 0.62 without it, a 39.8% drop. Zero-click searches rose by 34.5%. Only 7.1% of outside clicks came from links cited inside the overview. Search volume, ad clicks, time on the visited sites, satisfaction and perceived quality were about the same with and without overviews. The effect was concentrated when the overview sat at the top of the page. In the exploratory AI Mode arm, clicks fell further and satisfaction was lower.

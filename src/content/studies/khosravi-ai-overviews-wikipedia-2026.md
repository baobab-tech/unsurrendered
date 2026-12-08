---
title: "Impact of AI Search Summaries on Website Traffic: Evidence from Google AI Overviews and Wikipedia"
shortTitle: "AI Overviews and Wikipedia"
authors: "Khosravi & Yoganarasimhan"
institution: "University of Washington"
year: 2026
fieldwork: "2023-12"
models: ["Google AI Overviews"]
ages: person
url: "https://arxiv.org/abs/2602.18455"
design: "Difference-in-differences using staggered AI Overviews rollout; English vs. German and French Wikipedia articles"
sample: "About 500,000 English–German and 531,000 English–French matched article pairs, monthly search referrals Dec 2023–Dec 2024"
peerReviewed: false
strength: preliminary
theme: offloading
stance: harm
domain: [learning]
finding: "Default AI Overviews cut search traffic to English Wikipedia articles by about 5%, compared with the same articles in German and French."
reviewed: false
aiChecked: "2026-12"
versions:
  - label: "v7"
    date: "2026-10"
    sample: "499,927 English–German and 530,873 English–French matched article pairs, monthly search referrals Dec 2023–Dec 2024"
    claim: "Default AI Overviews cut search referrals to English Wikipedia by 5.45% against German and 4.82% against French. Same headline figures since v5 (August 2026)."
    url: "https://arxiv.org/abs/2602.18455v7"
  - label: "v1"
    date: "2026-02"
    sample: "161,382 article-language pairs (52,262 English articles matched to Hindi, Indonesian, Japanese and Portuguese), daily pageviews Oct 2023–Aug 2024"
    claim: "AI Overviews cut total daily traffic to English Wikipedia articles by about 15%, most for culture articles and least for STEM. v3 and v4 kept the same abstract; v2 withdrew the paper to rebuild the sample."
    url: "https://arxiv.org/abs/2602.18455v1"
notes:
  - kind: limitation
    text: "arXiv preprint with seven versions (v2 withdrawn). The first compared total daily pageviews against Hindi, Indonesian, Japanese and Portuguese and reported about 15%. The latest (v7, October 2026) uses external-search referrals and reports 5.45% and 4.82%. The referral data cannot separate Google from other search engines. It counts referrals, not learning: the harm shown is to traffic, not to what readers know."
---

## What they did

Google rolled out AI Overviews in English before other languages. The authors compared search referrals to English Wikipedia articles with referrals to the same articles in German and French, before and after rollout.

## What they found

Default AI Overviews reduced search traffic to English Wikipedia by 5.45% relative to German and 4.82% relative to French. The authors conclude that answer boxes redirect attention away from the sources they draw on.

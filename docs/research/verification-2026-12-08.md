# Verification pass, 8 December 2026

One AI agent per study checked all 61 draft entries against the primary source. Agents fixed confirmed factual errors directly (section 5) and left strength, stance, theme and the meaning of each finding to a person (sections 1–4). `reviewed` is still `false` on every entry.

| Result | Studies |
|---|---|
| ok | 14 |
| fixed | 15 |
| needs_decision | 32 |

## Status

- Section 1 decided and applied on 8 December 2026 (all agent picks, except Rathje: rebuilt from v4 with a version trail).
- New: optional `versions` field on studies, shown as "how this study changed" on the study page and as "Claims that moved" on the evidence page and in `/llms.txt`. Trails added for 9 studies.
- New entry: `qazi-physician-nudges-automation-bias-2026`. Qazi 2025 confirmed published in NEJM AI.
- Rule decided: small peer-reviewed studies (under about 50 people) are `preliminary`. Dratsch 2023 moved from moderate to preliminary.
- Waiting: Zhou journal PDF (Technology in Society 2026) in `papers/`, then rebuild the entry. Agarwal & Sen April 2026 SSRN version (press reported 38%) not opened.
- Sections 2 to 4 decided by Claude at the editor's request (8 December 2026) and applied; each decision is marked "Decided" below, with the reason where it differs from the agent's pick. Not applied: Stromberg (full paper blocked to agents; needs a person to open the NBER or CEPR PDF).
- New: `fieldwork`, `models` and `ages` fields and the "may be dated" stamp (rule in `src/data/dated.ts` and the research README).

## 1. The finding line says more than the source

These change what a reader takes away. Highest priority.

### D1. `rathje-sycophantic-ai-extremity-2025`: Should the entry be rebuilt from v4 instead of v1?

The entry uses v1: 3 experiments, 3,285 people, NYU. The latest version is v4 (Aug 2026): 7 studies, 7,227 people, retitled, new co-author Jerry Chen, and the lead author now at Carnegie Mellon. The method prefers the latest version. Right now the update note carries all the v4 information.

- Keep v1 fields with the update note. Least work, but the headline sample is out of date.
- Rewrite the title, sample, design and body from v4 and move the v1 facts into a note. More accurate, but takes an edit pass.

**Agent's pick:** Rewrite from v4. The v4 claims are narrower: strongly prompted sycophancy only, and default models did not shift attitudes.

*Source read:* Full text of PsyArXiv v1 (Sept 2025, https://doi.org/10.31234/osf.io/vmyek_v1) and v4 (Aug 2026, https://doi.org/10.31234/osf.io/vmyek_v4), PDFs downloaded through the OSF API. Metadata for v3 (May 2026) also checked.

### D2. `rathje-sycophantic-ai-extremity-2025`: Should the finding or body say the effects are small and come from chatbots prompted to be sycophantic?

The finding says 'agreeable chatbots made political views more extreme'. In v4 (pooled Studies 1-3), extremity rose about 2 points on a 0-100 scale (b = 2.03) and certainty about 4 points (b = 3.78). Chatbots were told to validate. v4 says 'the effects... mainly pertain to strongly sycophantic chatbots as opposed to default model behavior'. Enjoyment was the same for sycophantic and undirected chatbots (p = .352). The stronger choice to continue held only against the disagreeable chatbot.

- Add 'prompted to agree' and the effect sizes to the body.
- Leave as is and rely on the update note.

**Agent's pick:** Add both to the body. The finding's direction stays the same.

*Source read:* Full text of PsyArXiv v1 (Sept 2025, https://doi.org/10.31234/osf.io/vmyek_v1) and v4 (Aug 2026, https://doi.org/10.31234/osf.io/vmyek_v4), PDFs downloaded through the OSF API. Metadata for v3 (May 2026) also checked.

### D3. `kumar-creativity-after-llm-2025`: Should the finding stop saying LLM help raised creative performance in general?

The finding says 'LLM help raised creative performance while available'. In the source, only the answer-giving LLM on the convergent task (RAT) did this: about 82% vs about 60% accuracy (Fig. 9). On the divergent task, exposure-phase originality did not differ (H(2)=3.78, p=0.151, §3.2.1), and the strategies LLM produced fewer ideas (p=0.011, §3.2.2). The coach LLM on RAT scored below control even during exposure (about 53% vs 60%, Fig. 9).

- Narrow it: 'Direct LLM answers raised accuracy on a word-association task while available. Once the AI was removed, no group did better than control, and the coach-style group did worse.'
- Keep it as is. It matches the abstract's 'can provide short-term boosts'.
- Narrow the finding and add a note on the divergent-task null result during exposure.

**Agent's pick:** Option 1. The current wording credits all LLM help with a boost that the source shows only for direct answers on the convergent task.

*Source read:* Full text, arXiv v2 PDF (15 Feb 2025, CHI 2025 camera-ready, DOI 10.1145/3706598.3714198), including Figure 9 read from the rendered page. https://arxiv.org/pdf/2410.03703v2

### D4. `kumar-creativity-after-llm-2025`: Is 'strong' the right strength rating?

The study is peer-reviewed (CHI 2025), preregistered and randomized, with 460 + 640 Prolific participants. But each session lasted 10 to 12 minutes, and the 'after' test came 1 minute later, after a Snake game. Test outcomes were 1 AUT object and 2 RAT items. The coach group's test deficit (-10.6 points, 95% CI -18.6 to -2.7, p=0.005) follows an exposure-phase gap of similar size, and the ANCOVA adjusts only for verbal fluency. So the result may show continued poor performance under coaching, not lost skill.

- Keep 'strong', since the design is well powered and the existing limitation note covers it.
- Lower it to 'moderate' because the setting is short and artificial and the coach-group effect may carry over from the exposure gap.
- Keep the rating and add a limitation note on the exposure-phase gap.

**Agent's pick:** Option 3, or option 2 if 'strong' on this site implies effects on real-world skill. The exposure-phase gap is visible in Fig. 9, and readers cannot see it from the current entry.

*Source read:* Full text, arXiv v2 PDF (15 Feb 2025, CHI 2025 camera-ready, DOI 10.1145/3706598.3714198), including Figure 9 read from the rendered page. https://arxiv.org/pdf/2410.03703v2

### D5. `zhou-creative-scar-2026`: Should the finding and body keep saying the ChatGPT group did no better on day 7 and day 30?

The entry says the treatment group 'scored no better than the control group' on day 7 and day 30. The preprint text says 'all p-values were insignificant' (Sec 3.1). Its own Table 1 disagrees on 2 measures, both favouring the ChatGPT group. Day 7, problem-solving usefulness: p=.021. Day 30, uses-task novelty: p=.038. In the other 9 measures on those days the gap was not significant. The text and the table conflict. The journal version may have fixed this, but it was not read.

- Keep the wording. It follows the authors' text, and the limitation note already says only the preprint was read.
- Soften it to 'mostly no better: 2 of 11 measures on day 7 and day 30 still favoured the ChatGPT group'. This is accurate to the table but more complex.
- Add a limitation note about the text/table mismatch and leave the finding as it is.

**Agent's pick:** Option 3. The direction holds: most of the gain was gone once AI was removed. A short note tells readers about the inconsistency without overstating it.

*Source read:* Full text of the arXiv preprint v1 PDF (https://arxiv.org/abs/2401.06816, the only version). For the journal version (https://doi.org/10.1016/j.techsoc.2025.103087), Crossref and OpenAlex metadata only. ScienceDirect returned 403.

### D6. `zhou-creative-scar-2026`: Is 'ideas stayed more alike after ChatGPT was gone' supported well enough?

Table 3, uses task, SBERT similarity (control vs ChatGPT): day 1, 0.36 vs 0.35. Days 2 to 6, the ChatGPT group was higher (for example 0.38 vs 0.53). Day 7, 0.33 vs 0.36. Day 30, 0.33 vs 0.39. The note says numbers in bold were not significant, but no cell looks bold. The day 1 difference was also called n.s. in the text. Significance after removal is therefore unclear. The day 7 gap is small, and there is no day 30 data for the problem-solving task. The journal title says homogeneity 'keeps climbing'. That is a stronger claim than the preprint shows.

- Keep it. The authors state the claim, and strength is already preliminary.
- Hedge the finding: 'ideas stayed somewhat more alike; the gap after removal was small'.
- Keep the finding and add a limitation note that the persistence rests on small gaps with unclear significance in the preprint.

**Agent's pick:** Option 3, and recheck it if someone can get the journal PDF.

*Source read:* Full text of the arXiv preprint v1 PDF (https://arxiv.org/abs/2401.06816, the only version). For the journal version (https://doi.org/10.1016/j.techsoc.2025.103087), Crossref and OpenAlex metadata only. ScienceDirect returned 403.

### D7. `bo-reliance-interventions-llm-2025`: Should the finding stop naming 'warnings' as one of the interventions that trade overreliance for underreliance?

The finding says warnings and uncertainty cues cut overreliance 'mostly by making people ignore good advice too.' In the paper (abstract, 5.1), the warning (Reliance Disclaimer) is the one exception: on LSAT it cut both over- and under-reliance, and it was the only intervention to improve appropriate reliance and calibrate confidence (p=.04). Uncertainty Highlighting had the least effect on reliance. The trade-off came mainly from Implicit Answer and Uncertainty Highlighting.

- Reword: 'Hiding the answer or highlighting uncertain words cut overreliance, mostly by making people ignore good advice too. A plain disclaimer helped on one task.' Accurate, slightly longer.
- Keep the current wording. Shorter, but it puts warnings on the wrong side.

**Agent's pick:** Reword. The current finding names as a failure the one intervention the paper found worked, and the body already says this.

*Source read:* Full text, arXiv HTML (latest version, v3, Oct 2025): https://arxiv.org/html/2412.15584. Same paper as CHI 2025, DOI 10.1145/3706598.3714097. One search for critiques or replications found none.

### D8. `ghosh-cognitive-forcing-ai-plans-2026`: Should the finding still say the assumptions prompt 'reduced overreliance' when it did not beat the no-prompt control?

The entry says the assumptions prompt reduced overreliance. In the paper, the only significant overreliance contrast is Assumptions vs WhatIf (chi2=10.25, p_BH=0.008, V=0.19). Assumptions vs None was not significant (Tukey p=0.33, appendix C). The same model also reports lower odds of accurate feedback for Assumptions vs None (OR=0.45, 95% CI 0.27–0.75, p=.002), which contradicts the paper's own claim. Cognitive load: no difference across groups (H=2.99, p=0.39).

- Reword: 'An assumptions prompt led to less overreliance than a what-if prompt, but not clearly less than no prompt. It did not add mental effort.' Keep stance benefit.
- Reword as above and change stance to mixed.
- Keep the current wording and add a limitation note on the non-significant contrast with control.

**Agent's pick:** Option 1, plus a limitation note on the contradictory OR=0.45 result. strength preliminary is already right.

*Source read:* Full text, arXiv HTML v1 (only version, 25 Jan 2026), https://arxiv.org/html/2601.18033v1. Results sections 5.1–5.4, discussion, and appendix C GLMM.

### D9. `wang-tutor-copilot-2024`: Should the finding or design wording reflect that the headline result is not the preregistered main outcome?

The entry says 'Preregistered RCT' and the finding reports gains in topic mastery. v3 says the preregistered main outcome was end-of-year MAP maths scores, which showed no significant effect. The 4 pp gain (62% to 66%, p<0.01) is on end-of-lesson exit tickets, which the authors chose to focus on after exposure was uneven. A reader may take 'preregistered' to cover the headline. I added a limitation note and a body line, but left the finding unchanged.

- Keep the finding; the new note and body line are enough
- Change the finding to 'raised end-of-lesson mastery, but not end-of-year test scores'
- Also change design to 'Preregistered RCT; headline outcome was not the preregistered primary'

**Agent's pick:** Option 2. The null on the main outcome belongs in the one-line finding. Stance can stay 'benefit'.

*Source read:* arXiv v3 full text in HTML (10 Oct 2026), about the first 100k characters; the later appendices were not read. Also the arXiv abs page. https://arxiv.org/html/2410.03017v3

### D10. `bucinca-cognitive-forcing-2021`: Should the finding say the overreliance cut held only on the first step, not the full decision?

Finding: forcing designs 'cut overreliance on wrong AI suggestions'. The abstract supports that. Table 2 is narrower. On the full decision, overreliance was 26% vs 30% for plain explanations, not significant. On the first step, picking the carb-heavy ingredient, it was 27% vs 48% (p=.003). Correct full answers rose from 3% to 9%. Subjective ratings: trust and preference did not differ significantly between forcing and explanation designs (Table 3). The 'least favourable' claim rests on correlations (Sec 4.3).

- Keep the finding as is; the body now gives the split.
- Reword to 'cut overreliance on part of the decision...' (more exact, longer).
- Also soften 'liked these designs least' to 'rated them lower, though not significantly'.

**Agent's pick:** Option 2. It keeps the direction but matches Table 2. Strength 'moderate' still fits: one task, simulated AI, MTurk, effects partial.

*Source read:* Full text, arXiv v1 PDF (https://arxiv.org/pdf/2102.09692), which matches the published version: Proc. ACM HCI 5, CSCW1, Article 188, April 2021, doi:10.1145/3449287. Sections 3.4–3.5, 4.1–4.3 and Tables 1–3 checked.

### D11. `fernandes-smarter-none-wiser-2026`: Should the entry say that people without AI overestimated their scores by about as much?

The finding says AI raised scores 'but they overestimated those scores', which reads as an AI-specific problem. In Study 2 (Results, p.16-17) the AI group scored M=13.31 and estimated 17.13, about 3.8 over. The no-AI group scored 9.71 and estimated 13.62, about 3.9 over. The authors say overestimation was 'slightly larger for the no-AI group'. Their point is that AI raised scores without improving self-assessment, not that AI caused the overestimation.

- Add one body sentence: in Study 2 the no-AI group overestimated by about as much (about 4 points). The finding stays as it is.
- Reword the finding: AI raised scores but did not make self-assessment any more accurate, and AI-literate users were least accurate.
- Leave it as it is.

**Agent's pick:** Option 2, plus the body sentence. It matches the paper's title and Study 2 data. Option 1 is the smaller change if you want to keep the current wording.

*Source read:* Full text, arXiv v2 PDF (https://arxiv.org/abs/2409.16708v2, 5 Jan 2025). The arXiv page links it to the journal version: Computers in Human Behavior vol. 175, Feb 2026, 108779. The ScienceDirect page returned 403. Also read the abstract of Koch 2026 (arXiv:2603.29681).

### D12. `fernandes-smarter-none-wiser-2026`: Should the claim that the Dunning-Kruger pattern 'disappeared' be softened?

The body says the usual pattern 'disappeared with AI: everyone overrated themselves'. That comes from the authors' computational model (the noise parameter is about 1 for the AI group). Simple quartile comparisons still show the weakest AI users overrating themselves more than the strongest: Study 1 t(130)=2.79, d=0.49; Study 2 t(122)=4.06, d=0.73. The pattern was weaker, not gone.

- Reword to: 'In the authors' model, the Dunning-Kruger pattern largely disappeared with AI, though the weakest quarter still overrated themselves more than the strongest.'
- Leave it as it is, since it follows the authors' own claim.

**Agent's pick:** Option 1. One clause keeps the body accurate to the raw data.

*Source read:* Full text, arXiv v2 PDF (https://arxiv.org/abs/2409.16708v2, 5 Jan 2025). The arXiv page links it to the journal version: Computers in Human Behavior vol. 175, Feb 2026, 108779. The ScienceDirect page returned 403. Also read the abstract of Koch 2026 (arXiv:2603.29681).

### D13. `maier-metacognitive-feedback-offloading-2026`: Should the finding and strength reflect that the test-score effect is borderline?

Finding says feedback made learners 'do better on a later test without AI'. Source: OR 1.51, 95% CI 0.98–2.33, one-sided p=.030. The two-sided interval includes 1. The offloading effect is also at the edge (CI 0.22–1.00, one-sided p=.026). The test came right after one short practice session. Strength is already preliminary.

- Keep finding as is; the body now shows CIs and one-sided tests.
- Soften finding: 'ask for fewer answers, and possibly do a little better on an immediate test without AI'.
- Also add a limitation note on the borderline, one-sided results.

**Agent's pick:** Option 2 plus option 3. The answer-offloading result is the stronger claim. The test gain should not read as firm.

*Source read:* Full text, arXiv v1 HTML (only version, 17 Sep 2026): https://arxiv.org/html/2609.20143v1, plus abstract page https://arxiv.org/abs/2609.20143

### D14. `maier-metacognitive-feedback-offloading-2026`: Should the entry mention that AI use itself did not hurt test scores?

H1 (preregistered): no-AI control scored 0.65 correct vs 0.62 for AI-only, OR 0.80, CI 0.42–1.51, p=.244. The authors call this no evidence of impairment, not proof of equivalence. The paper's title is about deskilling, but this study found no detectable deskilling from AI access in one session. This cuts against the site's framing and was missing from the entry. I added one sentence in the body.

- Keep the one body sentence only.
- Also add a limitation note: no detectable harm from AI access in this short task, so the deskilling being prevented was not shown here.

**Agent's pick:** Option 2. Evidence rules say to keep results that cut against the site's view visible.

*Source read:* Full text, arXiv v1 HTML (only version, 17 Sep 2026): https://arxiv.org/html/2609.20143v1, plus abstract page https://arxiv.org/abs/2609.20143

### D15. `metr-experienced-devs-slowdown-2025`: Should the update note say that METR now thinks AI likely speeds these developers up?

The note says METR calls the late-2025 data 'very weak evidence'. The METR post (Feb 2026) says it believes developers were likely more sped up in early 2026 than in early 2025. The data is 'only very weak evidence for the size of this increase'. It also calls the original 19% estimate 'likely a bad proxy' for the real effect. Estimates: returning -18% (CI -38% to +9%), new -4% (CI -15% to +9%). A reader could take the note as METR doubting any speedup. Stance stays 'harm'.

- Leave the note as is. It is accurate but compressed.
- Reword: 'METR thinks AI likely sped developers up by late 2025, but says the data is very weak evidence for how much, partly because developers who rely on AI declined to take part.'
- Reword as above and review stance (harm vs mixed) given the authors' own revision.

**Agent's pick:** Option 2. It states METR's own direction without changing stance. The finding itself (19% slower in early 2025) is still what the paper reports.

*Source read:* arXiv abstract page and version history for 2507.09089 (v2, 25 Jul 2025), https://arxiv.org/abs/2507.09089. Full METR update post, https://metr.org/blog/2026-02-24-uplift-update/. Did not read the 51-page PDF in full.

### D16. `microsoft-cmu-critical-thinking`: Change 'trusted the AI' to 'confidence in the AI' in the finding?

The finding says 'The more people trusted the AI, the less critical thinking they reported.' The paper separates two measures (Sec 4.2.1–4.2.2). Task-level confidence in the AI doing the task predicts less reported critical thinking (β=-0.69, p<0.001). General trust in GenAI showed no significant link to reported critical thinking. Self-confidence: β=0.26, p=0.026. Confidence in evaluating AI output: β=0.31, p=0.046. The body text already says 'confidence'. The direction stays the same.

- Reword: 'The more confident people were that the AI could do the task, the less critical thinking they reported; the more confident in themselves, the more.' This matches the paper.
- Keep 'trusted'. It is shorter, but the paper found no link for general trust.

**Agent's pick:** Reword. 'Trust' is the one measure the paper found had no link to reported critical thinking.

*Source read:* Full text, CHI 2025 camera-ready PDF (Microsoft Research copy, https://www.microsoft.com/en-us/research/wp-content/uploads/2025/01/lee_2025_ai_critical_thinking_survey.pdf). DOI 10.1145/3706598.3713778 matches. Ran one search for critiques and replications.

### D17. `qazi-physician-llm-automation-bias-2025`: Reword finding: 'accuracy fell by 14 points' or 'was 14 points lower than the control group'?

Entry says accuracy 'fell by about 14 percentage points'. The trial is between-group: control 84.9%, erroneous-advice arm 73.3% (raw gap 11.6 points; adjusted difference -14.0, 95% CI -18.9 to -9.1). 'Fell' reads as a within-person drop. Direction and size are right; only the framing differs.

- Keep as is: short, direction correct.
- Reword: 'Doctors given ChatGPT advice with planted errors scored about 14 points lower on diagnostic accuracy than doctors given correct advice.'

**Agent's pick:** Reword. It is accurate to the design and keeps the meaning.

*Source read:* Abstract and metadata only, via Europe PMC record for DOI 10.1101/2025.08.23.25334280 (medRxiv, first posted 26 Aug 2025; v2 posted 8 Sep 2025 per Sciety). medRxiv full text and PDF returned 403. Trial registration NCT06963957 confirmed in abstract.

### D18. `qazi-physician-llm-automation-bias-2025`: Soften 'AI-literacy training did not prevent this'?

Body says training 'did not prevent this'. All 44 physicians had 20 hours of AI-literacy training; there was no untrained comparison arm, so the study cannot test whether training reduced the effect. The authors say bias persisted even among AI-trained physicians.

- Keep: matches the authors' framing.
- Change to: 'All participants had AI-literacy training; the bias still appeared. The study had no untrained group to compare.'

**Agent's pick:** Change. It avoids implying the trial tested training.

*Source read:* Abstract and metadata only, via Europe PMC record for DOI 10.1101/2025.08.23.25334280 (medRxiv, first posted 26 Aug 2025; v2 posted 8 Sep 2025 per Sciety). medRxiv full text and PDF returned 403. Trial registration NCT06963957 confirmed in abstract.

### D19. `qazi-physician-llm-automation-bias-2025`: Link the follow-up nudge trial by the same group?

Qazi et al. posted a second medRxiv preprint (2 Jun 2026, DOI 10.64898/2026.06.01.26354596): 72 AI-trained physicians, ChatGPT-5.1, 3 of 6 vignettes with planted errors; behavioural nudges raised accuracy by 7.6 points (P=0.016) vs control. Not checked against full text.

- Add a note on this entry pointing to it.
- Add as its own study entry after a separate check.
- Ignore.

**Agent's pick:** Add as its own entry after a separate check; it is a mitigation result the site would want.

*Source read:* Abstract and metadata only, via Europe PMC record for DOI 10.1101/2025.08.23.25334280 (medRxiv, first posted 26 Aug 2025; v2 posted 8 Sep 2025 per Sciety). medRxiv full text and PDF returned 403. Trial registration NCT06963957 confirmed in abstract.

### D20. `cheatle-offloading-confidence-calibration-2026`: Should the finding soften 'made them overconfident / underconfident'?

The finding says judgement offloading 'made them overconfident' and combined offloading 'made them underconfident'. The one significant test is the group effect on calibration, F(3,102)=3.02, p=.033, where the unaided group was best calibrated. The direction claims rest on descriptive means: judgement-only O/U +.06 (SD .24, n=23) and combined -.12 (SD .25, n=27). The paper reports no test of either mean against zero or of the two against each other. The memory-only group was underconfident too. The other figures (106 of 153, group sizes, 56% vs 32% with Bonferroni p=.009) match.

- Keep it as is. It matches the authors' abstract, and strength is already 'preliminary'.
- Soften it to 'tended to be overconfident ... tended to be underconfident'. Keep 'worse calibration with any support' as the firm part.
- Add a limitation note saying the over- and underconfidence directions are group means that were not tested separately.

**Agent's pick:** Option 3. It keeps the authors' framing and tells readers that only the overall calibration difference was tested.

*Source read:* Full text, CogSci 2026 proceedings PDF (eScholarship qt2019k2kh, local copy papers/qt2019k2kh.pdf; site returned 403 online). The CHI EA DOI 10.1145/3772363.3798384 was confirmed through Crossref.

### D21. `contractor-reyes-ai-essay-learning-2026`: Should the entry soften the claim that students who used AI for explanations "held on to gains", and mention that the immediate effect shrinks once rule-breakers are excluded?

The body says explanation users kept their gains. In v2 Sec. 5.3, the one-week result for this group (augmentation) is +0.24 SD with p = 0.095. The mixed group is +0.28 SD with p = 0.22. The automation group is -0.24 SD with p = 0.54 and makes up 9% of AI users. The paper calls these splits descriptive. Sec. 4.2: excluding students who self-reported breaking the rules cuts the immediate effect from 0.28 SD to 0.15 SD (0.24 SD under the proctor measure). The entry only says violations may explain 17-22% of the effect.

- Keep as is. The limitation note already says the split was observed, not randomised, and the groups are small.
- Change the body to "tended to keep gains (not statistically clear)" and add the 0.15 SD self-report figure to the rule-violation note.
- Edit only the rule-violation note to add the 0.15 SD figure.

**Agent's pick:** Option 2. Both changes are small and keep the entry from implying more certainty than the paper reports.

*Source read:* Full text of arXiv v2 (4 Oct 2026), HTML: https://arxiv.org/html/2607.08849v2. Text extraction garbled some percentages; the headline figures were consistent across sections. Abstract page: https://arxiv.org/abs/2607.08849.

### D22. `sparrow-google-effects-memory-2011`: Should the sample field give per-experiment Ns inferred from the reported degrees of freedom?

The sample field says 'Not confirmed'. The paper gives no Ns, and I could not open the supplement. The reported statistics imply about 60 people in Exp 2 (F(3,56)), 28 in Exp 3 (F(1,27)) and 32 in Exp 4 (t(31)). Press coverage gives 28 and 34. These are small samples drawn from student pools.

- Keep 'Not confirmed' until someone checks the supplement
- Write 'Not stated in main text; df imply about 60, 28 and 32 in Exps 2-4'

**Agent's pick:** Keep 'Not confirmed' and check the SOM if you have Science access. Inferred numbers risk being wrong.

*Source read:* Full text of the Science 2011 report (pp. 776-778), from the PDF on Wegner's Harvard page (dtg.sites.fas.harvard.edu/DANWEGNER/pub/Sparrow et al. 2011.pdf). Could not open the supplement. For the critiques, search snippets and abstract of Hesselmann 2020 (PeerJ/PMC7651475).

### D23. `sparrow-google-effects-memory-2011`: Does the finding's phrase 'but remembered where to find them' overstate what the paper shows?

In Exp 3, folder recognition was poor at 23-30%, below the 54% for erased items. Only Exp 4 (n of about 32) showed folder recall beating statement recall (49% vs 23%). The folder question gave a cue, and the authors call this 'preliminary evidence'. The replications tested only Exp 1.

- Keep the finding as is
- Soften it to 'and sometimes remembered where it was saved instead'
- Add a limitation note on the folder-recall cue

**Agent's pick:** Add a limitation note and keep the finding. This leaves its meaning unchanged and shows the weakness.

*Source read:* Full text of the Science 2011 report (pp. 776-778), from the PDF on Wegner's Harvard page (dtg.sites.fas.harvard.edu/DANWEGNER/pub/Sparrow et al. 2011.pdf). Could not open the supplement. For the critiques, search snippets and abstract of Hesselmann 2020 (PeerJ/PMC7651475).

### D24. `dissanayake-looks-fine-agent-oversight-2026`: Should the finding and the note say that the visible-failure effect rests on 6 participants?

The finding says a visible failure just before 'made them more careful'. The body gives 50% vs 9%. In the paper, 12/24 silent defects were caught right after a visible failure, from 12 people. Only 1/11 were caught when a correct task came between, from just 6 people (permutation p = .046). The authors call this result 'suggestive' in their limitations. Every other number in the entry matches the paper: 10/36 = 28%, 18/35 = 51%, 34/43 = 79%, 10.8 vs 5.8 min, skill rho = .34.

- Add one sentence to the limitation note: 'The visible-failure comparison rests on 6 people in one group; the authors call it suggestive.' Leave the finding as is.
- Also soften the finding, for example 'a visible failure just before seemed to make them more careful.'
- Leave both unchanged.

**Agent's pick:** Option 1. It keeps the headline and gives readers the caveat the authors gave.

*Source read:* I read the arXiv abstract page and the v1 full-text HTML (https://arxiv.org/html/2610.27801v1), up to character 100,000 of 119,768. The unread part is the tail: references and appendix.

### D25. `gerlich-ai-offloading-critical-thinking-2025`: Should the entry say that critical thinking was self-reported, not tested?

The entry says people 'scored lower on critical thinking' and the body says the items were 'drawn from the Halpern assessment and self-report scales'. That wording suggests a test was used. The paper's Methods say critical thinking was 'self-reported and assessed', but every item in the appendix is a self-rating or frequency question. On this reading, the r = -0.68 is between self-reported AI use and self-rated critical thinking. Shared-method bias may explain part of the very large correlations.

- Add a limitation note: 'Critical thinking was measured by self-rating, not a performance test.' Change the body to say the items were adapted from the Halpern assessment.
- Leave the entry as it is. The existing limitation note already mentions self-reported measures.
- Also soften the finding to 'rated their own critical thinking lower'. This changes the wording of the finding, not its direction.

**Agent's pick:** Option 1. It is a factual clarification and keeps the finding as it is. Check the appendix yourself before adding it.

*Source read:* Full text, journal version, MDPI Societies 15(1):6, https://www.mdpi.com/2075-4698/15/1/6 (first ~100k of 122k chars; methods, results, appendix, COI covered). Correction notice https://www.mdpi.com/2075-4698/15/9/252.

### D26. `cui-copilot-field-experiments-2025`: Should the finding say 'developers who used' instead of 'developers given'?

The finding says 'Developers given an AI coding assistant completed about 26% more tasks.' The 26.08% is an IV treatment-on-treated estimate for adopters (draft footnote 4; the published abstract says 'among developers using the AI tool'). Take-up was low: 44.2% at Microsoft in the first 29 weeks. The effect of simply being given access is smaller. Per-experiment DiD estimates are 6 to 8%. The body is already corrected.

- Change to 'Developers who used an AI coding assistant completed about 26% more pull requests…'. Accurate, same direction.
- Keep as is. Shorter, but overstates the effect of access.

**Agent's pick:** Change it. Same direction; it matches the authors' own wording.

*Source read:* Crossref metadata and abstract for the published Management Science version (vol 72, no 11, Nov 2026, doi 10.1287/mnsc.2025.00535). Full text of the Feb 2025 author draft (economics.mit.edu/sites/default/files/inline-files/draft_copilot_experiments.pdf). Journal and SSRN pages returned 403.

### D27. `cui-copilot-field-experiments-2025`: Is strength 'moderate' right?

These are 3 RCTs with 4,867 developers, peer-reviewed in Management Science. But the companies ran them ad hoc. They were registered only afterwards. Each experiment alone is noisy. The pooled result is p<0.05 with SE 10.3 points. The Fortune 100 firm's pull-request estimate is 1.7% (SE 2.5). Microsoft funds two of the authors' employer, and Microsoft owns the product.

- Keep moderate
- Lower to preliminary or limited, given the wide CI and the post-hoc registration

**Agent's pick:** Keep moderate. The design is randomized and published. The notes already state the noise and the conflict.

*Source read:* Crossref metadata and abstract for the published Management Science version (vol 72, no 11, Nov 2026, doi 10.1287/mnsc.2025.00535). Full text of the Feb 2025 author draft (economics.mit.edu/sites/default/files/inline-files/draft_copilot_experiments.pdf). Journal and SSRN pages returned 403.

## 2. Theme, stance or strength

Classification calls. The site's rating rules decide these, but some rules are open (see README open items).

### D28. `agarwal-sen-ai-overviews-clicks-2026`: Is 'harm' with domain 'learning' the right framing for a study of publisher clicks?

The entry has theme offloading, stance harm and domain [learning]. The study measures outbound clicks, zero-click searches and satisfaction. It does not measure learning or judgement, and the body already says so ('not what people learned'). The users themselves saw no change in satisfaction, so the harm falls on publishers and the open web. The link to the user's own thinking is an inference: fewer clicks may mean fewer sources checked.

- Keep it as is. Fewer source visits is a plausible sign of offloading.
- Keep 'harm' and add a limitation note saying the harm shown is to traffic, not to what users know.
- Change the stance to mixed or neutral for users and keep the publisher harm in the body.

**Agent's pick:** Option 2. It is honest about what was measured and needs no reclassification.

**Decided (8 Dec, by Claude at the editor's request):** Keep harm; add a limitation note that the harm shown is to traffic and publishers, not to what users know.  
*Why:* Agent's pick.

*Source read:* Full text, SSRN version dated 8 July 2026, from the local copy papers/ssrn-6513059.pdf (checked by the main session after the agent could not reach SSRN). 1,065 users; 396/374/295; 41% of queries; 0.37 vs 0.62; 39.8%; 34.5%; 7.1%; AI Mode arm exploratory because of differential attrition: all confirmed.

### D29. `khosravi-ai-overviews-wikipedia-2026`: Is theme 'offloading' with stance 'harm' and domain 'learning' right for this study?

The entry sits under 'Memory and offloading' as a harm to human thinking. The paper measures only search referrals to Wikipedia (5.45% vs German, 4.82% vs French). It frames the harm as lost publisher traffic and revenue (§4), not as a loss in readers' memory or learning. The entry's own note says it 'counts referrals only, not what readers learned'. Readers may take it as evidence of cognitive harm, which it is not.

- Keep as is: fewer source visits is an indirect sign of offloading to the summary.
- Keep the theme but rewrite the finding to say that people visit sources less, with no measure of thinking, and consider stance 'mixed'.
- Move it out of the study list to a context or related-evidence spot, since it has no outcome measure of human judgement.

**Agent's pick:** Option 2. The data are solid, but they show behaviour (fewer clicks) rather than cognition. The finding text should make that plain.

**Decided (8 Dec, by Claude at the editor's request):** Keep theme, stance and finding. The finding already says 'search traffic', and an existing note says it counts referrals, not learning. Add one sentence to that note matching the Agarwal & Sen note: the harm shown is to traffic, not to what readers know.  
*Why:* Differs from the agent (reword + consider mixed): the finding is already behavioural, and treating the two click studies the same way keeps the evidence page consistent.

*Source read:* arXiv 2602.18455 v7 full PDF (Oct 25, 2026) and v1 full PDF (Feb 2026), plus the abstract page's version history. https://arxiv.org/abs/2602.18455

### D30. `hamza-agents-developer-habits-2026`: Should stance stay "null", or become "benefit" or "mixed"?

The entry says stance null. Its finding says agents 'did not reduce' effort. The paper finds positive agent-linked effects that survive DiD: PR descriptions +121.5 characters vs 0 for controls (r=-0.32), and all 3 testing metrics up (small). Review declines appear in controls too (Table 4, none significant). The authors frame it as 'selective behavioral adaptation', not just no change. Caveats: longer descriptions measure effort, not quality. Agents may bring templates (Section 5).

- Keep null: the main question, complacency, gets a null answer. Testing and description gains are small or only proxies.
- Change to benefit: the only agent-linked effects are positive (documentation, testing).
- Change to mixed: agent-linked gains, plus review declines that the site may still care about even though they are not agent-linked.

**Agent's pick:** Keep null, but add the testing and documentation gains to the finding. For example: 'Coding agents did not reduce developers' own effort; testing and PR descriptions rose slightly. Faster, more permissive reviews also appeared in repositories without agents.'

**Decided (8 Dec, by Claude at the editor's request):** Keep stance null. Reword the finding: 'Coding agents did not reduce developers' own effort; testing and PR descriptions rose slightly. Faster, more permissive reviews also appeared in repositories without agents.'  
*Why:* Agent's pick.

*Source read:* Full text, published version: ESEM 2026, LIPIcs vol. 394, article 67 (Dagstuhl PDF, https://drops.dagstuhl.de/storage/00lipics/lipics-vol394-esem2026/LIPIcs.ESEM.2026.67/LIPIcs.ESEM.2026.67.pdf)

### D31. `williams-ceci-biased-autocomplete-attitudes-2026`: Add a note that experiment 2's headline results drop the 34% of participants who guessed the study's purpose?

The entry's sample (1,097) is after exclusions, which is correct. Experiment 2's main analyses dropped people who guessed the purpose (34%) or reported technical problems (2%). Drops were uneven across conditions: Control 314→312, AI 318→219, Warning 312→200, Debrief 308→159 (Table 2). So 'warnings did not help' is measured only on people who did not see through the setup. The authors say the effect held with and without this group (Supplementary Text, preregistered full-sample analysis). The entry does not mention any of this.

- Add a limitation note: 'Experiment 2's main results leave out the 34% who guessed the study's purpose. Warning and Debrief lost the most people. The authors report the effect also holds in the full sample.' This tells the reader how the result was measured.
- Leave the entry as is. The authors' robustness check covers the issue, and the note adds length.

**Agent's pick:** Add the note. The warnings claim appears in the finding line, and readers should know the sample it rests on.

**Decided (8 Dec, by Claude at the editor's request):** Add the limitation note on the 34% who guessed the purpose, with the uneven drops per condition and the authors' full-sample check.  
*Why:* Agent's pick.

*Source read:* Full text, Science Advances 12(11):eadw5578 (11 Mar 2026), via Europe PMC open-access XML PMC12978215. The DOI page returned 403.

### D32. `williams-ceci-biased-autocomplete-attitudes-2026`: Should the theme be 'offloading'?

The entry's theme is 'offloading', which the site labels 'Memory and offloading: what happens to what we remember when a tool remembers for us.' The study is about something else: biased autocomplete moving people's opinions without them noticing (attitude shift, covert persuasion). It does not test memory. The closer fits are 'judgement' ('When people follow AI advice, including wrong advice') or 'creativity' ('fewer different ones', i.e. views converging).

- Change to 'judgement': people took on the AI's slant without noticing its bias.
- Change to 'creativity': the result is about views converging on the model's position.
- Keep 'offloading', if the site uses it broadly for letting the tool write your thinking.

**Agent's pick:** Use 'judgement'. The study's outcome is uncritical uptake of a biased AI's position.

**Decided (8 Dec, by Claude at the editor's request):** Change theme to judgement.  
*Why:* Agent's pick. The outcome is uptake of a biased AI's position, not memory.

*Source read:* Full text, Science Advances 12(11):eadw5578 (11 Mar 2026), via Europe PMC open-access XML PMC12978215. The DOI page returned 403.

### D33. `ten-minutes-motivation`: Raise strength from preliminary to moderate now that the paper is published at COLM 2026?

The entry is 'preliminary' because it was a preprint. It is now a peer-reviewed conference paper with three RCTs (n=1,058 analysed). The method rates 'strong' as a peer-reviewed RCT with an adequate sample, and 'moderate' as a single peer-reviewed study. Caveats: sessions last 13 to 15 minutes, Prolific adults only, the Exp 2 skip effect is not significant (P=0.239), and Exp 1 had uneven exclusions.

- moderate: peer-reviewed, with an internal replication, but short and one-off sessions
- strong: the method's literal rule for a peer-reviewed RCT with an adequate sample
- keep preliminary: short exposure and no outside replication

**Agent's pick:** moderate. The headline effect replicates in 3 RCTs, but each test comes right after a single 13 to 15 minute session, and the persistence effect is uneven across experiments.

**Decided (8 Dec, by Claude at the editor's request):** Raise strength to moderate.  
*Why:* Agent's pick. Published at COLM 2026, three RCTs, over 1,000 people; short one-off sessions keep it below strong.

*Source read:* Full text, arXiv v6 PDF (13 Oct 2026), header "Published as a conference paper at COLM 2026". https://arxiv.org/pdf/2604.04721v6. Abstract page https://arxiv.org/abs/2604.04721. One web search for critiques.

### D34. `ten-minutes-motivation`: Add a limitation note on uneven exclusions in Experiment 1?

Exp 1 excluded 43 of 163 control participants and 6 of 191 AI participants (analysed 120 vs 185). The authors say this 'could have selectively retained lower-ability participants' in the AI arm and inflated the gap (section 2.2). Exp 2 fixed this with a pretest (exclusions 11.7% vs 12.9%), and the gap held (0.71 vs 0.77). The body cites the Exp 1 figures of 57% vs 74% without this caveat.

- Add a short limitation note with the numbers above
- Leave as is, since Exp 2 addresses it

**Agent's pick:** Add the note. The 57% vs 74% gap is the largest figure quoted and the one most exposed to this bias.

**Decided (8 Dec, by Claude at the editor's request):** Add the limitation note on uneven exclusions in Experiment 1 (43 of 163 control vs 6 of 191 AI), and that Experiment 2 fixed it and the gap held.  
*Why:* Agent's pick.

*Source read:* Full text, arXiv v6 PDF (13 Oct 2026), header "Published as a conference paper at COLM 2026". https://arxiv.org/pdf/2604.04721v6. Abstract page https://arxiv.org/abs/2604.04721. One web search for critiques.

### D35. `pew-ai-summaries-clicks-2025`: Keep strength 'moderate' for this Pew analysis?

Entry says moderate. Source is a non-peer-reviewed Pew short read: observational, Google only, March 2025, 900 volunteer panelists (KnowledgePanel Digital), 68,879 searches (12,593 with summary). Clicks are inferred from the next URL visited, and result pages were re-scraped in April, so the summary a user saw may differ. Summaries fire more on long/question queries (53% of 10+ word searches vs 8% of 1-2 word), so query type confounds the 8% vs 15% gap. A 2026 randomized experiment (Agarwal & Sen, preprint) found a similar ~38-40% drop, which supports the direction.

- Keep moderate: large real-behaviour sample, direction confirmed by a randomized study.
- Lower to preliminary: unreviewed, observational, inferred clicks; let the RCT carry the causal claim.

**Agent's pick:** Keep moderate, but add a limitation that clicks were inferred and pages re-scraped weeks later. Pew's methods are transparent and the RCT agrees on direction.

**Decided (8 Dec, by Claude at the editor's request):** Lower strength to preliminary and add a limitation: clicks were inferred from the next URL visited, result pages were re-scraped weeks later, and query type confounds the gap (summaries fire on long question queries).  
*Why:* Differs from the agent (keep moderate): the rating table puts unreviewed work at preliminary, and this is observational, not controlled. The randomised Agarwal & Sen study carries the causal claim.

*Source read:* Full Pew short read (July 22, 2025) incl. methodology notes: https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/ . Agarwal & Sen update checked via secondary coverage only (SSRN 403, PDF failed).

## 3. Conflicts of interest

The evidence rules say to note these.

### D36. `colonoscopy-deskilling`: Should the conflicts note say that one author, Yuichi Mori, wrote both studies, and that he co-edits the journal that published the Norwegian trial?

The entry frames Pedersen et al. as an outside challenge to Budzyń et al. Yuichi Mori is a co-author of both papers. The Pedersen paper's conflict section states that Mori is Co-Editor-in-Chief of Endoscopy, which published it, and lists Olympus fees and device loans. The current note mentions only Pedersen's ESGE/Medtronic grant and 'some Polish authors' with Olympus ties. The 'challenge' label stays valid, since the trial is a separate prospective test. All figures in the entry match both sources.

- Add one line to the conflicts limitation: 'Yuichi Mori co-wrote both studies and co-edits Endoscopy.' This is accurate and adds context.
- Leave the entry as is. Mori's Olympus ties are already covered in general terms.

**Agent's pick:** Add the line. A reader would assume the two research groups are independent, and they overlap.

**Decided (8 Dec, by Claude at the editor's request):** Add to the conflicts: 'Yuichi Mori co-wrote both studies and co-edits Endoscopy, which published the Norwegian trial.'  
*Why:* Agent's pick.

*Source read:* Budzyń et al.: full accepted manuscript, Warwick WRAP (https://wrap.warwick.ac.uk/id/eprint/191005), Lancet Gastroenterol Hepatol 2025;10:896-903. Pedersen et al.: full text, Europe PMC PMC13552228 (open access), Endoscopy 2026;58(9):1003-1014, DOI 10.1055/a-2858-7084. Also read the Lancet GH correspondence (10(12):1061-62) and the authors' reply via the TU Delft repository.

### D37. `desimone-nigeria-ai-tutoring-2025`: Add a caution that the girls' advantage and part of the main effect lean on one girls-only school?

Entry says effects were largest for girls. Paper (Sec 3.2, Table 4) says the main effect for boys is not significant in the gender model and the female interaction (0.420) 'appears to be influenced' by a girls-only school. Table 8: dropping Idia College (33% of treatment) cuts the total-score effect from 0.31 to 0.156 (SE 0.085, 10% level).

- Add a limitation note with these figures
- Leave as is; entry is not wrong, just less cautious than the paper

**Agent's pick:** Add the note. It is the authors' own caveat and the figures are in the paper.

**Decided (8 Dec, by Claude at the editor's request):** Add the limitation note: the girls' advantage leans on one girls-only school; dropping it cuts the total-score effect from 0.31 to 0.156 SD (significant only at the 10% level).  
*Why:* Agent's pick.

*Source read:* Full text, World Bank Policy Research Working Paper 11125 (May 2025), https://documents1.worldbank.org/curated/en/099548105192529324/pdf/IDU-c09f40d8-9ff8-42dc-b315-591157499be7.pdf. Searched for journal publication and critiques; none found.

### D38. `desimone-nigeria-ai-tutoring-2025`: Add a conflicts note that World Bank staff designed, ran and evaluated the programme?

All six authors are World Bank staff (paper footnote); the paper is a product of the WB Education Global Department, which piloted the programme. Entry names the institution but has no conflict note. No AI-vendor funding stated; Microsoft Copilot was the free tool used.

- Add a short conflict note (evaluating its own pilot)
- Leave it; institution field already shows World Bank

**Agent's pick:** Add the note; the site's rules ask to flag organisations studying their own programmes.

**Decided (8 Dec, by Claude at the editor's request):** Add a conflicts field: all six authors are World Bank staff evaluating a World Bank pilot.  
*Why:* Agent's pick; the evidence rules ask for this.

*Source read:* Full text, World Bank Policy Research Working Paper 11125 (May 2025), https://documents1.worldbank.org/curated/en/099548105192529324/pdf/IDU-c09f40d8-9ff8-42dc-b315-591157499be7.pdf. Searched for journal publication and critiques; none found.

### D39. `otis-kenya-entrepreneurs-ai-mentor-2026`: Add a conflicts note about Microsoft funding?

The working-paper version lists Microsoft as a funder. Microsoft is OpenAI's main investor, and the study tested a GPT-4 tool. The funding statement in the published Management Science version (from Crossref) does not list Microsoft. It names Weiss Fund, HBS, Berkeley Haas, Flood Endowment, Agency Fund, South Park Common and D3. The entry has no conflicts note. The paper does not report a harm or benefit for Microsoft, and its average result is null.

- Add a short conflicts note: 'An earlier version lists Microsoft as a funder. The published version does not.'
- Leave as is, since the published funding statement omits Microsoft and the result does not favour the product.

**Agent's pick:** Add the short note. It is cheap, and the site's rules say to note AI-company links.

**Decided (8 Dec, by Claude at the editor's request):** Add a conflicts field: an earlier version lists Microsoft as a funder; the published version does not.  
*Why:* Agent's pick.

*Source read:* Published Management Science abstract, authors, affiliations, date (10 July 2026) and funding statement, via Crossref metadata for https://doi.org/10.1287/mnsc.2024.06909 (the INFORMS page itself returned 403). Full text of the working-paper version (AEA 2025 conference PDF, https://www.aeaweb.org/conference/2025/program/paper/Sa6tT4H3): intro, sample, attrition and mechanism sections.

### D40. `otis-kenya-entrepreneurs-ai-mentor-2026`: Should the subgroup note say the split was pre-registered?

The limitation note calls the high/low split 'a subgroup analysis'. The paper (intro, Results) says the heterogeneity by baseline performance was pre-registered. The gap between the groups is statistically significant: 0.27 SD in the working paper, 'over 0.20 SD' in the published abstract. The published abstract hedges the gain for high performers ('may have benefited by over 15%'). It says low performers did 'nearly 10% worse'. The working paper says about 8%. The note's '8–10%' covers both.

- Add 'pre-registered' to the note, for example: 'The split by baseline performance was pre-registered, but the per-group figures come from subsample analyses.'
- Leave the note as it is.

**Agent's pick:** Add 'pre-registered'. It is accurate and fairer to the evidence. Strength stays moderate.

**Decided (8 Dec, by Claude at the editor's request):** Say in the subgroup note that the split by baseline performance was pre-registered.  
*Why:* Agent's pick.

*Source read:* Published Management Science abstract, authors, affiliations, date (10 July 2026) and funding statement, via Crossref metadata for https://doi.org/10.1287/mnsc.2024.06909 (the INFORMS page itself returned 403). Full text of the working-paper version (AEA 2025 conference PDF, https://www.aeaweb.org/conference/2025/program/paper/Sa6tT4H3): intro, sample, attrition and mechanism sections.

### D41. `kestin-ai-tutor-physics-2025`: Keep the 'challenge' note on author overlap, or relabel/reword it?

Entry note (kind: challenge): authors overlap with earlier active-learning work and ran the comparison lesson. The paper says the two in-class lessons were taught by the course's two co-instructors (Kestin is one); acknowledgements thank Deslauriers for 'many collaborations'. Authors declare no competing interests. I found no published critique, comment or failed replication (one search). Site rules reserve 'challenge' for published critiques. Ironically, author overlap with active-learning advocacy would bias toward the control, not the AI arm.

- Change kind to 'limitation' and reword: 'The in-class lessons were taught by the course's own instructors, including the lead author, who also built the AI tutor.'
- Keep as challenge (no published source to cite)
- Delete the note

**Agent's pick:** Option 1: the fact is real but not a published critique; the relevant bias is that the lead author designed the AI tutor and taught one arm.

**Decided (8 Dec, by Claude at the editor's request):** Change the note's kind from challenge to limitation and reword: the in-class lessons were taught by the course's own instructors, including the lead author, who also built the AI tutor.  
*Why:* Agent's pick. 'challenge' is for published critiques.

*Source read:* Full text, journal version of record, Sci Rep 15:17458 (published 3 June 2025): https://www.nature.com/articles/s41598-025-97652-6

## 4. Add a limitation or context note

Entry is accurate; the question is whether to add a caveat or a counter-result.

### D42. `barcaui-chatgpt-cognitive-crutch-2025`: Add a limitation note on reporting problems in the paper?

Every field checks out: 120 randomised, 60 per group; 85 tested (43 vs 42); 57.5% vs 68.5%; d = 0.68; 3.2 h vs 5.8 h; GPT-4 web app; AI non-use 'not directly monitored'. The paper also has 4 problems the entry does not mention. (1) The test had 20 items, but scores are given out of 10 (M 6.85 vs 5.75, 'a 10-point test'). (2) The ethics waiver is dated 22 Oct 2025, after submission on 11 Jul 2025. (3) After adjusting for study time (ANCOVA, section 9) the gap shrinks from 1.1 to 0.65 points, 95% CI [0.19, 1.11]. (4) Data are not public, and the author taught the participants.

- Leave as is: the entry is accurate, and these are details.
- Add one limitation note: the gap shrinks to 0.65 points after adjusting for study time, the data are not public, and the paper is inconsistent on the test's scale.
- Option 2, plus a mention of the retroactive ethics waiver.

**Agent's pick:** Option 2. The smaller adjusted gap and the scale inconsistency change how a reader weighs the result. Moderate strength still fits: one site, 29% attrition, no fidelity check.

**Decided (8 Dec, by Claude at the editor's request):** Add one limitation note: the gap shrinks from 1.1 to 0.65 points after adjusting for study time, the data are not public, the author taught the participants, and the paper is inconsistent on the test's scale (20 items, scored out of 10).  
*Why:* Agent's pick. The ethics-waiver date is left out: it is a reporting detail, not a reason to weigh the result differently.

*Source read:* Full text, journal version PDF (Social Sciences & Humanities Open 12 (2025) 102287, doi 10.1016/j.ssaho.2025.102287), via a copy at csueastbay.edu/writing/files/docs/chat-gpt-as-cognitive-crutch.pdf. The ScienceDirect page returned 403.

### D43. `dellacqua-jagged-frontier-2023`: Should the body mention that AI made ideas less varied, and that the group given prompting training did worst outside the frontier?

These are two WP results the entry leaves out. (1) Section 4: AI users' ideas were rated higher but varied less across people. The authors call this a possible homogenisation of output. (2) Table 4: on the outside-frontier task, correctness fell 24 points for GPT plus the prompting overview and 13 points for GPT alone. Every other figure in the entry checks out: 12.2%, 25.1%, over 40%, 43% vs 17%, 84.5% vs 60/70%, 19 points.

- Add one sentence on each. More complete, slightly longer.
- Add only the homogenisation result, since it bears on judgement.
- Leave as is.

**Agent's pick:** Add one sentence on each. The prompting result cuts against the idea that training fixes over-reliance, which is relevant to this site.

**Decided (8 Dec, by Claude at the editor's request):** Add one body sentence on each: AI users' ideas varied less across people; outside the frontier, the group given a prompting overview lost the most correctness (24 points vs 13 for GPT alone).  
*Why:* Agent's pick.

*Source read:* Full text of HBS Working Paper 24-013 (22 Sep 2023 SSRN version), PDF hosted by MIT Sloan: https://mitsloan.mit.edu/sites/default/files/2023-10/SSRN-id4573321.pdf. For the Organization Science 37(2) 2026 version (doi 10.1287/orsc.2025.21838) I read the abstract only, from a Tsinghua table-of-contents file.

### D44. `wharton-cognitive-surrender`: Should the body say that incentives plus feedback sharply cut how often people followed wrong AI answers?

Every figure in the entry checks out against Study 1: 54.4% and 52.8% chat use, 92.7% and 79.8% follow rates, accuracy of 45.8/71.0/31.5%, and +11.7 points confidence. The body says incentives and feedback 'did not remove the pattern'. Study 3: when people used the chat on wrong-AI trials, they overrode it 42.3% of the time with incentives plus feedback, against 20.0% in Control. Following fell to about 58%. Study 2 follow rate on wrong-AI trials was 72-75%.

- Add one sentence: 'With pay per correct answer and feedback, people rejected wrong AI answers twice as often (42% vs 20%), but still followed most of them.' This shows a mitigation, which the site values.
- Leave as is. The current wording is accurate.

**Agent's pick:** Option 1. The site keeps evidence that cuts both ways, and this is a direct lever for 'how to not surrender'.

**Decided (8 Dec, by Claude at the editor's request):** Add one body sentence: with pay per correct answer and feedback, people rejected wrong AI answers about twice as often (42% vs 20%) but still followed most of them.  
*Why:* Agent's pick.

*Source read:* Full text, SSRN working paper v20260111 (58 pp), via a public PDF copy at iphils.uj.edu.pl. SSRN page itself returned 403. Search says the paper was last revised on SSRN on 10 Feb 2026. I could not see that revision.

### D45. `kazemitabaar-code-engagement-techniques-2025`: Should the entry say that study 2 found no learning gain?

The entry gives the study 1 learning p = .058 but says nothing on learning in study 2. In study 2 (within-subjects, N=42), post-test scores did not differ (Friedman χ²=3.79, p=.150). Lead-and-Reveal had the lowest mean (55.0), against Baseline 57.6 and Trace-and-Predict 64.3. The self-assessment result the finding rests on is a modest Spearman correlation: Lead-and-Reveal r=.26, p=.017, against Baseline r=.16 (n.s.). Readers may take 'helped' to cover learning too.

- Add a limitation note: 'In study 2, test scores did not differ between techniques (p = .150). The self-assessment effect is a modest correlation (r = .26).'
- Leave the entry as is. The finding is already limited to self-assessment.

**Agent's pick:** Add the note. It keeps a null result visible and limits the claim to what was measured.

**Decided (8 Dec, by Claude at the editor's request):** Add the limitation note: in study 2, test scores did not differ between techniques (p = .150); the self-assessment effect is a modest correlation (r = .26).  
*Why:* Agent's pick.

*Source read:* Full text, arXiv v1 HTML (https://arxiv.org/html/2410.08922), the preprint of the IUI 2025 paper. The ACM DOI page returned 403. A search confirmed IUI '25, pp. 695-714, and the same author list.

### D46. `li-instructor-ai-19-universities-2026`: Add a limitation note on unblinded, post hoc, instructor-supplied outcome data?

All figures check out (7,200 students, 55 classes, 42 instructors, 19 universities, 4,768 in learning analysis, 0.32 SD CI 0.06-0.59, class 0.26 SD CI 0.02-0.51; Results). The source also shows: (1) the 'AI-proof exam' filter, which defines the learning sample, was not pre-registered (Methods, Attrition and exclusions); (2) instructors who built the tools are co-authors and supplied their own raw scores; (3) treatment classes dropped non-consenting students (mean consent 79.4%), control classes did not; (4) comparison is a difference-in-differences against each class's history, with control = one-term delay.

- Add one limitation note covering (1)-(3) in plain words; keep strength preliminary
- Add only the post hoc exclusion point
- Leave as is; the conflicts field covers it

**Agent's pick:** Option 1. The headline 'preregistered' design reads stronger than the learning analysis is; the entry should say the key filter was added after the fact.

**Decided (8 Dec, by Claude at the editor's request):** Add one limitation note: the AI-proof-exam filter that defines the learning sample was not pre-registered; instructors who built the tools are co-authors and supplied their own scores; treatment classes dropped non-consenting students and control classes did not.  
*Why:* Agent's pick.

*Source read:* Full text, arXiv v1 HTML (14 Nov 2026, only version): https://arxiv.org/html/2611.19099. Abstract page https://arxiv.org/abs/2611.19099.

### D47. `noy-zhang-chatgpt-writing-2023`: Add a limitation note saying outputs were not fact-checked and most treated participants pasted ChatGPT's text unedited?

The entry's notes cover short tasks, GPT-3.5 and 'replaced effort'. Working paper sec. 2.4: 68% of treated participants submitted ChatGPT's first output without editing. On average they stayed active about 3 minutes after pasting. Their grades were no higher than raw ChatGPT output. MIT News: graders did not check factual accuracy. So the quality gain is ChatGPT's quality, which bears on this site's 'judgement' theme.

- Add a limitation: 'Graders did not check facts. In the working paper, 68% of ChatGPT users submitted its first draft unedited.' Cite the working paper and MIT News.
- Fold the 68% figure into the existing 'replaced effort' note.
- Leave as is.

**Agent's pick:** Option 1. Both are sourced facts, and they show what the 18% quality gain measures.

**Decided (8 Dec, by Claude at the editor's request):** Add a limitation: graders did not check facts, and in the working paper 68% of ChatGPT users submitted its first output unedited.  
*Why:* Agent's pick.

*Source read:* Full text of the March 2023 working paper (MIT PDF, https://economics.mit.edu/sites/default/files/inline-files/Noy_Zhang_1_0.pdf). Science version (https://doi.org/10.1126/science.adh2586) returned 403. Its abstract figures (453, 40%, 18%) and the "twice as likely at two weeks" result were confirmed through search snippets and MIT News, 14 July 2023.

### D48. `stromberg-ai-learning-penalty-2026`: Add a limitation note on how AI adoption was measured, and on the penalty shrinking over time?

The entry gives the source's figures correctly: 26,811 students, 18% higher homework scores, 30% less homework time, 20% lower exam scores, 18% and 24% lower entrance-exam scores, and losses concentrated in about 80% of users. Two caveats are missing. Adoption dates come from students reporting when they registered on AI tools, which VoxDev attributes to a teacher-run survey. Education Next reports the penalty fell from about 25% in early 2023 to about 16% by June 2025. Both come from secondary sources; I did not see either in the paper itself.

- Add one limitation note: adoption timing is self-reported, and the penalty reportedly shrank from about 25% to 16%. Mark it as from summaries until checked in the PDF.
- Wait until someone reads the full PDF, then add the note.
- Leave the entry as is.

**Agent's pick:** Option 2: read sections on data and dynamics in the CEPR PDF first, then add the note. Both caveats bear on how strong the causal claim is.

**Decided (8 Dec, by Claude at the editor's request):** Read the data and dynamics sections of the full paper first. Add a limitation note only for what the paper itself confirms (how adoption was measured; whether the penalty shrank over time). Anything not in the paper stays out.  
*Why:* Agent's pick.

*Source read:* Abstract only, CEPR DP21577 via IDEAS/RePEc (https://ideas.repec.org/p/cpr/ceprdp/21577.html). Secondary: Education Next column and VoxDev summary (via search snippets). Author profiles at HKU and VoxDev for affiliations. CEPR, VoxEU, VoxDev pages returned 403. NBER conference PDF timed out.

### D49. `padmakumar-he-content-diversity-2024`: Should the entry say how small the homogenization effect is?

The finding says InstructGPT essays were 'more alike'. Section 4.2 reports key-point Rouge-L homogenization of 0.1536 (Solo), 0.1578 (GPT3) and 0.1660 (InstructGPT). The difference is significant at p<0.05, and InstructGPT had higher median homogenization on 7 of 10 topics. Readers may picture a larger effect than the data shows. Strength is 'preliminary' although the paper is peer-reviewed (ICLR 2024). The small sample fits that rating.

- Add one body sentence with the three scores (accurate; a bit technical)
- Add a limitation: 'The effect is significant but small.' (plain; no numbers)
- Leave as is

**Agent's pick:** Option 1. It is an exact figure from the source, and readers can judge the size themselves. Keep strength as preliminary.

**Decided (8 Dec, by Claude at the editor's request):** Add one body sentence with the three homogenization scores (0.1536 solo, 0.1578 GPT-3, 0.1660 InstructGPT) and that the difference is significant but small.  
*Why:* Agent's pick, plus the plain 'small' so readers do not need to judge Rouge-L numbers.

*Source read:* Full text, arXiv v3 PDF (1 Jul 2024, the ICLR 2024 camera-ready), https://arxiv.org/abs/2309.05196. Includes Appendix A.1 on recruitment.

### D50. `fisher-internet-inflates-knowledge-2015`: Should the body say that two experiments set the effect's limits, instead of 'across 9 experiments'?

The body says that across 9 experiments, people who had searched rated their knowledge higher. Table 1 shows that 2 experiments set limits on purpose. Exp 3: no difference when the questions were about their own lives, so the effect is not general overconfidence. Exp 4a: people who clicked a link to the same explanation rated themselves lower than people who searched, so active searching drives the effect. The other 7 experiments show it.

- Leave as is: the headline is true and the limits are detail.
- Add one sentence: 'It did not appear for questions about their own lives, or when people clicked a given link instead of searching.' This is more precise and shows that searching drives the effect, which matters on an AI-use site.

**Agent's pick:** Option 2. It is one short sentence and it states what the source tested.

**Decided (8 Dec, by Claude at the editor's request):** Add one sentence: the effect did not appear for questions about their own lives, or when people clicked a given link instead of searching.  
*Why:* Agent's pick.

*Source read:* Full text, journal version: JEP: General 144(3), 674-687, APA PDF https://www.apa.org/pubs/journals/releases/xge-0000070.pdf. Also the full texts of both update notes: Mattes & Pieschl 2022 (eScholarship PDF) and Eliseev & Marsh 2023 (author PDF via gwern.net).

### D51. `conlon-schwardmann-sycophancy-decisions-2026`: Keep the Rathje et al. note as a 'challenge'?

The entry's challenge note says Rathje et al. found sycophantic chatbots made political attitudes more extreme. The paper (fn. 5) describes Rathje et al. differently: standard models had no effect, and only explicitly sycophantic or anti-sycophantic prompts sometimes shifted attitudes. That fits this paper's finding that extra sycophancy weakens depolarisation. Also, Rathje et al. is a separate study, not a published critique of this one.

- Keep as is: simple, but overstates the contrast.
- Reword: 'Rathje et al. found no effect from standard models; prompted sycophancy made political attitudes more extreme. Topic and outcome differ.' Keep as challenge.
- Move to a limitation or context note, since it is not a critique of this paper.

**Agent's pick:** Option 2. It keeps the contrast honest and matches how both papers describe Rathje et al.

**Decided (8 Dec, by Claude at the editor's request):** Keep the Rathje note as a challenge and reword it to match Rathje v4: standard models had little effect; chatbots prompted to agree made political views slightly more extreme. Topic and outcome differ.  
*Why:* Agent's pick, updated for the Rathje v4 rebuild.

*Source read:* Full text, working paper dated 18 May 2026, Sciences Po PDF (the entry's url). Also listed as CEPR DP21505, CESifo WP 12681 and arXiv 2607.28133 (seen in search only).

### D52. `anthropic-coding-skills`: Mention that the paper was shown at an ICLR 2026 workshop?

The paper was a poster at the ICLR 2026 Post-AGI Science and Society Workshop (iclr.cc/virtual/2026/10022087). Workshop review is light and there is no journal version, so peerReviewed: false and strength: preliminary still fit. The entry's limitation note says only 'Preprint on arXiv'.

- Add a short note: 'Shown as a poster at an ICLR 2026 workshop.' Keep peerReviewed false.
- Leave as is.

**Agent's pick:** Add the short note and keep peerReviewed false. It tells readers where the paper appeared without overstating the review.

**Decided (8 Dec, by Claude at the editor's request):** Add to the limitation note: shown as a poster at an ICLR 2026 workshop. Keep peerReviewed false.  
*Why:* Agent's pick.

*Source read:* Full text, arXiv v3 PDF (23 Nov 2026), diffed against v1 PDF. https://arxiv.org/abs/2601.20245v3. Also the ICLR 2026 virtual page.

## 5. Fixes already made

Factual corrections applied to the files. Check with `git diff src/content/studies`.

### `anthropic-coding-skills`

- **sample**: 52 mostly junior developers (26 per group), plus four pilots → 52 developers (26 per group) after one exclusion, plus four pilots. 48 of 52 had 4 or more years of coding experience.  
  *Why:* Table 1 (v3): 1-3 yrs 4, 4-6 yrs 19, 7+ yrs 29. Sec 5.2.1: 53 completed, 1 disqualified. Most worked as freelance or professional developers. 'Mostly junior' is wrong.
- **body (What they found)**: People who delegated the code to AI scored lowest. → People who leaned on AI to write or debug the code scored lowest (24% to 39% on average).  
  *Why:* Fig. 11 and Sec 6: Iterative AI Debugging scored lowest (24%, n=4), then Progressive AI Reliance (35%), then AI Delegation (39%).

### `autor-patent-lawyers-expertise-2026`

- **sample**: 133 patent lawyers at 11 US law firms → 133 patent lawyers at 11 US law firms randomized; 91 completed the final test without AI  
  *Why:* Section 3: 133 randomized (90 treatment, 43 control). 105 completed the 10-day task, 98 the 90-day drafting task and 91 the redlining task, a cumulative attrition of 32%. The headline skill result rests on these 91.

### `bastani-gpt-tutor-2025`

- **sample**: Nearly 1,000 students in about 50 grade 9–11 maths classes (the paper gives no exact count) → Nearly 1,000 students in about 50 grade 9–11 maths classes; the main analysis leaves out honors classes, which were not randomly filled (the paper gives no exact count)  
  *Why:* Methods section, p. 3: 'Our main sample excludes students in honors-designated classrooms (which are not populated randomly)'. Robustness checks that include them give similar results (footnote ††).

### `bo-reliance-interventions-llm-2025`

- **sample**: 400 US participants (Prolific), about 100 per condition → 400 US participants recruited (Prolific); 397 analysed after 3 failed attention checks, 98 to 100 per condition  
  *Why:* Section 4.1: 1 excluded from Control (n=99) and 2 from Uncertainty Highlighting (n=98). The other two conditions kept all 100.
- **body (What they did)**: then saw LLM advice → then saw pre-generated GPT-4o advice  
  *Why:* Section 3.2: the advice was pre-generated by GPT-4o and randomly sampled per question, so each participant got a mix of good and bad advice.

### `bucinca-cognitive-forcing-2021`

- **sample**: 199 participants (Amazon Mechanical Turk) → 199 participants analysed, of 260 recruited (Amazon Mechanical Turk)  
  *Why:* Sec 3.5: 260 recruited. 49 were excluded for invalid answers and 12 because they saw only exploratory conditions, leaving 199.
- **body: What they found**: The forcing designs significantly reduced how often people agreed with the AI when it was wrong, compared with plain explanations. People still followed wrong advice some of the time. → When the AI was wrong, forcing designs led to more correct answers (9% vs 3%). They cut agreement with the wrong AI on the first step (27% vs 48%). On the full decision the drop (26% vs 30%) was not significant. People without AI did better on these questions than either AI group.  
  *Why:* Table 2 and Sec 4.1: overreliance on the overall decision 0.26 CFF vs 0.30 SXAI, n.s. Carb-source overreliance 0.27 vs 0.48, p=.003. The no-AI group scored significantly higher than both AI categories on the wrong-AI items.

### `cheatle-offloading-confidence-calibration-2026`

- **body (What they found)**: Final answers matched the AI's top suggestion in 90% of cases. → Final answers matched the AI's top suggestion in 90% of cases, often because people already agreed with it before seeing it.  
  *Why:* Results p.1170: 90.4% match, but the authors say this often reflected agreement before AI feedback. Initial, AI and final answers matched in 89.0% of judgement-only cases and 63.7% of combined cases.

### `chen-oversight-computer-use-agents-2026`

- **institution**: Johns Hopkins University, University of Notre Dame, Northeastern University → Johns Hopkins University, University of Notre Dame, Northeastern University, Illinois Institute of Technology, University of Illinois Urbana-Champaign  
  *Why:* Paper header: Zeya Chen is at Illinois Tech and Eryue Xu is at UIUC.
- **notes[limitation]**: arXiv preprint (2026), not yet peer reviewed. Small sample, researcher-built websites, one risky action per task. → arXiv preprint (v1 April 2026, v2 September 2026), not yet peer reviewed. Small sample, researcher-built websites, one risky action per task. One agent model (Gemini 3.1 Flash-Lite).  
  *Why:* arXiv lists v2, dated 12 Sep 2026, with no venue. The methods section says the base agent is Gemini 3.1 Flash-Lite.

### `colonoscopy-deskilling`

- **title**: Endoscopist deskilling after exposure to artificial intelligence in colonoscopy: a multicentre observational study → Endoscopist deskilling risk after exposure to artificial intelligence in colonoscopy: a multicentre, observational study  
  *Why:* Published title as cited in the journal, the Lancet GH correspondence and Pedersen ref 10. The original title left out 'risk'.

### `conlon-schwardmann-sycophancy-decisions-2026`

- **sample**: 1,500 participants, about 10,000 human-AI conversations → 1,510 US Prolific participants after exclusions, 10,022 human-AI conversations  
  *Why:* Section 2.8 and Table 2: N = 1,510 analysed after preregistered exclusions. Section 3: 10,022 conversations.
- **design**: Preregistered experiment (AsPredicted), no chat vs. baseline AI vs. extra-sycophantic AI, 30 incentivised decision tasks → Preregistered experiment (AsPredicted), within-person: no chat vs. baseline AI vs. extra-sycophantic AI (GPT-5.2 or GPT-4o), 30 incentivised decision tasks  
  *Why:* Section 2.8: each participant got 3-4 tasks in each condition. Chats used GPT-5.2 or GPT-4o (Table 2 Panel B).

### `cui-copilot-field-experiments-2025`

- **body, What they found**: developers with access completed 26.08% more tasks. → developers who used the tool completed 26.08% more tasks (pull requests). This is an estimate for users, not for everyone offered access; take-up was incomplete.  
  *Why:* Draft footnote 4 and Table 2: the 26.08% is a weighted IV (treatment-on-treated) estimate for adopters. The published abstract also says 'among developers using the AI tool'.
- **notes[1] limitation**: The experiments were not preregistered, and the authors could not see the code written, so quality was not measured. → Run by the companies for business reasons and registered only afterwards (AEARCTR-0014530). Only quality measure is build success rate: pooled -5.5% (SE 3.6), -20.7% at Accenture.  
  *Why:* Draft title footnote: 'post-registered as AEARCTR-0014530'. Section 3 uses build success rate as the quality measure. Table 2 gives the pooled and Accenture W-IV figures.

### `dellacqua-jagged-frontier-2023`

- **institution**: Harvard Business School, Wharton, MIT Sloan, Boston Consulting Group → Harvard Business School, Wharton, Warwick Business School, MIT Sloan, Boston Consulting Group  
  *Why:* Working paper author list, p.1: Lifshitz-Assaf is listed at Warwick Business School.
- **sample**: 758 consultants → 758 consultants (385 on the inside-frontier tasks, 373 on the outside-frontier task)  
  *Why:* WP Section 3: half did the inside task (385) and half the outside task (373). 758 of the 852 who signed up completed. All tables show N=385 or N=373.
- **conflicts**: Co-authored by BCG staff; one author advises BCG on AI strategy. → Three co-authors work at BCG's Henderson Institute. Lakhani advises BCG on AI strategy.  
  *Why:* WP author footnote: Rajendran, Krayer and Candelon are at the BCG Henderson Institute. It also says Lakhani is an advisor to BCG on AI strategy.
- **body (What they did)**: Consultants first did a baseline task, then were randomly assigned... A separate business-analysis task was chosen to be just outside them. → Says the consultants were split into two experiments, and that the outside-frontier task went to the other half.  
  *Why:* The old text implied every consultant did both tasks. WP Section 3 says the two groups were separate.

### `duma-human-review-ai-prs-2026`

- **body (What they found)**: 61% of agent PRs had no recorded review. → In repositories with 100+ stars, 61% of agent PRs had no recorded review. In repositories with both agent and human PRs, the figure was 29%.  
  *Why:* 61.38% (20,621/33,596) applies to R_pop (repos with 100+ stars). In shared repos (R∩) unreviewed agent PRs were 28.92% (2,781/9,616), per results tables.

### `ghosh-cognitive-forcing-ai-plans-2026`

- **notes[1] (limitation)**: The prompt people found most helpful (What-if questions) was not the one that best reduced overreliance, so self-reports are a poor guide. → In the online study, people rated the combined prompts (Both) as most helpful, but Both did not reduce overreliance more. The authors describe What-if as perceived more helpful too. So self-reports are a poor guide.  
  *Why:* Sec 5.4: helpfulness was significantly higher for Both than Assumptions (p_BH=0.0001) and WhatIf (p_BH=0.01). Assumptions vs WhatIf was not significant. The 'WhatIf most helpful' claim appears only in the abstract and discussion.
- **body, What they found**: Participants rated the "what if" prompt as the most helpful, even though it was less effective. → Participants rated the combined prompts as the most helpful, even though they did not cut overreliance more. The authors also describe the "what if" prompt as seen as more helpful but less effective.  
  *Why:* Same as above, Sec 5.4 and Sec 7.1.

### `hamza-agents-developer-habits-2026`

- **sample**: 669 agent-adopting developers in 103 repositories; 228 control developers → 669 developer-repository pairs in 103 repositories with agent activity; 228 control pairs in 148 repositories without agents  
  *Why:* Table 1 and Section 4 count 669 developer-repository pairs and 228 control pairs from 148 control repos. Adoption is set at repository level, so 'agent-adopting developers' overstates it.
- **body: What they did**: before and after they started using agents → before and after the first agent-authored pull request in their repository  
  *Why:* Section 3: adoption point is the timestamp of the repo's first agent-authored PR. Section 5 says developers may have used AI assistants earlier.
- **body: What they found**: Testing measures improved slightly. → All three testing measures improved slightly, also against controls.  
  *Why:* Table 3: all three testing metrics stay significant under DiD (small effects, r about 0.14-0.16).
- **notes**: (none) → Added limitation: adoption is a repository event, not per-developer use; 7-month window; short emerging-results paper.  
  *Why:* Sections 3, 5 and the paper's category line ('Emerging Results, Vision & Reflection Track Paper').

### `ibrahim-sycophantic-ai-human-interaction-2026`

- **body (What they found)**: narrowed (d = 0.19), and social satisfaction was slightly lower (5.51 vs. 5.70 on a 7-point scale). → narrowed compared with neutral AI (d = 0.19), and social satisfaction was slightly lower (5.51 vs. 5.70 on a 7-point scale, d = 0.20).  
  *Why:* Study 4: both effects are sycophantic vs. neutral AI (gap 0.37 points, d = 0.19, p_adj = 0.034; satisfaction 5.51 vs 5.70, d = 0.20, p_adj = 0.022). The entry did not name the comparison group.

### `kestin-ai-tutor-physics-2025`

- **notes[3] (stale verification note)**: Second-pass check could not open the full text... the 233 enrolment figure, the p-value and the 0.63 SD estimate were not re-checked. → 194 of 233 enrolled students were included: those who consented, attended both lessons and took all tests. The AI lesson was done at home, and time on task for it was self-paced (median 49 minutes against a 60-minute class).  
  *Why:* Full text now read. Methods: 'Of the 233 enrolled students, 194 were eligible' (consent, both conditions, all tests). Results: p < 10^-8, linear regression 0.63, quantile regression 0.73 to 1.3 SD, medians 4.5 vs 3.5, AI median time 49 min. All other fields and body figures match.

### `khosravi-ai-overviews-wikipedia-2026`

- **notes[0] (limitation)**: arXiv preprint with seven versions; the first (comparing against other languages) reported about 15%, the latest (v7, October 2026) 5.45% and 4.82%. Counts referrals only, not what readers learned. → arXiv preprint with seven versions (v2 withdrawn). The first compared total daily pageviews against Hindi, Indonesian, Japanese and Portuguese and reported about 15%. The latest (v7, October 2026) uses external-search referrals and reports 5.45% and 4.82%. The referral data cannot separate Google fr  
  *Why:* v1 abstract: 161,382 pairs, control languages hi/id/ja/pt, daily pageviews, about 15%. v7 §2 uses the clickstream 'other-search' source, which includes all external search engines. Google raised this point in press coverage. The paper does not report a published critique.

### `lehmann-llms-harm-learning-2025`

- **body (What they did)**: A field study of two graduate programming courses linked students' ChatGPT use to their later grades. → A field study of two graduate programming courses compared students' homework code with ChatGPT-generated solutions and tracked their grades on later questions.  
  *Why:* Study 1 (Section 5.1.2) measures ChatGPT use as how similar submitted code is to ChatGPT-generated code. The outcome is the grade on each later homework question. Self-reported use and course grades were not measured.
- **body (What they found)**: In the field study, heavier reliance on ChatGPT went with lower later grades. → In the field study, submitting code close to ChatGPT's own solutions went with lower grades on later homework questions.  
  *Why:* Section 5.3: cumulative ChatGPT similarity lowers the grade on subsequent questions by 0.02 (0.06 in the fixed-effects model).

### `li-instructor-ai-19-universities-2026`

- **conflicts**: (absent) → Most co-authors are the participating instructors, who designed the tools and supplied and de-identified their own class data. The AI platform was co-developed with Google's Rapid Innovation Team. Authors declare no competing interests.  
  *Why:* Author contributions section lists ~38 authors who 'recruited participants, designed AI interventions and de-identified student level data'; Methods 'Instructor support' and Acknowledgments name Google's Rapid Innovation Team co-developing Faculty Twin; Competing interests: none declared.

### `maier-metacognitive-feedback-offloading-2026`

- **notes[1] (limitation)**: A reward for using less AI help had no detectable effect. → A reward for using less AI help cut overall AI use but had no detectable effect on asking for answers or on test scores.  
  *Why:* Results: the reward significantly lowered the odds of any LLM use (OR 0.39, p<.001). It had no effect on answer offloading (H3a, OR 0.66, p=.139) or test performance (H3b, OR 0.76, p=.890).
- **body, What they found**: OR 0.47 / OR 1.51 with no intervals; reward 'no detectable effect on offloading or test scores' → Added 95% CIs (0.22–1.00; 0.98–2.33), noted one-sided preregistered tests, reward cut overall use (OR 0.39), and no-AI control vs AI-only null (0.65 vs 0.62).  
  *Why:* Results section, H1–H3 mixed-effects logistic regressions. Sample 704 confirmed (720 recruited, 16 removed), Prolific UK, all authors LMU Munich.

### `metr-uplift-update-2026`

- **body (What they found)**: (95% CI −38% to +9%) → (CI −38% to +9%)  
  *Why:* The post gives the interval as "a confidence interval between -38% and +9%" with no level stated. 95% is not confirmed.

### `oneill-ai-education-meta-analyses-audit-2026`

- **sample**: 14 meta-analyses, with a random check of some of their primary studies (number checked not confirmed) → 14 meta-analyses, plus 59 of their primary studies (46 picked at random, 13 targeted)  
  *Why:* Sections 3.4 and 4.2: 5 random picks from each of 12 meta-analyses gave 46 unique papers, plus 13 targeted, for 59 in total.
- **notes[0]**: posted August 2026 → first posted June 2026, version 3 August 2026  
  *Why:* OSF API: v1 published 2026-06-08, v2 2026-06-15, v3 2026-08-12.
- **notes[1]**: The abstract does not say how the 14 meta-analyses were chosen or how many primary studies were checked. → Selection rule (peer-reviewed, after Jan 2023, broad claims; narrow ones excluded); not a full census.  
  *Why:* Section 3.2 and section 7 (Limitations) give the selection rule and say the corpus is not exhaustive.
- **body: What they found**: Most of the checked primary studies did not measure the outcome the meta-analysis claimed. → 28 of 46 random primary studies (61%) had validity problems; most common across all 59 was outcome mismatch (15); 12 of 14 treated dependent effect sizes as independent.  
  *Why:* Sections 4.2 and 5.1. The old sentence overstated it: outcome mismatch affected 15 studies, and that count includes targeted ones (section 7).
- **body: What they did**: Some primary studies were checked at random. → Explains the random draw of 46 and the 13 targeted papers; prevalence uses only the random 46.  
  *Why:* Sections 3.4 and 7.

### `padmakumar-he-content-diversity-2024`

- **notes[limitation]**: Only 38 writers, each in a single session. Uses 2022-era models. → Only 38 writers, each doing 1 to 3 sessions. Uses 2022-era models (davinci and text-davinci-003).  
  *Why:* Appendix A.1 says each of the 38 participants completed between 1 and 3 sessions. Section 2.2 names davinci and text-davinci-003 as the models.
- **body: What they did**: (no mention of how settings were assigned) → Added: Each session had one essay in each setting, in random order.  
  *Why:* Section 2.2: each session has three essays, one per setting, with randomized order and topics. The design is within-writer, so the old wording read like separate groups.

### `rathje-sycophantic-ai-extremity-2025`

- **notes[limitation]**: Effects were measured right after brief conversations. → In version 1, effects were measured right after brief conversations.  
  *Why:* v4 Study 6 adds a one-week follow-up, so the limitation now applies only to v1.
- **notes[update]**: ...did not consistently shift attitudes. Still a preprint. → ...did not consistently shift attitudes. In a one-week follow-up (1,780 people), three of four main effects held; the sycophantic chatbot's effect on attitude strength did not. Still a preprint.  
  *Why:* v4 'Enduring Effects' section (Study 6). Sycophantic vs neutral on attitude strength: b = 1.09, p = .227. Sycophantic vs neutral on certainty: b = 2.17, p = .020.

### `schwarcz-ai-lawyering-rct-2025`

- **conflicts**: (absent) → OpenAI and VLex (maker of Vincent AI) gave free access to their tools but no funding, per the working paper. A VLex vice president led the Vincent AI training for participants.  
  *Why:* Working paper author footnote and footnotes 100, 101 and 109: free Plus accounts from OpenAI, free Vincent access for Michigan students, no funding from either company. Training on Vincent was led by Damien Riehl, a VLex VP.

### `sparrow-google-effects-memory-2011`

- **body (What they found)**: They remembered whether something was saved, and in which folder, better than the statement itself. → Free recall about 30% (erased) vs about 20% (saved). People remembered better that an item was saved than that it was erased. In Exp 4, folder recall was 49% vs 23% for the statement, and the folder question gave a cue that statement recall did not.  
  *Why:* Exp 3 (p.777): statements recognised at 0.85-0.93; saved/erased judged at 0.51-0.66; folder recognised at only 0.23-0.30. So 'better than the statement' holds only for Exp 4 (0.49 vs 0.23). The authors flag the cue caveat themselves. Exp 2: Erase M=0.31/0.29, Save M=0.22/0.19.

### `ten-minutes-motivation`

- **peerReviewed**: false → true  
  *Why:* The v6 PDF header says 'Published as a conference paper at COLM 2026' (Conference on Language Modeling, a peer-reviewed venue).
- **sample**: 1,222 participants recruited online → 1,222 participants recruited online (Prolific, US); 1,058 after exclusions  
  *Why:* Exp 1: 354 recruited, 305 analysed. Exp 2: 667 recruited, 585 analysed. Exp 3: 201 recruited, 168 analysed (sections 2.2, 3.2, 4.2). All recruited US-based on Prolific.
- **notes**: limitation: 'Preprint on arXiv (version 6, October 2026), not peer reviewed. Each session lasted...' → Added an update note on COLM 2026 publication. Removed 'preprint, not peer reviewed' from the limitation and kept the session-length point.  
  *Why:* v6 PDF header; arXiv history v1 6 Apr 2026 to v6 13 Oct 2026.

### `wang-tutor-copilot-2024`

- **sample**: About 900 tutors and 1,800 K-12 students (arXiv); J-PAL reports 783 tutors and 1,013 students → 783 tutors and 1,013 K-12 students in the analysis (900 tutors randomised; 4,136 sessions)  
  *Why:* v3 sample section: 900 tutors assigned, 783 had sessions (388 T / 395 C). 1,013 of 1,534 eligible students attended. 4,136 sessions. The abstract's 900/1,800 are pre-exclusion counts.
- **conflicts**: (none) → Rose Wang worked part-time with the tutoring provider, FEV Tutor, to build Tutor CoPilot into its platform.  
  *Why:* v3 competing interests statement.
- **notes**: (no note on primary outcome) → Added limitation: the preregistered main outcome (end-of-year MAP) showed no significant effect. The authors cite uneven exposure and a two-month rollout.  
  *Why:* v3: preregistered on OSF (osf.io/8d6ha) with MAP scores as the main outcome. The effect was not significant, so the authors switched focus to session exit tickets.
- **body**: lower-rated tutors the gain was 9 points. → ...9 points (65% vs 56%). End-of-year test scores did not change significantly.  
  *Why:* v3 results: lower-rated tutors 56% to 65%. MAP null.

## 6. What each agent read, and gaps

- **`agarwal-sen-ai-overviews-clicks-2026`** (ok). Full text, SSRN version dated 8 July 2026, from the local copy papers/ssrn-6513059.pdf (checked by the main session after the agent could not reach SSRN). 1,065 users; 396/374/295; 41% of queries; 0.37 vs 0.62; 39.8%; 34.5%; 7.1%; AI Mode arm exploratory because of differential attrition: all confirmed.
  - Gap: Ad-click power caveat not searched for in the PDF.
  - Gap: The Pew note is tagged "update" though Pew came first.
- **`agarwal-western-homogenization-2025`** (ok). Full text, arXiv v3 HTML (CHI '25 version, revised 12 Mar 2025): https://arxiv.org/html/2409.11360v3. DOI 10.1145/3706598.3713564.
  - Gap: Read the first ~100k of 155k characters of the arXiv HTML (methods, results through Sec. 4.4). I did not read the discussion or limitations sections in full.
  - Gap: No published critique or replication found in one search. I did not check ACM DL citing papers.
- **`anderson-homogenization-ideation-2024`** (ok). Full text, arXiv v2 HTML (https://arxiv.org/html/2402.01536), the camera-ready version for C&C '24 (DOI 10.1145/3635636.3656204). One search for critiques and replications.
  - Gap: Did not open the ACM DL page itself. The arXiv v2 matches the C&C '24 venue.
  - Gap: Found no published critique or direct replication. A Tilburg systematic review/meta-analysis (small homogenization effect) and arXiv 2401.06816 (7-day study) are related, not challenges.
  - Gap: The paper lists ChatGPT version counts of 6 + 30 = 36, the pre-exclusion total. This is minor and the entry does not use it.
- **`anthropic-coding-skills`** (fixed). Full text, arXiv v3 PDF (23 Nov 2026), diffed against v1 PDF. https://arxiv.org/abs/2601.20245v3. Also the ICLR 2026 virtual page.
  - Gap: Found no published critique or replication. One informal blog post (smbadiwe.github.io) calls the six patterns hypotheses, which the limitation note already says.
  - Gap: The preregistration link changed between versions (v1 osf.io/pk6a5, v3 osf.io/w49e7). I did not open either OSF page.
  - Gap: The debugging-gap result is exploratory, not preregistered (Sec 5.2.2). The body states it without that caveat.
- **`autor-patent-lawyers-expertise-2026`** (fixed). Full text, author version dated October 7, 2026, MIT Economics PDF (https://economics.mit.edu/sites/default/files/2026-10/Does%20AI%20Assistance%20Enhance%20or%20Erode%20Expertise%20Evidence%20from%20a%20Three-Month%20Field%20Experiment%20in%20Patent%20Drafting.pdf). Same paper as NBER w35720. The NBER page timed out.
  - Gap: The NBER page timed out, so I could not compare the NBER version with the MIT version dated October 7, 2026.
  - Gap: One search found commentary (CEPR/VoxEU, Marginal Revolution, PsyPost) but no published critique or replication.
- **`barcaui-chatgpt-cognitive-crutch-2025`** (needs_decision). Full text, journal version PDF (Social Sciences & Humanities Open 12 (2025) 102287, doi 10.1016/j.ssaho.2025.102287), via a copy at csueastbay.edu/writing/files/docs/chat-gpt-as-cognitive-crutch.pdf. The ScienceDirect page returned 403.
  - Gap: I found no published critique, comment or replication in 1 search, only press coverage (PsyPost, ScienceAlert).
  - Gap: I could not open the supplementary appendices (A1–A6).
- **`bastani-gpt-tutor-2025`** (fixed). Full text, PNAS journal version (local PDF in papers/, doi 10.1073/pnas.2422633122), plus PNAS correction 10.1073/pnas.2518204122 (Aug 2025, one author affiliation only). One web search for critiques or replications.
  - Gap: Exact student count after the honors exclusion is not in the main text. The SI or the authors' GitHub data may have it. I did not check either.
  - Gap: No published critique or replication found in one search. A later paper by the same group ('Self-Regulated AI Use Hinders Long-Term Learning') exists, but I did not open it.
- **`bo-reliance-interventions-llm-2025`** (needs_decision). Full text, arXiv HTML (latest version, v3, Oct 2025): https://arxiv.org/html/2412.15584. Same paper as CHI 2025, DOI 10.1145/3706598.3714097. One search for critiques or replications found none.
  - Gap: Did not compare against the CHI ACM Digital Library version. arXiv v3 carries the CHI DOI, so they are likely the same.
- **`brynjolfsson-generative-ai-at-work-2025`** (ok). QJE 140(2):889-942, May 2025, full text on Oxford Academic (https://doi.org/10.1093/qje/qjae044), read in 3 chunks. NBER w31161 confirmed only through search snippets (the page timed out).
  - Gap: Last ~61k characters of the QJE page not read (appendix and references). No conflict-of-interest statement found in the parts read. Funding: Stanford Digital Economy Lab. The AI vendor supplied the data; review rights not stated.
  - Gap: NBER page timed out. The 14% and 5,179 figures were confirmed through search snippets of the NBER abstract and PDF.
  - Gap: One search found no published critique, comment or failed replication.
- **`bucinca-cognitive-forcing-2021`** (fixed). Full text, arXiv v1 PDF (https://arxiv.org/pdf/2102.09692), which matches the published version: Proc. ACM HCI 5, CSCW1, Article 188, April 2021, doi:10.1145/3449287. Sections 3.4–3.5, 4.1–4.3 and Tables 1–3 checked.
  - Gap: Found no independent replication and no published critique. A 2026 preprint (arXiv 2601.18033) extends cognitive forcing to AI writing plans; it is a follow-up, not a replication.
  - Gap: Design detail not in the entry: each participant saw 2 of 9 conditions (13 questions each), including 3 unreported exploratory designs. Accurate as written, but not a pure between-subjects design.
- **`cheatle-offloading-confidence-calibration-2026`** (needs_decision). Full text, CogSci 2026 proceedings PDF (eScholarship qt2019k2kh, local copy papers/qt2019k2kh.pdf; site returned 403 online). The CHI EA DOI 10.1145/3772363.3798384 was confirmed through Crossref.
  - Gap: The eScholarship page returned 403 online. I used the local PDF, which is the eScholarship proceedings copy.
  - Gap: I did not read the CHI extended abstract itself, only its Crossref metadata.
  - Gap: I found no published critiques or replications.
- **`chen-oversight-computer-use-agents-2026`** (fixed). arXiv abstract page and full HTML v2 (12 Sep 2026), https://arxiv.org/abs/2604.04918 and https://arxiv.org/html/2604.04918. I read the first half of the HTML closely, which covers methods and results.
  - Gap: I did not read the second half of the HTML, from character 100k on, so a funding or acknowledgements statement could be in that part. I found no published critique or replication.
- **`cheng-sycophantic-ai-prosocial-2026`** (ok). Science abstract and metadata via Crossref (doi 10.1126/science.aec8352, vol 391 issue 6792, 26 Mar 2026, PMID 41886588); arXiv 2510.01395 abstract page (v1 only); arXiv 2606.21317 abstract (follow-up). Science full text not opened (403 paywall).
  - Gap: Science full text paywalled (403). Per-experiment samples, exclusions and effect sizes not checked. 2,405 and 49% confirmed from the journal abstract only, as the entry's limitation note already says.
  - Gap: No published critique, comment or failed replication found in one search.
  - Gap: Affiliations also include Carnegie Mellon (Khadpe). The entry lists Stanford only. This is acceptable for a lead institution, so it was not changed.
- **`colonoscopy-deskilling`** (fixed). Budzyń et al.: full accepted manuscript, Warwick WRAP (https://wrap.warwick.ac.uk/id/eprint/191005), Lancet Gastroenterol Hepatol 2025;10:896-903. Pedersen et al.: full text, Europe PMC PMC13552228 (open access), Endoscopy 2026;58(9):1003-1014, DOI 10.1055/a-2858-7084. Also read the Lancet GH correspondence (10(12):1061-62) and the authors' reply via the TU Delft repository.
  - Gap: Could not open the Lancet GH publisher version (403). Used the accepted manuscript, whose figures match the published abstract.
  - Gap: Three published letters on Budzyń (Lam; Levartovsky and Kopylov; van de Sande et al.) discuss what the result means. None disputes the method, so I did not add them as challenge notes.
- **`conlon-schwardmann-sycophancy-decisions-2026`** (needs_decision). Full text, working paper dated 18 May 2026, Sciences Po PDF (the entry's url). Also listed as CEPR DP21505, CESifo WP 12681 and arXiv 2607.28133 (seen in search only).
  - Gap: No published critique, failed replication or author response found in one search.
  - Gap: Did not open the arXiv 2607.28133 version to compare with the May 2026 PDF; the url could point to arXiv or CEPR for stability.
  - Gap: Strength 'preliminary', stance 'mixed' and finding match the source; not changed.
- **`contractor-reyes-ai-essay-learning-2026`** (needs_decision). Full text of arXiv v2 (4 Oct 2026), HTML: https://arxiv.org/html/2607.08849v2. Text extraction garbled some percentages; the headline figures were consistent across sections. Abstract page: https://arxiv.org/abs/2607.08849.
  - Gap: I found no journal version, published critique or replication. Earlier versions exist as IZA DP 18792 (July 2026, which gives the immediate effect as 0.27 SD) and an NBER conference paper (March 2026). The entry uses the v2 figures (0.28 SD).
  - Gap: The extracted text does not give group sizes for each use type.
- **`cui-copilot-field-experiments-2025`** (needs_decision). Crossref metadata and abstract for the published Management Science version (vol 72, no 11, Nov 2026, doi 10.1287/mnsc.2025.00535). Full text of the Feb 2025 author draft (economics.mit.edu/sites/default/files/inline-files/draft_copilot_experiments.pdf). Journal and SSRN pages returned 403.
  - Gap: Could not open the published journal full text (403). The Table 2 figures (build success, DiD) come from the Feb 2025 draft. The 26.08% and SE 10.3% match the published abstract, but the build-success figures may differ in the final version.
  - Gap: No published critique or failed replication found. Related: a 2026 NBER paper by Demirer, Musolff and Yang argues that review bottlenecks blunt gains from writing code. It is not a challenge to this result.
- **`dellacqua-jagged-frontier-2023`** (fixed). Full text of HBS Working Paper 24-013 (22 Sep 2023 SSRN version), PDF hosted by MIT Sloan: https://mitsloan.mit.edu/sites/default/files/2023-10/SSRN-id4573321.pdf. For the Organization Science 37(2) 2026 version (doi 10.1287/orsc.2025.21838) I read the abstract only, from a Tsinghua table-of-contents file.
  - Gap: I could not open the full text of the Organization Science 2026 version. Its abstract repeats 12.2%, 25.1%, 758 and 19% but drops the 'over 40%' quality figure. Whether the journal's body figures differ from the working paper is not confirmed. The entry's update note already says its figures come from the working paper.
  - Gap: One search found no published critique or failed replication, only blog commentary.
- **`desimone-nigeria-ai-tutoring-2025`** (needs_decision). Full text, World Bank Policy Research Working Paper 11125 (May 2025), https://documents1.worldbank.org/curated/en/099548105192529324/pdf/IDU-c09f40d8-9ff8-42dc-b315-591157499be7.pdf. Searched for journal publication and critiques; none found.
  - Gap: No peer-reviewed version found as of Dec 2026; IDEAS/RePEc metadata was ambiguous so not relied on.
- **`dissanayake-looks-fine-agent-oversight-2026`** (needs_decision). I read the arXiv abstract page and the v1 full-text HTML (https://arxiv.org/html/2610.27801v1), up to character 100,000 of 119,768. The unread part is the tail: references and appendix.
  - Gap: I did not read the last ~20k characters of the HTML (references and appendix). I found no funding or conflict-of-interest statement in the part I read.
  - Gap: My one search found no published critique, replication or later peer-reviewed version.
  - Gap: The ethics line in v1 still contains a '[XXX University]' placeholder. This is a minor sign the draft is unfinished. It does not change any field.
- **`doshi-hauser-creativity-diversity-2024`** (ok). Full text, journal version (Science Advances 10(28):eadn5290, 12 July 2024) via PMC: https://pmc.ncbi.nlm.nih.gov/articles/PMC11244532/
  - Gap: No published comment, critique or failed replication found in one search. None added.
  - Gap: Did not check the preregistration (AsPredicted #136723) against the reported analyses.
- **`dratsch-mammography-automation-bias-2023`** (ok). Full text, Radiology 2023 journal PDF (local copy in papers/), https://doi.org/10.1148/radiol.222176. Plus one web search for critiques.
  - Gap: No published letter, critique or failed replication found in one search. Radiology ran an editorial alongside it ('Automation Bias in Breast AI', Baltzer), which is commentary, not a critique. I did not read the editorial.
  - Gap: The note's line 'a higher error rate than a real tool would likely have' is the entry's own inference, not the authors' claim. It is reasonable, but a human may want to soften or attribute it.
- **`duma-human-review-ai-prs-2026`** (fixed). Full text, arXiv HTML v1 (only version), https://arxiv.org/html/2605.02273, plus abstract page with comment "Accepted to EASE 2026".
  - Gap: EASE 2026 acceptance confirmed only by the arXiv comment field; no proceedings DOI found yet.
  - Gap: Paper text says mixed review is 40.34% but its table and counts give 31.09%; the entry's 31% matches the table.
- **`fernandes-smarter-none-wiser-2026`** (needs_decision). Full text, arXiv v2 PDF (https://arxiv.org/abs/2409.16708v2, 5 Jan 2025). The arXiv page links it to the journal version: Computers in Human Behavior vol. 175, Feb 2026, 108779. The ScienceDirect page returned 403. Also read the abstract of Koch 2026 (arXiv:2603.29681).
  - Gap: The journal version on ScienceDirect returned 403. Checked arXiv v2 only, so changes made between v2 and the published version could not be checked.
  - Gap: The cash incentive was given to every Study 2 participant. 'The cash incentive did not reduce the overestimation' is therefore a comparison across studies, not a randomised test. The wording is accurate enough and was left unchanged.
  - Gap: The search turned up no published critique or failed replication beyond the Koch 2026 preprint already in the notes. Koch's abstract does not name this paper.
- **`fisher-internet-inflates-knowledge-2015`** (needs_decision). Full text, journal version: JEP: General 144(3), 674-687, APA PDF https://www.apa.org/pubs/journals/releases/xge-0000070.pdf. Also the full texts of both update notes: Mattes & Pieschl 2022 (eScholarship PDF) and Eliseev & Marsh 2023 (author PDF via gwern.net).
  - Gap: I could not find a published failed replication or critique in one search. Both replications in the notes check out against their full texts: N = 166, and 4 experiments with snippets matching search.
  - Gap: Eliseev & Marsh 2023 was part-funded by a Google Faculty Research Award. The note does not say so. Minor, and outside this entry's own study.
- **`gerlich-ai-offloading-critical-thinking-2025`** (needs_decision). Full text, journal version, MDPI Societies 15(1):6, https://www.mdpi.com/2075-4698/15/1/6 (first ~100k of 122k chars; methods, results, appendix, COI covered). Correction notice https://www.mdpi.com/2075-4698/15/9/252.
  - Gap: The last ~22k characters of the article page were not read; this is likely references.
  - Gap: No published critique, comment or replication was found in one search.
  - Gap: The claim that every critical-thinking item is a self-rating comes from a summary of the appendix. I did not inspect each item line by line.
- **`ghosh-cognitive-forcing-ai-plans-2026`** (needs_decision). Full text, arXiv HTML v1 (only version, 25 Jan 2026), https://arxiv.org/html/2601.18033v1. Results sections 5.1–5.4, discussion, and appendix C GLMM.
  - Gap: Exclusion and attrition counts are not reported. 214 is the final analysed N (60/45/50/59).
  - Gap: No conflicts or funding statement in the paper. The existing conflicts field matches the affiliations.
  - Gap: No published critique, replication or peer-reviewed version found.
- **`hamza-agents-developer-habits-2026`** (needs_decision). Full text, published version: ESEM 2026, LIPIcs vol. 394, article 67 (Dagstuhl PDF, https://drops.dagstuhl.de/storage/00lipics/lipics-vol394-esem2026/LIPIcs.ESEM.2026.67/LIPIcs.ESEM.2026.67.pdf)
  - Gap: Found no published critique or replication in one search.
  - Gap: Did not open the replication package.
- **`humlum-vestergaard-labor-market-2025`** (ok). Full text, latest version dated 13 March 2026 (RFBerlin Discussion Paper 078/26, same paper as NBER w33777): https://www.rfberlin.com/wp-content/uploads/2026/03/26078.pdf. The NBER page timed out. Search results confirm NBER w33777 now carries the same title.
  - Gap: The NBER page (doi 10.3386/w33777) did not load, so I could not see its revision dates. I read the March 2026 RFBerlin copy of the same paper instead.
  - Gap: I found no published critique or replication. The search turned up only press coverage.
  - Gap: The entry has no conflicts note, and none is needed. Funding came from Chicago Booth centres. OpenAI and Microsoft Research appear only as places where the paper was presented.
- **`ibrahim-sycophancy-warning-labels-2026`** (ok). Full text, arXiv v2 HTML (16 Jul 2026), https://arxiv.org/html/2606.21317v2, plus the abs page. Also the abs page of the Ye, Kraut and Rathje preprint (https://arxiv.org/abs/2607.25166) to check the update note.
  - Gap: Found no published critique, reply or peer-reviewed version as of Dec 2026. Searched once.
  - Gap: The paper does not break down the 190 exclusions (2,800 recruited, 2,610 analysed) by reason or condition. The entry's sample figure of 2,610 is correct.
  - Gap: Conflicts: 2 authors work at Microsoft and 1 at Google DeepMind. The model tested is OpenAI's GPT-4o, so it is not their own product, and the entry has no conflict note. I left it unchanged.
- **`ibrahim-sycophantic-ai-human-interaction-2026`** (fixed). Full text: arXiv v3 HTML (21 Jun 2026) at https://arxiv.org/html/2605.07912v3, plus the abs page.
  - Gap: No journal version or published critique found (one search). Still a preprint as of v3.
  - Gap: Per-arm sample sizes for the 3-week study are not given in the HTML; 1,364 analysed of 1,400 recruited confirmed.
- **`kazemitabaar-code-engagement-techniques-2025`** (needs_decision). Full text, arXiv v1 HTML (https://arxiv.org/html/2410.08922), the preprint of the IUI 2025 paper. The ACM DOI page returned 403. A search confirmed IUI '25, pp. 695-714, and the same author list.
  - Gap: Could not open the ACM published version (403), so I did not check whether figures changed between arXiv v1 and the IUI version.
  - Gap: Study 2 timing analysis uses N=30 of 42, and the paper gives no reason. The 1.8x/2.7x time ratios come from that subset.
  - Gap: Found no published critique or replication. I searched once.
- **`kestin-ai-tutor-physics-2025`** (needs_decision). Full text, journal version of record, Sci Rep 15:17458 (published 3 June 2025): https://www.nature.com/articles/s41598-025-97652-6
  - Gap: Supplementary materials (tables S2, S3, prompts) not opened.
  - Gap: Only one search for critiques; blog commentary (Michelle Miller substack, Bok Center) not read in full.
- **`khosravi-ai-overviews-wikipedia-2026`** (needs_decision). arXiv 2602.18455 v7 full PDF (Oct 25, 2026) and v1 full PDF (Feb 2026), plus the abstract page's version history. https://arxiv.org/abs/2602.18455
  - Gap: Did not read the v7 Web Appendix (pre-trend and Japanese robustness details). v7 also reports a 16.53% English–Japanese estimate, which the entry does not mention.
  - Gap: Culture vs STEM heterogeneity confirmed in v1 only. v7 has no such split, so the body's 'Earlier versions' wording is correct.
  - Gap: No journal version or formal published critique found. Google's objection about the referral metric appeared only in press coverage.
- **`kumar-creativity-after-llm-2025`** (needs_decision). Full text, arXiv v2 PDF (15 Feb 2025, CHI 2025 camera-ready, DOI 10.1145/3706598.3714198), including Figure 9 read from the rendered page. https://arxiv.org/pdf/2410.03703v2
  - Gap: Experiment 1 exclusions are not reported, so the analysed N is not confirmed. Experiment 2's ANCOVA df (1256 over 2 test items) implies about 630 analysed.
  - Gap: The 80% and 60% figures are read from Figure 9. The text gives no exact exposure-phase accuracies.
  - Gap: Search found no published critique, replication or author response. Google Scholar 'cited by' was not checked.
- **`lehmann-llms-harm-learning-2025`** (fixed). Full text, arXiv v2 PDF (8 Mar 2025), https://arxiv.org/pdf/2409.09047v2; arXiv abstract page for version history.
  - Gap: No journal version found in one search; v2 (Mar 2025) is still the latest arXiv version. v1 was titled 'When Does ChatGPT Harm Learning?', which matches the existing note.
  - Gap: No published critiques or replications found.
- **`li-instructor-ai-19-universities-2026`** (needs_decision). Full text, arXiv v1 HTML (14 Nov 2026, only version): https://arxiv.org/html/2611.19099. Abstract page https://arxiv.org/abs/2611.19099.
  - Gap: No published critique or replication found (one search). Pre-registration document on OSF not opened.
- **`maier-metacognitive-feedback-offloading-2026`** (needs_decision). Full text, arXiv v1 HTML (only version, 17 Sep 2026): https://arxiv.org/html/2609.20143v1, plus abstract page https://arxiv.org/abs/2609.20143
  - Gap: Session length not stated in text read.
  - Gap: Funding and conflict-of-interest statements not found in the text read (last ~2,000 characters of HTML not read).
  - Gap: One search for critiques or replications found none; preprint is under three months old.
- **`meincke-idea-diversity-2025`** (ok). Full text and supplementary table of the PsyArXiv preprint v1, 10 Dec 2024 (https://doi.org/10.31234/osf.io/yqb29, downloaded via OSF). Crossref metadata for the published version (Nat Hum Behav 9:1107–1109, 14 May 2025) and for the Lee & Chung reply (9:1110–1112). Wharton Knowledge coverage used to cross-check.
  - Gap: The published Nature Human Behaviour version is paywalled. Its figures were checked against the preprint, not the journal text. Crossref confirms the title, authors, volume and pages.
  - Gap: The '37 of 45' count includes one comparison (experiment 2b, ChatGPT-aided vs ChatGPT-only) in which ChatGPT-aided pools were more diverse. The body calls all 37 a 'drop', which follows the paper's own wording.
  - Gap: Found no published critique or failed replication beyond the Lee & Chung reply that the entry already cites.
- **`melumad-llm-vs-search-depth-2025`** (ok). Full text, journal version, PNAS Nexus 4(10) pgaf316, published 28 Oct 2025 (https://academic.oup.com/pnasnexus/article/4/10/pgaf316/8303888). Main text, discussion and declarations read. Supplementary material not opened.
  - Gap: Supplementary replications (n = 2,402, 1,976 and 1,258) not opened. Their per-study results are unchecked. The 10,462 total matches the abstract. The paper's introduction says 10,426 instead, an internal discrepancy in the paper.
  - Gap: Search for published critiques found none. The only critique found is an unreviewed reader comment on the journal page about user AI literacy. It was not added as a challenge note.
  - Gap: No standardized knowledge test was used. 'Depth of learning' rests on self-reports, features of the written advice and ratings from blind readers. The entry's finding and its first limitation note already reflect this.
- **`metr-experienced-devs-slowdown-2025`** (needs_decision). arXiv abstract page and version history for 2507.09089 (v2, 25 Jul 2025), https://arxiv.org/abs/2507.09089. Full METR update post, https://metr.org/blog/2026-02-24-uplift-update/. Did not read the 51-page PDF in full.
  - Gap: Did not read the full PDF. The '19% longer' figure, the 24% and 20% estimates, the 38%/39% expert forecasts, 16 developers and 246 tasks are confirmed from the abstract. The body details (about 5 years on their repos, Cursor Pro with Claude 3.5/3.7 Sonnet) match the METR summary.
  - Gap: No independent published critique or peer-reviewed version found in one search. Still an arXiv preprint (v2), so peerReviewed: false is correct.
- **`metr-uplift-update-2026`** (fixed). Full METR blog post, Feb 24 2026, https://metr.org/blog/2026-02-24-uplift-update/ (fetched and raw HTML text checked).
  - Gap: No separate technical report or paper for the late-2025 data was found; the blog post is the only source.
  - Gap: No published critique searched beyond the post itself; none known to me.
- **`microsoft-cmu-critical-thinking`** (needs_decision). Full text, CHI 2025 camera-ready PDF (Microsoft Research copy, https://www.microsoft.com/en-us/research/wp-content/uploads/2025/01/lee_2025_ai_critical_thinking_survey.pdf). DOI 10.1145/3706598.3713778 matches. Ran one search for critiques and replications.
  - Gap: I found no published critique, replication or author response. Zhi, Kumar and Lee (CHI 2026, arXiv 2603.08849) run experiments and call for performance-based measures. From the search excerpts, it does not name this paper as a target. I did not open it.
  - Gap: Not added: the authors' own limitations (Sec 6.3). These are that participants mixed up 'less effort using the AI' with 'less critical thinking', the survey was English-only, and the sample skews young and tech-savvy. The editor may want to add them to the limitation note.
- **`mit-your-brain-on-chatgpt`** (ok). arXiv abstract page for 2506.08872 (v2, 31 Dec 2025; v1 10 Jun 2025), with authors, abstract and the 216-page comments field: https://arxiv.org/abs/2506.08872. Full text of the Stankovic et al. comment PDF: https://arxiv.org/pdf/2601.00856. The 216-page main PDF was not read in full.
  - Gap: Only the abstract of the main paper was read; the 216-page body was not. The abstract confirms the 3 groups, 54 participants in sessions 1 to 3 and 18 in session 4, the ranking of connectivity, ownership and quoting, and the switching results. Not checked against the body: 'four months' and 'ages 18 to 39'.
  - Gap: I found no journal publication as of December 2026, but the search was light. arXiv lists no journal ref.
  - Gap: The Stankovic et al. comment is an arXiv comment posted 29 Dec 2025, not a peer-reviewed reply. The entry already calls it 'a comment posted on arXiv'. Its two challenge notes match the comment's text.
- **`noy-zhang-chatgpt-writing-2023`** (needs_decision). Full text of the March 2023 working paper (MIT PDF, https://economics.mit.edu/sites/default/files/inline-files/Noy_Zhang_1_0.pdf). Science version (https://doi.org/10.1126/science.adh2586) returned 403. Its abstract figures (453, 40%, 18%) and the "twice as likely at two weeks" result were confirmed through search snippets and MIT News, 14 July 2023.
  - Gap: Could not open the Science full text (403). Figures in the published version are confirmed from abstract snippets and MIT News, not from the paper itself.
  - Gap: Found no published critique, comment or replication.
- **`oneill-ai-education-meta-analyses-audit-2026`** (fixed). Full text, EdArXiv/OSF preprint version 3 PDF (https://osf.io/n29zd_v3), plus OSF API metadata for versions 1 to 3 and the author profile.
  - Gap: No published critique, reply or replication found. There is only press coverage (EdWeek, Hechinger/KQED, Nov to Dec 2026). The Hechinger coverage cites preliminary calculations of a roughly zero average across 44 experiments. That figure is not in the v3 preprint, so I did not add it.
  - Gap: The appendices with the per-meta-analysis critiques (Appendices C and D) were not checked item by item.
- **`otis-kenya-entrepreneurs-ai-mentor-2026`** (needs_decision). Published Management Science abstract, authors, affiliations, date (10 July 2026) and funding statement, via Crossref metadata for https://doi.org/10.1287/mnsc.2024.06909 (the INFORMS page itself returned 403). Full text of the working-paper version (AEA 2025 conference PDF, https://www.aeaweb.org/conference/2025/program/paper/Sa6tT4H3): intro, sample, attrition and mechanism sections.
  - Gap: Could not open the full published Management Science text or its supplement (INFORMS returned 403). The published figures come from the abstract only. The body details (the mechanism, and the 640 participants with 99% follow-up) were checked against the working-paper full text.
  - Gap: No published critique, replication or author response found in one search.
- **`padmakumar-he-content-diversity-2024`** (fixed). Full text, arXiv v3 PDF (1 Jul 2024, the ICLR 2024 camera-ready), https://arxiv.org/abs/2309.05196. Includes Appendix A.1 on recruitment.
  - Gap: One search found no published critique or failed replication.
  - Gap: Appendix A.1 says 'a few' participants were filtered out and their sessions reassigned. It is unclear whether the 38 counts them. The 300 essays are the final count.
- **`pew-ai-summaries-clicks-2025`** (needs_decision). Full Pew short read (July 22, 2025) incl. methodology notes: https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/ . Agarwal & Sen update checked via secondary coverage only (SSRN 403, PDF failed).
  - Gap: Could not open Agarwal & Sen full text (SSRN 403, TSE PDF reset). Press reports give 38%, 39.8% and 'about 40%' (0.62 to 0.37 clicks per search). The entry's 'about 40%' is consistent with these but not confirmed from the paper.
  - Gap: No peer-reviewed critique found. Google publicly called the methodology flawed in press statements. That is a company rebuttal with a conflict of interest, not a published critique, so no challenge note was added.
- **`prather-widening-gap-2024`** (ok). Full text, arXiv HTML v1 (https://arxiv.org/html/2405.17739), first ~100k of 123k characters (methods, results, discussion). ICER 2024 listing confirmed via search.
  - Gap: Did not read the last ~23k characters of the arXiv HTML (likely references and appendix).
  - Gap: One search found no published critique or failed replication. That does not rule one out.
  - Gap: Confirmed against the source: 21 of 27 CS1 students opted in, with no exclusions. 20 of 21 finished within 35 minutes. Copilot and ChatGPT were available. It replicates Prather et al. 2018 (n=31). 11 students had no metacognitive difficulties and 10 struggled. There was no control group. It was published at ICER 2024, so peerReviewed: true is correct.
- **`qazi-physician-llm-automation-bias-2025`** (needs_decision). Abstract and metadata only, via Europe PMC record for DOI 10.1101/2025.08.23.25334280 (medRxiv, first posted 26 Aug 2025; v2 posted 8 Sep 2025 per Sciety). medRxiv full text and PDF returned 403. Trial registration NCT06963957 confirmed in abstract.
  - Gap: Could not open full text (medRxiv 403); figures confirmed from abstract only. Body details (75 minutes, 3 of 6 erroneous, voluntary LLM use, 20-hour training, 22 per arm) match abstract and registry summaries.
  - Gap: v2 exists (8 Sep 2025); could not confirm whether figures changed between v1 and v2. Europe PMC abstract likely reflects the current version.
  - Gap: Lead-author institution (LUMS) not shown in the record I read; consistent with Ihsan Ayyub Qazi's known affiliation but not confirmed from the paper.
  - Gap: Conflicts of interest and funding not seen. No published critique, review or journal version found.
- **`rathje-sycophantic-ai-extremity-2025`** (needs_decision). Full text of PsyArXiv v1 (Sept 2025, https://doi.org/10.31234/osf.io/vmyek_v1) and v4 (Aug 2026, https://doi.org/10.31234/osf.io/vmyek_v4), PDFs downloaded through the OSF API. Metadata for v3 (May 2026) also checked.
  - Gap: Supplementary Appendix not read; per-study and robustness results not checked.
  - Gap: No published critique, replication or journal version found in one search. A July 2026 follow-up by overlapping authors (arXiv 2607.25166) exists but is not independent.
- **`schwarcz-ai-lawyering-rct-2025`** (fixed). Full text of the 2025 working paper (89-page PDF, https://www.law.berkeley.edu/wp-content/uploads/archive/2025/12/AI-Powered-Lawyering.pdf). Journal abstract and citation (3 J. L. & Empirical Analysis 220, 2026) from https://scholarship.law.umn.edu/faculty_articles/1207 and https://repository.law.umich.edu/facarticles/3173. The SAGE full text returned 403.
  - Gap: The journal full text (SAGE) is blocked, so the final sample and hallucination counts could not be checked against the published version. The entry already says this. The working paper gives 153 enrolled and 127 completed. Some web summaries say 137, but the working paper does not.
  - Gap: No published critique or replication found in one search.
- **`sparrow-google-effects-memory-2011`** (fixed). Full text of the Science 2011 report (pp. 776-778), from the PDF on Wegner's Harvard page (dtg.sites.fas.harvard.edu/DANWEGNER/pub/Sparrow et al. 2011.pdf). Could not open the supplement. For the critiques, search snippets and abstract of Hesselmann 2020 (PeerJ/PMC7651475).
  - Gap: Supporting Online Material (per-experiment Ns, exclusions) was blocked (403)
  - Gap: Did not read the Camerer 2018 or Hesselmann 2020 full texts. I confirmed their existence, their failed replications and Sparrow's objections from search results and the abstract only.
- **`steyvers-llm-calibration-gap-2025`** (ok). Full text, arXiv v2 HTML (https://arxiv.org/html/2401.13835v2), which matches the Nature Machine Intelligence 2025 version (DOI 10.1038/s42256-024-00976-7). The Nature page itself was paywalled or redirected and could not be opened.
  - Gap: Could not open the Nature journal page. Checked against arXiv v2, the version revised in February 2025 for publication.
  - Gap: The last ~9.5k characters of the arXiv HTML were not read (references and appendix tail).
  - Gap: No competing-interests statement found in the arXiv text. The paper is NSF-funded (award 1900644). No AI-company conflict is apparent.
  - Gap: One web search found no published critique or replication.
- **`stromberg-ai-learning-penalty-2026`** (needs_decision). Abstract only, CEPR DP21577 via IDEAS/RePEc (https://ideas.repec.org/p/cpr/ceprdp/21577.html). Secondary: Education Next column and VoxDev summary (via search snippets). Author profiles at HKU and VoxDev for affiliations. CEPR, VoxEU, VoxDev pages returned 403. NBER conference PDF timed out.
  - Gap: Could not open the full paper (CEPR 403, NBER PDF timeout). Not confirmed: sample after exclusions, whether 20% means percent of score or something else (Education Next also cites '1.4 standard deviation'), adoption measurement, and the penalty's change over time.
  - Gap: Searched for a published critique and found none. Education Next mentions an informal objection by Blake Richards, which is not a published critique.
- **`ten-minutes-motivation`** (needs_decision). Full text, arXiv v6 PDF (13 Oct 2026), header "Published as a conference paper at COLM 2026". https://arxiv.org/pdf/2604.04721v6. Abstract page https://arxiv.org/abs/2604.04721. One web search for critiques.
  - Gap: Did not confirm the COLM 2026 listing on the COLM site or OpenReview. The source is the v6 PDF header, and Live Science cites it the same way.
  - Gap: No published critique or replication found in one search. A related arXiv paper (2605.21695) reports that high-information AI did not reduce later outcomes. It is not a replication and was not checked.
- **`wang-tutor-copilot-2024`** (needs_decision). arXiv v3 full text in HTML (10 Oct 2026), about the first 100k characters; the later appendices were not read. Also the arXiv abs page. https://arxiv.org/html/2410.03017v3
  - Gap: I did not read the v3 appendices (the last ~62k characters).
  - Gap: I found no journal version. The paper also exists as an EdWorkingPaper; its number is either 24-1054 or 24-1056, and I did not check which.
  - Gap: One search found no published critique or replication.
  - Gap: I did not check what changed between v2 and v3.
- **`wharton-cognitive-surrender`** (needs_decision). Full text, SSRN working paper v20260111 (58 pp), via a public PDF copy at iphils.uj.edu.pl. SSRN page itself returned 403. Search says the paper was last revised on SSRN on 10 Feb 2026. I could not see that revision.
  - Gap: Could not open the SSRN page (403), so I could not see whether the 10 Feb 2026 revision changed any figures.
  - Gap: No peer-reviewed version or published critique found. Commentary mentions unnamed theoretical critiques, which I could not verify.
- **`williams-ceci-biased-autocomplete-attitudes-2026`** (needs_decision). Full text, Science Advances 12(11):eadw5578 (11 Mar 2026), via Europe PMC open-access XML PMC12978215. The DOI page returned 403.
  - Gap: Supplementary Text not read. It holds the full-sample results and the robustness checks.
  - Gap: One search found no published critique or replication, only press coverage and a related CHI '26 follow-up by overlapping authors.
- **`zhou-creative-scar-2026`** (needs_decision). Full text of the arXiv preprint v1 PDF (https://arxiv.org/abs/2401.06816, the only version). For the journal version (https://doi.org/10.1016/j.techsoc.2025.103087), Crossref and OpenAlex metadata only. ScienceDirect returned 403.
  - Gap: The journal version (Technology in Society 84, March 2026) is paywalled, so it was not read. Its figures or analysis may differ from the preprint. Crossref confirms the title, the author order Zhou, Liu, Huang, Li and the year. OpenAlex lists all affiliated authors at Peking University. Liu is also listed at Tencent, which the entry does not mention as a possible conflict. It is minor.
  - Gap: The preprint does not report how many participants did the day 30 follow-up.
  - Gap: The search found no published critique or replication.

## 7. Data dates and person-or-model calls

Added by one agent per study on 8 December 2026. `ages` is a judgement call by the agent; rows marked ✱ were close calls worth a look. "by" dates are the month of first public release, used when the paper does not say when data was collected.

| Study | Data from | Ages | ✱ | Why |
|---|---|---|---|---|
| `agarwal-sen-ai-overviews-clicks-2026` | 2026-01 | person | ✱ | The finding line is that people click outside links less when a summary is shown. That is a stop-at-the-answer tendency that would probably hold, or grow, with better summaries. It is not about how accurate or how good the overview is. |
| `agarwal-western-homogenization-2025` | by 2024-09 | model | ✱ | The finding rests on GPT-4o's suggestions carrying Western content and style, and on how much time each accepted suggestion saved per group, which are properties of the model's output. Participants' readiness to accept suggestions is a human tendency and is the part that could still hold with better AI. |
| `anderson-homogenization-ideation-2024` | by 2024-02 | model | ✱ | The headline finding is that ideas became more alike across users, which depends on how varied ChatGPT 3.5's outputs were. The lower sense of ownership is a human tendency, so the call is mixed. |
| `autor-patent-lawyers-expertise-2026` | 2025-05 | person | ✱ | The finding line rests on whether three months of AI use built or eroded lawyers' own unaided judgement, which differed by seniority (a human learning effect), but it also reports AI-assisted draft quality gains that depend on the tool. |
| `bastani-gpt-tutor-2025` | 2023-09 | person | ✱ | The headline finding is that students with unrestricted GPT-4 asked for answers and learned less (a crutch/offloading tendency), which would likely persist with better models, though the practice-score gains depend on model capability. |
| `chen-oversight-computer-use-agents-2026` | not stated | person | ✱ | The lead result is that people caught only 21% of risky agent actions and scrutinised less after plan review, a human oversight tendency; the upstream reduction under plan review comes partly from agent behaviour with one lightweight model. |
| `cheng-sycophantic-ai-prosocial-2026` | 2025-03 | person | ✱ | The finding line describes how people respond to flattery: they feel more in the right, are less willing to repair, and trust the AI more. That human tendency would likely hold with better AI, but the 49% affirmation rate is a measure of how specific models behaved. |
| `conlon-schwardmann-sycophancy-decisions-2026` | 2026-03 | model | ✱ | The finding rests on how sycophantic the chatbot's advice was (GPT-5.2/GPT-4o with a ChatGPT-like prompt), and the authors note newer or consumer models may be more validating; how people respond to advice is the person side. |
| `contractor-reyes-ai-essay-learning-2026` | 2025-04 | person | ✱ | The finding is about how much students learned and kept a week later without AI, which turns on how they used it (explanations vs having it write), a human learning/offloading pattern; but the gain also depends on GPT-4o's quality as an explainer. |
| `dellacqua-jagged-frontier-2023` | by 2023-12 | model | ✱ | The finding rests on what GPT-4 could and could not do: speed and quality gains on tasks inside its abilities, and lower accuracy on a task just outside them. The drop in accuracy also reflects consultants relying too much on the AI, which is a human tendency. |
| `desimone-nigeria-ai-tutoring-2025` | 2024-06 | model | ✱ | The finding is a learning gain from a teacher-guided GPT-4 tutor, which depends on what the tool could do for students rather than on a human bias. |
| `doshi-hauser-creativity-diversity-2024` | 2023-06 | model | ✱ | The finding rests on the quality and sameness of GPT-4's story ideas: they raised rated creativity and made stories more alike. A different model could change both effects, though writers anchoring on AI ideas is partly a human tendency. |
| `duma-human-review-ai-prs-2026` | not stated | person | ✱ | The finding is about whether humans review agent-written PRs (oversight and delegation), not what the agents could do. Models is empty because the paper never lists which agents wrote the PRs: it names Copilot, Claude, Devin, Cursor and Codex only as filter keywords and comment-classifier terms. |
| `fernandes-smarter-none-wiser-2026` | not stated | person | ✱ | The finding line rests on people overestimating their scores and AI-literate users judging themselves worse, a metacognitive tendency likely to persist, though the 3-point score gain depends on GPT-4o's capability. |
| `humlum-vestergaard-labor-market-2025` | 2023-11 | model | ✱ | The null effect on earnings and hours rests on the small time savings (about 3%) that the 2023–24 chatbots delivered, and more capable AI could change that. |
| `kestin-ai-tutor-physics-2025` | 2023-09 | model | ✱ | The finding is a learning gain that rests on what the GPT-4 tutor, with its prompts and scaffolding, could do. The tutor's design also matters, so the result is not only about the model. |
| `khosravi-ai-overviews-wikipedia-2026` | 2023-12 | person | ✱ | The finding is that people stop clicking through to sources once a summary answers them, a satisficing/offloading tendency that would likely hold or grow with better summaries; the paper names only "AI Overviews", no underlying model version. |
| `kumar-creativity-after-llm-2025` | not stated | person | ✱ | The finding rests on unassisted performance after the AI was removed (no lasting gain, coach group worse), which is a human offloading effect; the in-exposure accuracy boost from GPT-4o answers is model-dependent. |
| `li-instructor-ai-19-universities-2026` | 2025-03 | person | ✱ | The finding is learning measured on AI-free proctored exams after Socratic, try-first tools designed by instructors, so it rests on design and student effort more than model capability. The paper names only the Faculty Twin platform (co-developed with Google) and says other platforms were used too; it names no underlying LLM. |
| `meincke-idea-diversity-2025` | 2023-02 | model | ✱ | The drop in diversity comes from ChatGPT's own outputs converging on the same concepts (ChatGPT-only pool 6% unique), so it rests on how that model generated ideas; the paper names only "ChatGPT" (participants used chat.openai.com; Exp2B survey asked GPT-3.5 vs GPT-4), with no single version stated. |
| `metr-experienced-devs-slowdown-2025` | 2025-02 | model | ✱ | The finding line rests on a 19% slowdown in task time with early-2025 tools, a productivity result tied to what the AI could do. The second half, developers believing AI sped them up, is a human perception gap that would likely persist. |
| `metr-uplift-update-2026` | 2025-08 | model | ✱ | The finding rests on the estimated speedup from late-2025 AI tools, which depends on what the AI could do. The post names no tools tested: developers used "the latest AI tools" of their choice, and Claude Code and Codex appear only as examples of wider adoption, so models is empty (real AI, not stated). The refusal-to-work-without-AI selection effect is a person tendency. |
| `oneill-ai-education-meta-analyses-audit-2026` | not stated | person | ✱ | The audit tests no AI itself (models is empty), and its finding is about weak research and reviewing practice in AIED meta-analyses, which would not change with better AI. |
| `otis-kenya-entrepreneurs-ai-mentor-2026` | 2023-05 | model | ✱ | The finding is the revenue and profit effect of GPT-4 advice (short system prompt, mid-2023), which could change with better models; the mechanism (low performers choosing generic advice to act on) is a human tendency, so this was a close call. |
| `prather-widening-gap-2024` | not stated | person | ✱ | The finding rests on struggling novices' metacognitive difficulties and illusion of competence, a human tendency, though the speed-up for prepared students and Copilot's distracting suggestions depend on the tools. |
| `rathje-sycophantic-ai-extremity-2025` | 2025-06 | person | ✱ | The finding is about people's views growing more extreme and more certain when a chatbot is prompted to agree with them, and about people preferring agreeable bots. This would likely still hold with better models, and the effects held across seven models. |
| `steyvers-llm-calibration-gap-2025` | not stated | person | ✱ | The finding line rests on people trusting LLM answers more than the model's own confidence justified, and on longer explanations inflating that trust. Both are human overreliance tendencies, but the size of the gap also depends on how well these specific models were calibrated. |
| `zhou-creative-scar-2026` | not stated | person | ✱ | The finding rests on creativity falling back and homogeneity persisting after ChatGPT was removed, which is a human dependence effect, while the boost during use depends on the model. |
| `anthropic-coding-skills` | not stated | person |  | The finding is lower quiz scores when people delegate code writing to AI, while those who asked for explanations kept learning; this is offloading and effort, likely to hold with better AI. |
| `barcaui-chatgpt-cognitive-crutch-2025` | not stated | person |  | The finding is lower 45-day retention after studying with ChatGPT, which the author links to cognitive offloading, a human tendency likely to hold with better AI. Model name taken from the entry's existing summary ("GPT-4, web interface"), not re-checked against the paper. |
| `bo-reliance-interventions-llm-2025` | not stated | person |  | The finding is how people shift reliance under disclaimers, highlighting and implicit answers (cutting overreliance mostly by also ignoring good advice), a human tendency likely to persist with better models. |
| `brynjolfsson-generative-ai-at-work-2025` | 2019-09 | model |  | The headline finding is a 15% productivity gain that depends on the quality of a 2020-era fine-tuned GPT assistant's suggestions. |
| `bucinca-cognitive-forcing-2021` | not stated | person |  | The AI was simulated: the authors deliberately set it to 75% accuracy and did not train a model. The finding is about how people overrely on AI and how forcing functions reduce that, which is a human tendency. |
| `cheatle-offloading-confidence-calibration-2026` | not stated | person |  | The finding is that offloading memory or judgement to AI worsens people's confidence calibration (over- or underconfidence), a human metacognitive tendency likely to hold with better models. |
| `colonoscopy-deskilling` | 2021-09 | person |  | The finding is that endoscopists detected fewer adenomas without AI after getting used to it, a human deskilling and reliance effect that does not depend on how good the AI is. The abstract only says "AI tools for polyp detection", and the full text returned HTTP 403, so the product name could not be confirmed. |
| `cui-copilot-field-experiments-2025` | 2022-09 | model |  | The finding is a productivity gain (26% more completed pull requests) that depends on what 2022-23 Copilot code completion could do. |
| `dissanayake-looks-fine-agent-oversight-2026` | not stated | person |  | The agent is a custom study interface whose outputs were set by the researchers (seeded silent and blatant defects), and the paper names no underlying model, so models is empty; the finding is about people missing silent defects while staying confident, a human oversight tendency that would likely persist with better AI. |
| `dratsch-mammography-automation-bias-2023` | not stated | person |  | There was no real model: the "purported AI" was simulated, with deliberately wrong BI-RADS suggestions. The finding is automation bias, meaning radiologists followed wrong advice, which is a human tendency. |
| `fisher-internet-inflates-knowledge-2015` | not stated | person |  | No AI was tested, only plain internet search. The finding is that people mistake access to information for their own knowledge, a human tendency likely to hold with better AI. |
| `gerlich-ai-offloading-critical-thinking-2025` | not stated | person |  | The finding is about self-reported offloading to AI tools in general and its link to lower self-rated critical thinking, a human tendency. No specific model or tool was tested, so models is an empty list. |
| `ghosh-cognitive-forcing-ai-plans-2026` | 2025-07 | person |  | The finding is about how people respond to cognitive forcing prompts (overreliance, mental effort, self-rated helpfulness). The plans and drafts were pre-generated with GPT-4o, with errors injected on purpose, so the result does not rest on what the model can do. |
| `hamza-agents-developer-habits-2026` | not stated | person |  | The finding is about human behaviour after adopting agents: own coding effort, testing and review leniency, framed as automation complacency. That would likely still hold with better agents. The paper names agents only as examples ("such as GitHub Copilot and Claude Code"; Cursor also appears in the introduction) and gives no list of agents or versions in the sample. |
| `ibrahim-sycophancy-warning-labels-2026` | not stated | person |  | The finding is that warning labels lower trust but do not reduce the flattering AI's influence on users, a human response to validation; the sycophancy was induced by a system prompt, not a model capability. |
| `ibrahim-sycophantic-ai-human-interaction-2026` | 2026-01 | person |  | The finding is about how people respond to affirming AI: they lean on it for advice and report less social satisfaction. The sycophantic style was set by a system prompt on GPT-4o, so the effect would likely hold with a better model given the same style. |
| `kazemitabaar-code-engagement-techniques-2025` | not stated | person |  | The finding is that making learners state each step before the AI reveals the code improves how well they judge their own skill. That is a human engagement and metacognition effect, and the tool used pre-generated GPT-4 responses, so it would likely still hold with better AI. |
| `lehmann-llms-harm-learning-2025` | 2023-03 | person |  | The finding rests on how students used the LLM (asking for solutions vs explanations, overestimating what they learned), a human tendency likely to hold with better models; gpt-3.5-turbo-0125 was the lab model and gpt-3.5-turbo-0613 was used to reproduce the ChatGPT students had in the field study. |
| `maier-metacognitive-feedback-offloading-2026` | 2026-08 | person |  | The finding is about how metacognitive feedback changes learners' offloading of answers to the assistant (GPT-OSS-120B via Amazon Bedrock), a human tendency likely to hold with better AI. |
| `melumad-llm-vs-search-depth-2025` | 2024-04 | person |  | The finding is about shallower learning and less effort when people learn from a synthesized summary. Experiment 2 held the facts constant (static GPT-4o text), which points to a human tendency rather than the quality of one model. |
| `microsoft-cmu-critical-thinking` | not stated | person |  | The finding is a human tendency: people who trust the AI more report less critical thinking. It would likely still hold with better AI. The models list is the top 5 tools participants said they use at work (Table 3). The study did not test those tools. |
| `mit-your-brain-on-chatgpt` | not stated | person |  | The finding is about offloading: lower brain engagement, weaker recall and less ownership when people write with an AI. That human tendency would likely still hold with a better model. The paper names only "OpenAI's ChatGPT" and gives no model version. |
| `noy-zhang-chatgpt-writing-2023` | 2023-01 | model |  | The finding is about time saved and output quality from ChatGPT access, which depends on what the model could do. The paper names only "ChatGPT" and gives no version; the entry's "GPT-3.5" note is not stated in the source I read. |
| `padmakumar-he-content-diversity-2024` | 2023-03 | model |  | The finding rests on a difference between two specific models (InstructGPT homogenized, base GPT-3 did not), and the paper attributes the drop mostly to model-contributed text. |
| `pew-ai-summaries-clicks-2025` | 2025-03 | person |  | The finding is that people click less when a summary is shown, a human tendency to stop at the summary that would likely hold with better summaries. |
| `qazi-physician-llm-automation-bias-2025` | 2025-06 | person |  | The finding is automation bias: doctors deferred to deliberately planted errors in AI advice, a human tendency that would likely hold with better models. |
| `qazi-physician-nudges-automation-bias-2026` | 2026-01 | person |  | The finding is that accuracy and confidence cues reduce physicians' automation bias toward flawed ChatGPT-5.1 advice, a human tendency; the other three models only produced the confidence signal. |
| `schwarcz-ai-lawyering-rct-2025` | 2024-10 | model |  | The finding is about productivity and quality gains and hallucination counts from two specific tools, which depend on what those models could do. |
| `sparrow-google-effects-memory-2011` | not stated | person |  | The study tested no AI. It used a computer that saved or erased typed trivia, plus search-engine words in a Stroop task. The finding is about human memory offloading, which would likely still hold with better tools. |
| `stromberg-ai-learning-penalty-2026` | not stated | person |  | The finding is that exam scores fell, concentrated among the roughly 80% of users who outsourced their homework, while users who kept normal homework time lost little. That is an offloading and effort tendency that would likely hold with better AI. I wrote models: [] because the abstract says only "generative AI" and names no tool, and I could not read the full text, not because no AI was used. |
| `ten-minutes-motivation` | not stated | person |  | The finding is that brief AI help reduces later unaided performance and persistence (giving up), a human effort/offloading tendency that would likely hold with better AI. |
| `wang-tutor-copilot-2024` | 2024-03 | model |  | The finding is a mastery gain from GPT-4-generated expert-like suggestions given to tutors, so it depends on how good the tool's suggestions were. |
| `wharton-cognitive-surrender` | not stated | person |  | The finding is about people adopting the AI's wrong answers and their confidence rising, which is automation bias and advice-following and does not depend on model capability, since AI accuracy was set by hidden prompts. models was left empty because only secondary commentary names GPT-4o and the primary source could not be checked. |
| `williams-ceci-biased-autocomplete-attitudes-2026` | not stated | person |  | The finding is that writers absorb the slant of suggestions they accept, do not notice it, and are not helped by warnings; this human susceptibility does not depend on GPT-3.5/GPT-4 capability and would likely hold with better models. |

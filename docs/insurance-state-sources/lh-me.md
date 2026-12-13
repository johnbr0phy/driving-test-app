# Maine Life, Accident and Health Producer sources (accessed 2026-12-13)

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Exam | Life, Accident and Health Producer (12-ME-01) | [Handbook, exam fees and time limits](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/122000.pdf) |
| Vendor | Pearson VUE | [Maine insurance examinations](https://www.pearsonvue.com/us/en/me/insurance.html) |
| Time | 210 minutes | [March 2026 candidate handbook](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/122000.pdf) |
| Questions | 136 scored and 15 unscored | [Combined outline effective February 2, 2026](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/122006.pdf) |
| State law | 36 of the 136 scored questions | [Maine-specific combined outline](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/122006.pdf) |
| Pass mark | Scaled score of 70 out of 100 | [Handbook, Scaled Score](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/122000.pdf) |

## Scored form

The 50 life questions cover policy types (15), provisions, riders, options and exclusions (15), underwriting, delivery and contract law (12), and retirement and related concepts (8).
The 50 accident and health questions cover policy types (16), provisions (15), social insurance (6), other concepts (5) and field underwriting (8).
Maine contributes 18 common, 4 life and 14 accident and health questions.
Each general portion adds five unscored questions and the state portion adds 5. Practice omits these items.
The practice target is 70%. The official scaled score does not establish a raw percentage required to pass.

All 136 questions are original Tigertest items. No exam questions or commercial practice items were used.
The 100 general items trace to `tools/insurance/national.json`. The selected IDs, changes to wording and Maine items are in
`tools/insurance/states/me.json`. Rebuild with `python3 -I tools/statefamily/build.py insurance`.
The training categories group related topics across outline sections. See the [item references](../../tools/insurance/states/insurance-me/sources.md) for the outline section and authority for each question.

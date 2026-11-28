# NCCPT Certified Personal Trainer

NCCPT-CPT (`nccptcpt`) uses v2 because the real certification exam reports a scaled score. Routes: `/nccpt-cpt/dashboard`, shared `/nccpt-cpt/test/1` and `/nccpt-cpt/practice/1`, and `/nccpt-cpt-practice-test`. The current owner outline and August 2026 manual describe 140 multiple-choice items in 120 minutes: 125 scored and 15 unscored pretest items. The current manual does not publish a numeric passing cutoff or raw-percent conversion. This proctored, closed-book certification exam is distinct from the ISSA course final.

The 200 original items form two nonoverlapping, representative 100-question blocks, each timed at 86 minutes to approximate the real 120/140 item pace. Every practice item counts. Scores are percent correct; the default 80% goal is an editorial study target, not an official pass rule or prediction. Test 2 alone is held out of drills. Six domain drills use Test 1, giving eight completable dashboard steps. No Basics skills are assigned.

| Domain | Pool | Each test | Test 1 drill |
| --- | ---: | ---: | ---: |
| Applied Science | 50 | 25 | 25 |
| Nutrition | 16 | 8 | 8 |
| Intake and Ongoing Evaluation | 24 | 12 | 12 |
| Program Design and Implementation | 50 | 25 | 25 |
| Exercise Technique and Instruction | 50 | 25 | 25 |
| Professional Practice and Responsibility | 10 | 5 | 5 |

These counts follow the current 2025 JTA outline weights exactly: 25/8/12/25/25/5 percent. Optional half-length mode selects 50 items in 43 minutes: 13/4/6/12/12/3 from Test 1 and 12/4/6/13/13/2 from Test 2. Half-length weights are rounded; every domain remains represented.

Editable eight-field rows and the builder live in `tools/practice/nccptcpt/`. Run `python3 tools/practice/nccptcpt/build.py`, then `python3 -I tools/validate_v2_bank.py nccptcpt '{"1":{"cpt":{"1":100}},"2":{"cpt":{"1":100}}}'`. Built data: `data/v2/nccptcpt/questions.json`, section `cpt`, module 1, IDs `NCCPT-T1-001` through `NCCPT-T2-100`. `source-ids.json` maps these to canonical domain source IDs; `fact-map.json` maps every built ID to a URL and locator. No v1 numeric ID block is used.

Region US, Workplace & job certifications group, existing activity icon and NASM fitness tiger set. Brand HSL 308/45/22. Premium is the standard US $9.99 one-time purchase. Applied Science, Nutrition, Intake and Ongoing Evaluation, and Test 1 are free. The final three drills, Test 2 and full stats use the shared Premium gate. The sitemap and llms routes derive this exam from the catalog and facts.

Sources and limitations are in `tools/practice/nccptcpt/sources.md`. The bank covers selected facts from primary texts across all six domains; it does not exhaust NCCPT's proprietary bibliography. Paid textbooks were not claimed as read. Version-sensitive dietary targets, inaccessible proprietary assessment norms, diagnostic cutoffs and individualized clinical prescriptions are excluded. No copied exam questions, official scale conversion, pretest simulation, adaptive behavior or certification prediction is provided.

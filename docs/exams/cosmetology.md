- **Cosmetology** (state board theory exam, `/cosmetology/*`, landing `/cosmetology-practice-test`): `data/cosmetology-questions.json` (200 questions: infection control 36, anatomy 20, chemistry/electricity 16, consultation 16, cutting/styling 32, texture 20, color 20, skin 20, nails 20), test IDs 6001-6004, sets 6001-6005 (by topic), state `COSMO`, 75% pass (NIC reports a scaled score, 75 in most states). 9/5/4/4/8/5/5/5/5 per test, the NIC National Cosmetology Theory Examination only (outline effective July 1, 2022; bulletin revised January 1, 2026 with the same weights: 110 items, 100 scored, 90 minutes; sciences 35%, hair 45%, skin 10%, nails 10%) split into the nine school topics. That 110-item, 90-minute length is NIC only. PSI states, including California from April 1, 2026, use a 120-minute outline this bank is not weighted to. Hours, fees, the practical exam and state law are "varies by state". Hub group "Workplace & job certifications".

Since Dec 24 2026 the practice bank of each cosmetology state version with a list in `data/universal/cosmetology-<st>.json` holds 200 questions. The counts below are the full exam and any separate papers, which did not change. The rest are general questions of the other cosmetology, esthetician, nail technician and barber state banks, listed there by ID (rules in `docs/claude/v1-engine.md`, "State practice tests"): only questions whose answer is the same in every state, one per fact, and none on a fact the state's own questions already test.

- **California Cosmetology** (`cosmetology-ca`, `/cosmetology/ca/dashboard`, landing `/cosmetology-practice-test/california`). California Cosmetologist, PSI Candidate Information Bulletin, April 2026, 100 scored plus 10 unscored in 120 minutes. Practice matches the scored topic counts and omits pretest items. 87 shared items and 13 items written for this form. Practice reports raw scores because PSI publishes no fixed passing percentage. Four training sets, three short tests and the full practice exam. Test and set IDs 35251 to 35254, state `COSMO_CA`, prefix `COSMOCA-`. The national NIC version keeps its routes and progress. Edit `tools/cosmetology/national.json` and `tools/cosmetology/states/ca.json`, then run `python3 -I tools/statefamily/build.py cosmetology`. Official sources in `docs/cosmetology-state-sources/ca.md`.

## Texas written exam

`cosmetology-tx` uses the existing state picker, `COSMO_TX`, block 35450 and prefix `COSMOTX-`. The 100 scored questions follow [PSI 703](../cosmetology-state-sources/tx.md), with four training sets, three short tests and the full form. The written threshold is 70%. No practical simulation. Rebuild with `python3 -I tools/statefamily/build.py cosmetology`.

## Pennsylvania written practice

`cosmetology-pa` uses the existing state picker, `COSMO_PA`, block 35650 and prefix `COSMOPA-`. The 110 questions follow the [Pennsylvania outline](../cosmetology-state-sources/pa.md), with four training sets, three short tests and a full practice form. Use the 100 general questions to practice the published topic bands and 10 questions for Pennsylvania law. The 25 unscored questions are omitted. The scoring scale cannot be reproduced from a raw percentage. Rebuild with `python3 -I tools/statefamily/build.py cosmetology`.

## Florida written practice

`cosmetology-fl` uses the existing state picker, `COSMO_FL`, block 35750 and prefix `COSMOFL-`. The 130 questions follow the [Florida outline](../cosmetology-state-sources/fl.md), with four training sets, three short tests and a full practice form. Each of the two written papers has its own timer and raw result. The combined practice form has no official equivalent. The official passing score is scaled. Topic counts follow the published percentages rounded to whole questions for each paper. Rebuild with `python3 -I tools/statefamily/build.py cosmetology`.

## Maryland theory exam

`cosmetology-md` (`/cosmetology/md/dashboard`, landing `/cosmetology-practice-test/maryland`) uses the existing state picker, `COSMO_MD`, block 13358600 and prefix `COSMOMD-`. The 100 questions follow the scored topic counts of the [PSI Maryland Cosmetology Test Taker Guide](../cosmetology-state-sources/md.md) (v1.1, effective July 8, 2026: 100 scored plus 10 unscored in 120 minutes, pass at 75%), with four training sets, three short tests and the full practice exam. 49 questions map to the national bank and 51 were written for this form. The theory outline has no Maryland law section. The 10 unscored questions and the practical test are omitted. Edit `tools/cosmetology/states/md.json`, then rebuild with `python3 -I tools/statefamily/build.py cosmetology`.

Sources checked for national questions that state forms reuse are in `tools/cosmetology/shared-sources.md`. The national list `tools/cosmetology/sources.md` covers the national bank only: changing it makes the national evidence reviews stale.

## Michigan and Colorado theory exams

Both states use the PSI national outline: 100 scored plus 10 unscored questions in 120 minutes, no state law section. Each form follows the scored topic counts, with four training sets, three short tests and the full practice exam. The unscored questions and the practical test are omitted. Edit `tools/cosmetology/states/<st>.json`, then rebuild with `python3 -I tools/statefamily/build.py cosmetology`.

- `cosmetology-mi` (`/cosmetology/mi/dashboard`, landing `/cosmetology-practice-test/michigan`): state `COSMO_MI`, block 15668150, prefix `COSMOMI-`, pass at 70 of 100. Follows the [PSI Michigan Cosmetology Test Taker Guide](../cosmetology-state-sources/mi.md) (v1.2, effective May 20, 2026). 39 questions map to the national bank and 61 were written for this form.
- `cosmetology-co` (`/cosmetology/co/dashboard`, landing `/cosmetology-practice-test/colorado`): state `COSMO_CO`, block 14244350, prefix `COSMOCO-`, pass at 70%. Follows the [PSI Colorado Cosmetology Test Taker Guide](../cosmetology-state-sources/co.md) (v1.6, effective June 23, 2026). 53 questions map to the national bank and 47 were written for this form, 19 of them on 4 CCR 731-1.

## Ohio Cosmetology Theory exam

- `cosmetology-oh` (`/cosmetology/oh/dashboard`, landing `/cosmetology-practice-test/ohio`): state `COSMO_OH`, block 18068100, prefix `COSMOOH-`. The Ohio State Cosmetology and Barber Board writes and gives its own exam: 100 multiple choice questions in 90 minutes, no unscored questions mentioned. The practice exam follows the shares of the board's [Cosmetology Theory packet](../cosmetology-state-sources/oh.md) (9/2025 revision): infection control 24, chemistry 5, tools 8, anatomy 27, nails 7, skin 7, hair 22. The packet publishes no pass mark, so practice shows raw scores (`passPct: null`). Its categories are `ohInfection` to `ohHair`, named in the row's `categoryLabels`. 37 questions map to the national bank and 63 were written for this form, 20 of them on Ohio Revised Code Chapter 4713 and Ohio Administrative Code 4713. Four training sets, three short tests and the full practice exam. The practical exam is not modelled. Edit `tools/cosmetology/states/<st>.json`, then rebuild with `python3 -I tools/statefamily/build.py cosmetology`.

## Virginia written exam

- `cosmetology-va` (`/cosmetology/va/dashboard`, landing `/cosmetology-practice-test/virginia`): state `COSMO_VA`, block 12616400, prefix `COSMOVA-`. Prov gives the NIC theory exam plus Virginia state law: 120 questions, 10 of them unscored, in 90 minutes. The practice exam has the 110 scored questions of the [Prov bulletin](../cosmetology-state-sources/va.md) (revised December 21, 2026): state law 10, scientific concepts 35, hair 45, skin 10, nails 10. The bulletin gives a passing score of 75 without a scale, so practice shows raw scores (`passPct: null`). Its categories are `vaLaw` to `vaNails`, named in the row's `categoryLabels`. 22 questions map to the national bank and 88 were written for this form, 10 of them on Virginia law. Four training sets, three short tests and the full practice exam. The practical exam is not modelled. Edit `tools/cosmetology/states/<st>.json`, then rebuild with `python3 -I tools/statefamily/build.py cosmetology`.

## New Jersey Cosmetologist-Hair Stylist theory exam

- `cosmetology-nj` (`/cosmetology/nj/dashboard`, landing `/cosmetology-practice-test/new-jersey`): state `COSMO_NJ`, block 14375250, prefix `COSMONJ-`, pass at 75% (N.J.A.C. 13:28-1.2). The exam has 110 scored plus 10 unscored questions in 120 minutes, developed by NIC and given by Prometric. The practice exam follows the [bulletin effective December 1, 2026](../cosmetology-state-sources/nj.md): scientific concepts 35, hair 45, skin 10, nails 10, barbering 5, state law 5. 10 questions map to the national bank and 100 were written for this form. New Jersey's beautician licence has its own exam (105 scored questions, no barbering section), which this version does not cover. Four training sets, three short tests and the full practice exam; the practical test is omitted.

## Minnesota cosmetologist written exams

- `cosmetology-mn` (`/cosmetology/mn/dashboard`, landing `/cosmetology-practice-test/minnesota`): state `COSMO_MN`, block 10072900, prefix `COSMOMN-`, pass at 75% on each paper. PSI gives three written exams: General Theory (100 scored, 2 hours), State Exam (30 scored, 1 hour) and Written Practical (60 scored, 2 hours). The practice forms follow the [bulletin effective December 15, 2026](../cosmetology-state-sources/mn.md) and omit the 20 unscored questions. 20 questions map to the national bank and 170 were written for this form. Five training sets, with Minnesota law first, three short tests, three timed papers and the combined test (twelve steps).

## Kentucky cosmetology theory exam

- `cosmetology-ky` (`/cosmetology/ky/dashboard`, landing `/cosmetology-practice-test/kentucky`): state `COSMO_KY`, block 12574050, prefix `COSMOKY-`, pass at 70%. The PSI master cosmetology theory exam has 100 scored plus 10 unscored questions in 120 minutes. The practice exam follows the topic weights of the [test taker guide effective September 8, 2026](../cosmetology-state-sources/ky.md). The outline has no state law section, so Kentucky's infection control rules sit under safety. The practical test is omitted.

## Indiana Cosmetologist written exam

- `cosmetology-in` (`/cosmetology/in/dashboard`, landing `/cosmetology-practice-test/indiana`): state `COSMO_IN`, block 15317500, prefix `COSMOIN-`, pass at 75%. The practice form follows the [PSI Indiana bulletin effective May 27, 2025](../cosmetology-state-sources/in.md): 100 general and 10 Indiana law questions in 120 minutes. The 10 unscored questions are omitted. Four training sets, three short tests and the full exam (eight steps). On July 20, 2026 the board discussed moving to the PSI national exam; no adoption was found by December 22, 2026, so recheck this version after the January 13, 2027 rules meeting.

## Alabama cosmetology theory exam

- `cosmetology-al` (`/cosmetology/al/dashboard`, landing `/cosmetology-practice-test/alabama`): state `COSMO_AL`, block 13559200, prefix `COSMOAL-`, pass at 70%. The practice exam follows the [PSI Alabama guide effective May 1, 2026](../cosmetology-state-sources/al.md): 100 scored questions in 120 minutes; the 10 unscored ones are omitted. The outline has no state law section, so Alabama's safety rules sit in set 1. Four training sets, three short tests and the full exam (eight steps). The practical exam is not modelled.

## Kansas cosmetology written theory exam

- `cosmetology-ks` (`/cosmetology/ks/dashboard`, landing `/cosmetology-practice-test/kansas`): state `COSMO_KS`, block 17494950, prefix `COSMOKS-`, pass at 75%. The practice exam follows the [National Testing Network bulletin revised September 2025](../cosmetology-state-sources/ks.md): 100 scored questions in 2 hours, 25 of them on Kansas law; the 20 unscored ones are omitted. Kansas law is set 1. Four training sets, three short tests and the full exam (eight steps). The separate Written Practical exam is not modelled.

## Arkansas cosmetology written exam

- `cosmetology-ar` (`/cosmetology/ar/dashboard`, landing `/cosmetology-practice-test/arkansas`): state `COSMO_AR`, block 15797300, prefix `COSMOAR-`. The practice exam follows the [Prov bulletin revised December 21, 2026](../cosmetology-state-sources/ar.md): 115 scored questions in 100 minutes, 15 of them on Arkansas law; the 10 pilot ones are omitted. The passing score of 70 is scaled, so `passPct` is null and practice shows raw scores. Arkansas law is set 1. Four training sets, three short tests and the full exam (eight steps). The practical exam is not modelled.

## Nevada cosmetologist theory and law tests

- `cosmetology-nv` (`/cosmetology/nv/dashboard`, landing `/cosmetology-practice-test/nevada`): state `COSMO_NV`, block 10946650, prefix `COSMONV-`. Follows the [Pearson VUE handbook stamped February 2026](../cosmetology-state-sources/nv.md): a 100-question theory test (2 hours) and a separate 25-question state law test (30 minutes), 75% on each; the 20 unscored theory questions are omitted. Practice combines both into 125 questions and shows one score. The outline gives ranges, so the topic counts inside them are ours. Nevada law is set 1. Four training sets, three short tests and the full exam (eight steps). The practical exam is not modelled.
- `cosmetology-hi` (`/cosmetology/hi/dashboard`, landing `/cosmetology-practice-test/hawaii`): state `COSMO_HI`, block 14171700, prefix `COSMOHI-`. Follows the [PSI test taker guide effective January 15, 2026](../cosmetology-state-sources/hi.md): 100 scored questions plus 10 unscored in 120 minutes, 75% to pass. The PSI outline has no Hawaii law section, so set 1 is safety and infection control, with ten questions across the bank on Hawaii's own rules.

The [California board](https://www.barbercosmo.ca.gov/applicants/national.shtml) offers the written exam in Korean. The 200-question Korean state bank uses the same state IDs, forms, scoring and access. Its landing at `/ko/moui-gosa/cosmetology-ca` uses guest samples and was released to search on Dec 29 2026.

[Texas written exam language options](https://www.tdlr.texas.gov/news/2022/05/03/tdlr-class-a-barber-cosmetology-operator-esthetician-and-manicurist-exams-now-available-in-korean-and-simplified-chinese/) include Korean. The 200-question Korean state bank uses the same state IDs, forms, scoring and access. Its landing at `/ko/moui-gosa/cosmetology-tx` uses guest samples and is held from search.

[Michigan written exam language options](https://test-takers.psiexams.com/api/content/bulletin/648) include Korean. The 200-question Korean state bank uses the same state IDs, forms, scoring and access. Its landing at `/ko/moui-gosa/cosmetology-mi` uses guest samples and is held from search.

[Virginia written exam language options](https://provexam.com/test-information/virginia-barbers-and-cosmetology-board) include Korean. Virginia law questions remain in English on the official test, so Korean explanations include the original practice stem for these items. The 200-question Korean state bank uses the same state IDs, forms, scoring and access. Its landing at `/ko/moui-gosa/cosmetology-va` uses guest samples and is held from search.

[Pennsylvania written exam language options](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/clients/pa-cosmetology-and-barber/203900.pdf#page=11) include Korean. The 200-question Korean state bank uses the same state IDs, forms, scoring and access. Its landing at `/ko/moui-gosa/cosmetology-pa` uses guest samples and is held from search.

[Nevada written exam language options](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/202900.pdf#page=9) include Korean. The 200-question Korean state bank uses the same state IDs, forms, scoring and access. Its landing at `/ko/moui-gosa/cosmetology-nv` uses guest samples and is held from search.

[Arkansas written exam language options](https://provexam.com/test-information/arkansas-board-of-cosmetology/bulletin.pdf#page=5) include Korean. The 200-question Korean state bank uses the same state IDs, forms, scoring and access. Its landing at `/ko/moui-gosa/cosmetology-ar` uses guest samples and is held from search.

## Simplified Chinese practice

Written exam language references include [Texas TDLR](https://www.tdlr.texas.gov/news/2022/05/03/tdlr-class-a-barber-cosmetology-operator-esthetician-and-manicurist-exams-now-available-in-korean-and-simplified-chinese/). The Texas bank retains its 200 English IDs, grading and guest access. The matching noindex page at `/zh/moni-kaoshi/cosmetology-<state>` uses guest questions for the opener and Quiz markup.

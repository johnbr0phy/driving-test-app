- **Barber** (state board written theory exam, `/barber/*`, landing `/barber-practice-test`): `data/barber-questions.json` (200 original questions on the NIC National Barber Theory outline, bulletin effective June 1, 2025: infection 32, anatomy/disorders 28, chemistry 12, implements 20, consultation/shampoo 20, haircutting/head shaving 28, styling 12, chemical services 20, shaving/facial hair design 16, facials/electrotherapy 12), test IDs 11101-11104, sets 11101-11105 (by topic), state `BARBER`, 75% pass. 8/7/3/5/5/7/3/5/4/3 per test (NIC: Scientific Concepts 35%, Implements 10%, Hair Care 40%, Facial Hair and Skin 15%). The real NIC exam is 60 items (50 scored) in 90 minutes; pass marks, laws and rules, and non-NIC states vary. Built by `tools/next30/barber/build.py`; sources in `tools/next30/barber/sources.md`.

Since Dec 24 2026 the practice bank of each barber state version with a list in `data/universal/barber-<st>.json` holds 200 questions. The counts below are the full exam and any separate papers, which did not change. The rest are general questions of the other cosmetology, esthetician, nail technician and barber state banks, listed there by ID (rules in `docs/claude/v1-engine.md`, "State practice tests"): only questions whose answer is the same in every state, one per fact, and none on a fact the state's own questions already test. Perm, relaxer and haircolor questions are added only where the state's barber exam or bank covers them; Virginia gets haircolor only.

- **California Barber** (`barber-ca`, `/barber/ca/dashboard`, landing `/barber-practice-test/california`). California Barber, PSI Candidate Information Bulletin, April 2026, 85 scored plus 10 unscored in 120 minutes. Practice matches the scored topic counts and omits pretest items. 77 shared items and 8 items written for this form. Practice reports raw scores because PSI publishes no fixed passing percentage. Four training sets, three short tests and the full practice exam. Test and set IDs 35351 to 35354, state `BARBER_CA`, prefix `BARBERCA-`. The national NIC version keeps its routes and progress. Edit `tools/barber/national.json` and `tools/barber/states/ca.json`, then run `python3 -I tools/statefamily/build.py barber`. Official sources in `docs/barber-state-sources/ca.md`.

## Texas written exam

`barber-tx` uses the existing state picker, `BARBER_TX`, block 35500 and prefix `BARBERTX-`. The 85 scored questions follow [PSI 701](../barber-state-sources/tx.md), with four training sets, three short tests and the full form. The written threshold is 70%. No practical simulation. Rebuild with `python3 -I tools/statefamily/build.py barber`.

## Florida written practice

`barber-fl` uses the existing state picker, `BARBER_FL`, block 35700 and prefix `BARBERFL-`. The 100 questions follow the [Florida outline](../barber-state-sources/fl.md), with four training sets, three short tests and a full practice form. The full barber licence has a different examination from the restricted licence. This practice covers the full barber examination. Rebuild with `python3 -I tools/statefamily/build.py barber`.

## Pennsylvania theory exam

- `barber-pa` (`/barber/pa/dashboard`, landing `/barber-practice-test/pennsylvania`): state `BARBER_PA`, block 12302850, prefix `BARBERPA-`. The practice exam has the 110 scored questions of the [Pearson VUE handbook and outline](../barber-state-sources/pa.md) (May 2026): Pennsylvania law 10, safety 28, hair and scalp 8, shaving 8, cutting and styling 28, chemical services 22, skin care 6. The outline gives ranges, and each count falls inside its range. The real exam also has unscored questions and allows 2 hours 15 minutes. Its scaled score of 75 is not a raw percentage, so practice shows raw scores (`passPct: null`). Its categories are `paBar*`, named in the row's `categoryLabels`. 25 questions map to the national bank and 85 were written for this form.

## Ohio Barber Theory exam

- `barber-oh` (`/barber/oh/dashboard`, landing `/barber-practice-test/ohio`): state `BARBER_OH`, block 17446850, prefix `BARBEROH-`. The Ohio State Cosmetology and Barber Board gives 100 multiple choice questions in 90 minutes, and its packet names no vendor. The practice exam follows the shares of the board's [Barber Theory packet](../barber-state-sources/oh.md) (9/2025 revision): infection control 25, anatomy 10, hair care 30, chemistry 5, tools 15, skin care 5, rules 10. The packet publishes no pass mark, so practice shows raw scores (`passPct: null`). Its categories are `ohBar*`, named in the row's `categoryLabels`. 20 questions map to the national bank and 80 were written for this form, 27 of the 100 on Ohio Revised Code Chapter 4709 or Ohio Administrative Code 4713.

## Michigan theory exam

- `barber-mi` (`/barber/mi/dashboard`, landing `/barber-practice-test/michigan`): state `BARBER_MI`, block 18719600, prefix `BARBERMI-`, pass at 56 of 85 (`passPct: 65`, which rounds up to 56). Uses the PSI national outline of the [PSI Michigan Barber Test Taker Guide](../barber-state-sources/mi.md) (V1.0, effective May 20, 2026): 85 scored plus 10 unscored questions in 120 minutes, no state law section, the same scored topic counts as `barber-ca`. Shaving is training set 2, a free set, because its question on R 339.6035 is the only one that names Michigan and the landing's try-one-now card needs it. 47 questions map to the national bank and 38 were written for this form. The Board's rules work group meets on January 11, 2027: check its page after that date.

## Virginia written exam

- `barber-va` (`/barber/va/dashboard`, landing `/barber-practice-test/virginia`): state `BARBER_VA`, block 18460150, prefix `BARBERVA-`. Prov gives the NIC theory exam plus Virginia state law: 70 questions, 10 of them unscored, in 90 minutes. The practice exam has the 60 scored questions of the [Prov bulletin](../barber-state-sources/va.md) (revised December 21, 2026): state law 10, scientific concepts 20, tools 5, hair care 15, facial hair and skin care 10. The bulletin gives a passing score of 75 without a scale, so practice shows raw scores (`passPct: null`). Its categories are `vaBar*`, named in the row's `categoryLabels`. 7 questions map to the national bank and 53 were written for this form, 10 of them on 18VAC41-20.

## Colorado theory exam

- `barber-co` (`/barber/co/dashboard`, landing `/barber-practice-test/colorado`): state `BARBER_CO`, block 12718400, prefix `BARBERCO-`, pass at 70%. Uses the PSI national outline of the [PSI Colorado Barber Test Taker Guide](../barber-state-sources/co.md) (v1.6, effective June 23, 2026): 85 scored plus 10 unscored questions in 120 minutes, no state law section. 20 questions are adapted from the national bank and 65 were written for this version. The rules come from 4 CCR 731-1 on www.sos.state.co.us, which was down for about 90 minutes on December 22, 2026.

## Maryland Barber Theory exam

- `barber-md` (`/barber/md/dashboard`, landing `/barber-practice-test/maryland`): state `BARBER_MD`, block 12076750, prefix `BARBERMD-`, pass at 70%. Follows the outline of the [PSI Maryland bulletin](../barber-state-sources/md.md) (updated July 29, 2026), 120 minutes plus 10 unscored questions. The bulletin leaves out the scored count, so 100 is our practice length, never an official count. Maryland law is 10%. 10 questions are adapted from the national bank and 90 were written for this version. Master Barber and Barber Stylist are separate exams and are not covered.

## North Carolina apprentice barber written exam

- `barber-nc` (`/barber/nc/dashboard`, landing `/barber-practice-test/north-carolina`): state `BARBER_NC`, block 10306450, prefix `BARBERNC-`. The board gives this exam itself for the apprentice licence: 10 questions on state rules and 110 NIC theory questions, 10 of them unweighted, in 90 minutes, with at least 70 on each part. The practice exam has the 110 scored questions and one overall score. See the [sources](../barber-state-sources/nc.md). 7 questions are adapted from the national bank and 103 were written for this version. The registered barber exam is clinical only and is not covered.

## Indiana Barber written exam

- `barber-in` (`/barber/in/dashboard`, landing `/barber-practice-test/indiana`): state `BARBER_IN`, block 10305250, prefix `BARBERIN-`, pass at 75%. Follows Indiana's own outline in the [PSI Indiana bulletin](../barber-state-sources/in.md) (effective May 27, 2025): 100 general and 10 state questions plus 10 unscored, in 120 minutes. 22 questions are adapted from the national bank and 88 were written for this version. On July 20, 2026 the board discussed moving to the PSI national exam; no adoption was found by December 22, 2026, so recheck the outline at each change scan.

All of these versions offer four training sets, three short tests and the full practice exam. The unscored questions and the practical test are omitted. Edit `tools/barber/states/<st>.json`, then rebuild with `python3 -I tools/statefamily/build.py barber`. Sources checked for national questions that these forms reuse are in `tools/barber/sources.md`.

## New Jersey Barber Theory Examination

- `barber-nj` (`/barber/nj/dashboard`, landing `/barber-practice-test/new-jersey`): state `BARBER_NJ`, block 10377900, prefix `BARBERNJ-`, pass at 75% (N.J.A.C. 13:28-1.2). The exam has 105 scored plus 10 unscored questions in 120 minutes, developed by NIC and given by Prometric. The practice exam follows the [bulletin effective December 1, 2026](../barber-state-sources/nj.md): scientific concepts 35, implements and equipment 10, hair care services 40, facial hair and skin care 15, state law 5. The practical test is omitted.

## Alabama barber styling theory exam

- `barber-al` (`/barber/al/dashboard`, landing `/barber-practice-test/alabama`): state `BARBER_AL`, block 12737350, prefix `BARBERAL-`, pass at 70%. The practice exam follows the [PSI Alabama guide effective May 1, 2026](../barber-state-sources/al.md): 85 scored questions in 120 minutes; the 10 unscored ones are omitted. The outline has no state law section, so Alabama's safety rules sit in set 1. Four training sets, three short tests and the full exam (eight steps). The practical exam is not modelled.

## Kansas barber written exam

- `barber-ks` (`/barber/ks/dashboard`, landing `/barber-practice-test/kansas`): state `BARBER_KS`, block 13286200, prefix `BARBERKS-`, pass at 80% on each part. The form joins the 100 scored NIC Barber Styling theory questions ([Kansas bulletin effective October 31, 2026](../barber-state-sources/ks.md), 90 minutes) and the board's 25-question rules test (30 minutes). The 10 unscored theory questions are omitted. Kansas rules sit in set 1. Four training sets, three short tests and the full exam (eight steps).

The [California board](https://www.barbercosmo.ca.gov/applicants/national.shtml) offers the written exam in Korean. The 200-question Korean state bank uses the same state IDs, forms, scoring and access. Its landing at `/ko/moui-gosa/barber-ca` uses guest samples and is held from search.

[Texas written exam language options](https://www.tdlr.texas.gov/news/2022/05/03/tdlr-class-a-barber-cosmetology-operator-esthetician-and-manicurist-exams-now-available-in-korean-and-simplified-chinese/) include Korean. The 200-question Korean state bank uses the same state IDs, forms, scoring and access. Its landing at `/ko/moui-gosa/barber-tx` uses guest samples and is held from search.

[Michigan written exam language options](https://test-takers.psiexams.com/api/content/bulletin/647) include Korean. The 200-question Korean state bank uses the same state IDs, forms, scoring and access. Its landing at `/ko/moui-gosa/barber-mi` uses guest samples and is held from search.

[Virginia written exam language options](https://provexam.com/test-information/virginia-barbers-and-cosmetology-board) include Korean. Virginia law questions remain in English on the official test, so Korean explanations include the original practice stem for these items. The 200-question Korean state bank uses the same state IDs, forms, scoring and access. Its landing at `/ko/moui-gosa/barber-va` uses guest samples and is held from search.

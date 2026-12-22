# North Dakota Life and Health (insurance-nd)

Unfinished. Stopped on 2026-12-22 because builds were halted to save credits. Not a failed review.

## Done
- The state is buildable. It was missing only because the earlier run could not find the outlines; PSI's current bulletin links to both.
- `core.json`: citations for 129 of the 200 national questions, reusable by any state of this family. Every quote and calculation was checked by script. No independent reader has reviewed them.
- `core-sources.md`: the source list for `core.json`. It is not in `tools/insurance/sources.md` yet, so move it there first: the evidence check needs each URL in a `sources.md`.

## Remains
- No North Dakota question is written. No bank, row.json, review or audit record exists.
- Move `core.json` to `tools/insurance/core.json` and run `state-family-versions` for ND with `coreReady: true`, then `state-second-read`.

## Exam facts, chosen form and law sources
Every fact below was opened with curl on 2026-12-22 unless marked otherwise.

EXAM FACTS. Regulator: North Dakota Insurance & Securities Department (https://www.insurance.nd.gov/producers/resident-producer/apply-license). Vendor: PSI Services LLC. Bulletin: North Dakota Insurance Licensing Examination Candidate Information Bulletin, dated 9/14/2026 (PDF created 2026-10-21), https://test-takers.psiexams.com/api/content/bulletin/8286. No replacement exam or outline change is announced in it. Remote proctored exams ended 4/24/2026, so testing is in person.
Two SEPARATE papers; the bulletin lists no combined life and health exam: (1) Life (Product and Laws); (2) Accident and Health or Sickness (Product and Laws). EACH has 110 scored items (40 North Dakota + 70 general), 150 minutes, 70 percent to pass = 77 correct (numeric pass mark, published in the bulletin exam table). 5 to 10 unscored experimental questions may be added. Retakes: unlimited, not bookable on the same day, only the failed portion is retaken, a pass is valid one year. No prelicensing classroom instruction is required (apply-license page).

OUTLINES (linked from the bulletin, PDFs dated 2026-06-22): Life https://proctor2.psionline.com/media/programs/NDINS/LifeAnn5.pdf ; Accident and Health https://proctor2.psionline.com/media/programs/NDINS/acchea4.pdf . Both cite the N.D.C.C. section or rule for each state topic.
Life, state 40: Insurance Regulation 12; ND Laws and Regulations Pertaining to Life Insurance and Annuities 28. Life, general 70: Federal laws 3; General Insurance Concepts 8; Life Insurance Basics 13; Types of Life Policies 14; Provisions, Options and Riders 20; Annuities 8; Federal Tax 4.
A&H, state 40: Insurance Regulation 10; ND Laws and Regulations Pertaining to Accident and Health Insurance 30. A&H, general 70: Federal laws 3; General Insurance Concepts 7; A&H Basics 13; Individual A&H Policy Provisions 12; Disability Income 7; Medical Plans 15; Group Health 4; Specialized Health (Medicare, Medigap, Medicaid, LTC) 6; Federal Tax 3.
State-law share: 40 of 110 (36 percent) on each paper.

CHOSEN FORM (family convention, as lh-ak.md, lh-de.md, lh-mt.md, pc-nd.md): one combined practice form of 150 questions = 95 general + 55 North Dakota. Both papers together are 220 scored (140 general, 80 ND), capped at 150 keeping the ratio (150 x 140/220 = 95.5). Say plainly in the notes and in row.json that the real Life and A&H exams are separate papers, each needing 70 percent on its own. Unscored items are not modelled.

GENERAL 95, each outline count x 95/140, rounded: insuranceRegulation 4 (federal laws 3+3); generalInsurance 10 (8+7); lifeBasics 9 (13); lifePolicyTypes 9 (14, exactly 9.5, rounded down so the total is 95); lifeProvisions 14 (20); annuitiesRetirement 8 (annuities 8 + life tax 4); healthBasics 11 (A&H basics 13 + health tax 3); healthProvisions 8 (12); healthPolicyTypes 22 (disability 7 + medical 15 + group 4 + specialized 6).
NORTH DAKOTA 55, state sections x 55/80: Insurance Regulation 22 gives 15; life and annuity law 28 gives 19; A&H law 30 gives 21. PSI gives no counts inside these sections, so the filing below is a practice allocation made here, not an official one: insuranceRegulation 29 (15 common licensing, discipline, unfair practices and fraud; 6 life conduct rules such as advertising, illustrations, policy summary, buyer's guide, guaranty association notice; 8 A&H conduct rules such as advertising, guaranty association notice, informed consent, Medigap and LTC marketing, replacement, suitability, compensation); lifeBasics 1 (insurable interest); lifePolicyTypes 2 (group life); lifeProvisions 8; annuitiesRetirement 2; healthProvisions 7; healthPolicyTypes 6 (continuation, mandated options, Medigap and LTC benefits).
ROW BLUEPRINT (sums to 150): insuranceRegulation 33, generalInsurance 10, lifeBasics 10, lifePolicyTypes 11, lifeProvisions 22, annuitiesRetirement 10, healthBasics 11, healthProvisions 15, healthPolicyTypes 28. total 150, general 95, passPct 70. With the family's default sets: set 1 = 43, set 2 = 43, set 3 = 21, set 4 = 43.
SET 1 (insuranceRegulation + generalInsurance) MUST HOLD THE NORTH DAKOTA LAW: 29 of the 55 state items sit there under insuranceRegulation. Later sets are locked.

ROW COPY, modelled on the existing pnc ND row: vendor PSI; examLabel "North Dakota Life and A&H"; testsHeading "Combined practice · 150 questions on general topics and North Dakota law"; heroLead "Practice life and health together. The licensing exams are separate."; passLine "Aim for 70% in practice. Each licensing exam has its own score."; sourceLine names the PSI ND life and A&H outlines (bulletin Sep 2026) and no affiliation with the North Dakota Insurance and Securities Department or PSI. Leave idBase out for the builder; for the wiring step, npx tsx scripts/next-id.ts --state insurance-nd printed 11433400.

FILES: the notes file is docs/insurance-state-sources/lh-nd.md (NOT nd.md). Bank stem data/life-health-nd-questions.json, state file tools/insurance/states/nd.json, question ids start LHND-, type LIFEHEALTH, state ND.

REUSE: at least 6 reused national questions, each with a citation. Cite only sources that open with curl. docs/insurance-state-sources/pc-nd.md may be used for bulletin facts; do not copy its questions.

LAW SOURCES, all returned 200 PDFs by curl. N.D.C.C.: https://ndlegis.gov/cencode/t26-1cNN.pdf with NN = 01, 02-1, 03, 04, 26, 29, 33, 34, 36, 36-1, 36-4, 36-5, 36-8, 38-1, 45 (the dot in a chapter number becomes a hyphen: chapter 26.1-36.1 is t26-1c36-1.pdf). Administrative Code: https://ndlegis.gov/information/acdata/pdf/<chapter>.pdf with chapter = 45-02-02, 45-02-04, 45-03-10, 45-03-11, 45-04-01, 45-04-04, 45-04-05, 45-04-10, 45-06-01.1, 45-06-04, 45-06-05.1, 45-06-11, 45-08-01.2. 2025 session laws, insurance chapters: https://ndlegis.gov/assembly/69-2025/session-laws/documents/insur.pdf (opens; only its first headings were read here). pc-nd.md records that the Legislative Assembly next meets January 2027; not rechecked.

NATIONAL QUESTIONS THAT CONFLICT WITH ND LAW, exclude: LH-PROV-010 (stem has a two-year suicide exclusion; 26.1-33-37 voids a suicide defense after one year, and 26.1-33-05(12) allows it only in the first year); LH-HPRV-001 (keys a 10-day grace period for a monthly health premium; 26.1-36-04(1)(e) gives 31 days). CONSISTENT on the point checked: LH-PROV-004 (31-day grace, 26.1-33-05(2)); LH-PROV-008 (two-year incontestability, 26.1-33-05(3)); LH-HPRV-002 (45th day, sickness after 10 days, 26.1-36-04(1)(f)); LH-HPRV-006 (two years, 26.1-36-04(1)(c)); LH-LIFE-016 (31-day conversion, 26.1-33-11). Other national questions were not checked against ND law; the builder must check each one it uses.
ND FACTS READ: life free look 20 days (26.1-33-02.1); annuity free look 20 days, variable annuity returns value plus expense charges (26.1-34-01.1); A&H free look 10 days (26.1-36-02.1); life reinstatement within 3 years (26.1-33-05(8)); individual A&H pre-existing look-back 2 years and exclusion ends after 2 years (26.1-36-04(1)(d)); notice of claim 20 days, claim forms 15 days, proof 90 days, legal action 60 days to 3 years (26.1-36-04(1)(g) to (m)); premium refund after death within 30 days (26.1-36-04(1)(n)); producer gifts up to $100 per person per year, never cash (26.1-04-06(2)); CE 24 hours including 3 ethics per two-year period (26.1-26-31.1). The outline has loose citations (it gives Reg 45-04-04-03 for the life grace period); cite the section actually read.

VIABILITY: (a) current, no replacement announced; (b) outlines published; (c) 40 state items on each paper; (d) statute and rules open without login or block. No insurance ND version exists in lib/stateVariantSpecs.json; the three open PRs (1436, 1433, 1430, 1382 listed) do not name one by title, PR 1436's file list has no insurance file, and no remote branch name indicates one (the branches insurance-state-banks-1 to 4 were checked and gave no nd file; other branches were judged by name only).

## Notes on core.json
PER CATEGORY (sourced / total): annuitiesRetirement 19/20, lifeProvisions 19/32, healthPolicyTypes 16/28, healthProvisions 15/20, healthBasics 13/20, lifeBasics 13/20, lifePolicyTypes 12/24, generalInsurance 11/20, insuranceRegulation 11/16. No category was skipped entirely.

SOURCES: 2024 US Code and CFR on govinfo, NAIC model laws and buyer guides (PDF only; the four NAIC HTML pages I tried answer 403), the open textbook Risk Management for Enterprises and Individuals (Saylor), an IRS ruling, a Supreme Court opinion, Medicare, CMS and HealthCare.gov. No state's own page is cited.

HOW IT WAS CHECKED: the `verify.py source` command does not work yet because audits/evidence/life-health-questions.json does not exist, and I may not create it. I ran the same `Evidence.packet` code with an in-memory ledger instead. I also filled "calculations" for 24 items with computed answers, because the README requires them.

CARE WHEN REUSING:
- Deadlines, periods and required provisions come from NAIC model text. Check the state's own statute first.
- The Medigap guide is replaced yearly at the same URL. It is used by LH-HTYP-017, 020, 022, 023 and 024, which will need a re-read when the new edition appears.
- I could not test how sites answer the GitHub runner. The HealthCare.gov glossary pages (LH-HLTH-005, 006, 007) are the ones I am least sure of.

SKIPPED, 71 QUESTIONS:
- Names another state, needs rewording: LH-REG-002, LH-REG-003.
- A source contradicts or does not match the explanation, so reword before use:
  - LH-HPRV-006: says 2 years, Model 180 says 3.
  - LH-HPRV-008: says 12 mandatory provisions, Model 180 lists 13.
  - LH-HPRV-016: says conversion within 31 days after COBRA, 29 USC 1162 gives a different window.
  - LH-PROV-005: says about 3 years to reinstate, the textbook says 5 or in some cases 3, 10 or more.
  - LH-REG-008: separates churning from twisting, the textbook treats them as the same.
  - LH-GEN-018: says the later of the application or exam date, the textbook says the application date.
- Key supported, but one sentence of the explanation has no source: LH-ANN-014 (once a MEC, always a MEC), LH-HLTH-004 (incentive), LH-REG-011 (producer's character), LH-PROV-032 (payor rider), LH-TYPE-016 (Series 6 or 7), LH-HTYP-027 (intermediate care). Trimming that sentence should make these usable.
- Not sourced, or answerable from the wording alone:
  - GEN 001, 006, 009, 011, 012, 016, 019, 020
  - HLTH 001, 002, 008, 010, 013, 014
  - HPRV 011, 014
  - HTYP 001 to 009, 014, 016
  - LIFE 002, 006, 007, 008, 013, 014, 020
  - PROV 002, 003, 006, 008, 010, 012, 015, 018, 019, 023, 024
  - REG 005
  - TYPE 002, 005, 006, 007, 010, 011, 019 to 023

Largest gap: disability income (residual, presumptive, business overhead, key person, future increase). I found no general or federal source for these among the pages opened.

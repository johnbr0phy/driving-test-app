# South Dakota Property and Casualty producer exam (InsSD_PropCas46): sources (all accessed 2026-12-13)

The agent proxy refused curl to pearsonvue.com and dlr.sd.gov (HTTP 403), so no PDF could be checked with pdftotext. Every source below was read with WebFetch, which returns a model summary of the page plus short verbatim quotes (about 125 characters each); several pages came back as the tool's stored copy, retrieved between September and December 2026. Key numbers were asked for as exact statutory words, and the one number that looked unusual (the 20-day auto cancellation notice for nonpayment) was fetched a second time and confirmed verbatim.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | South Dakota Division of Insurance, which sets the passing score | [Candidate handbook 124200, Aug 2026, rev. 11/2026](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/124200.pdf) |
| Vendor | Pearson VUE | [Pearson VUE South Dakota insurance page](https://www.pearsonvue.com/us/en/sd/insurance.html) |
| Exams | Property (InsSD_Prop43) and Casualty (InsSD_Cas44) are offered separately; InsSD_PropCas46 combines both lines | [Handbook 124200, exam table](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/124200.pdf) |
| Exam and time | InsSD_PropCas46: 145 questions in 150 minutes; each single line is 85 questions in 120 minutes | [Handbook 124200](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/124200.pdf) |
| Scored items | 130 scored (100 general + 30 South Dakota) plus 15 pretest items (10 general, 5 state) | [Content outlines 124201, effective March 1, 2024](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/124201.pdf) |
| State law | 30 of 130 scored: 18 common to all lines, 12 property and casualty | [Content outlines 124201](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/124201.pdf) |
| Pass mark | 70 on a 0 to 100 scale; a combination exam gets one score and must be passed as a whole | [Handbook 124200, score reporting](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/124200.pdf) |
| Retakes | Retake after 24 hours from the last attempt, with a new exam fee | [Handbook 124200](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/124200.pdf) |
| After passing | Apply for the license within 180 days of passing | [Handbook 124200](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/124200.pdf) |
| Online testing | OnVUE online version OPSD_PropCas46 | [Handbook 124200](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/124200.pdf) |

### Content outline (130 scored)
General (100): I Types of property policies 22; II Property terms and related concepts 15; III Property policy provisions and contract law 13; IV Types of casualty policies, bonds and related terms 23; V Casualty terms and related concepts 15; VI Casualty policy provisions 12.
South Dakota (30): I Statutes common to all lines 18 (same topics as the life and health outline: Director of Insurance, insurer definitions, licensing, producer duties, guaranty association, unfair trade and claims practices, policy delivery, fraud); II Property and casualty 12 (binders; suit against insurer; rating; certificates of insurance; valued policy law; flood insurance rate maps; marine and transportation; cancellation and nonrenewal; surplus lines; the automobile assigned risk plan; private passenger auto UM and UIM, financial responsibility, cancellation and nonrenewal; workers' compensation exclusive remedy, coverage, injuries, occupational disease, benefits, second injury fund, self-insurance, cancellation).

## Chosen form
130 items = 100 national picks + 30 South Dakota items at the outline's state weights (18 common, 12 property and casualty). The combined exam is offered as its own test, so no combining was needed; pretest items are not modeled. Pass mark 70 percent on one combined score.

National picks: the general outline has the same six areas and weights as the Texas, Georgia and South Carolina Pearson VUE P&C outlines, and South Carolina's form has the same 130 scored items, so the South Carolina selection of 100 is reused, each pick checked against South Dakota law. No pick conflicts, and no wording override was needed: the South Carolina overrides named South Carolina and were not carried over.

## Law sources (official current text)
Statutes: South Dakota Codified Laws on the South Dakota Legislature's site, one section per page at https://sdlegislature.gov/api/Statutes/<section>.html?all=true, read with WebFetch on 2026-12-13 (Title 58 insurance, SDCL 32-35-70 financial responsibility, SDCL 62-3-2 and 62-4-2 workers' compensation). Each cited section's history line was read; none shows a 2025 or 2026 session law. The latest are SDCL 58-1-2 (SL 2022) and 58-4-28.1 (SL 2014); the auto sections were last amended between 1983 and 2004, SDCL 58-10-10 in 2009 and SDCL 62-3-2 in 2008. SDCL 58-11-49 was fetched twice to confirm, in the statute's words, that cancellation for nonpayment also needs twenty days' notice.

## Item sources

All 30 South Dakota questions are original. No question from an exam, practice test or prep guide was used. To rebuild, edit `tools/pnc/states/sd.json` and run `python3 -I tools/statefamily/build.py pnc`.

| Item | Authority |
|---|---|
| PCSD-SDREG-001 | [SDCL 58-4-28.1](https://sdlegislature.gov/api/Statutes/58-4-28.1.html?all=true) |
| PCSD-SDREG-002 | [SDCL 58-4-28.1](https://sdlegislature.gov/api/Statutes/58-4-28.1.html?all=true) |
| PCSD-SDREG-003 | [SDCL 58-30-167](https://sdlegislature.gov/api/Statutes/58-30-167.html?all=true) |
| PCSD-SDREG-004 | [SDCL 58-30-167](https://sdlegislature.gov/api/Statutes/58-30-167.html?all=true) |
| PCSD-SDREG-005 | [SDCL 58-1-2](https://sdlegislature.gov/api/Statutes/58-1-2.html?all=true) |
| PCSD-SDLIC-001 | [SDCL 58-30-165](https://sdlegislature.gov/api/Statutes/58-30-165.html?all=true) |
| PCSD-SDLIC-002 | [SDCL 58-30-157](https://sdlegislature.gov/api/Statutes/58-30-157.html?all=true) |
| PCSD-SDLIC-003 | [SDCL 58-30-154](https://sdlegislature.gov/api/Statutes/58-30-154.html?all=true) |
| PCSD-SDLIC-004 | [SDCL 58-30-116](https://sdlegislature.gov/api/Statutes/58-30-116.html?all=true) |
| PCSD-SDLIC-005 | [SDCL 58-30-116](https://sdlegislature.gov/api/Statutes/58-30-116.html?all=true) |
| PCSD-SDLIC-006 | [SDCL 58-30-111](https://sdlegislature.gov/api/Statutes/58-30-111.html?all=true) |
| PCSD-SDLIC-007 | [SDCL 58-30-193](https://sdlegislature.gov/api/Statutes/58-30-193.html?all=true) |
| PCSD-SDLIC-008 | [SDCL 58-30-176](https://sdlegislature.gov/api/Statutes/58-30-176.html?all=true) |
| PCSD-SDLIC-009 | [SDCL 58-30-180](https://sdlegislature.gov/api/Statutes/58-30-180.html?all=true) |
| PCSD-SDLIC-010 | [SDCL 58-30-91](https://sdlegislature.gov/api/Statutes/58-30-91.html?all=true) |
| PCSD-SDUTP-001 | [SDCL 58-30-88](https://sdlegislature.gov/api/Statutes/58-30-88.html?all=true) |
| PCSD-SDUTP-002 | [SDCL 58-33-37](https://sdlegislature.gov/api/Statutes/58-33-37.html?all=true) |
| PCSD-SDUTP-003 | [SDCL 58-33-8](https://sdlegislature.gov/api/Statutes/58-33-8.html?all=true) |
| PCSD-SDPC-001 | [SDCL 58-11-30](https://sdlegislature.gov/api/Statutes/58-11-30.html?all=true) |
| PCSD-SDPROP-001 | [SDCL 58-10-10](https://sdlegislature.gov/api/Statutes/58-10-10.html?all=true) |
| PCSD-SDPROP-002 | [SDCL 58-10-10](https://sdlegislature.gov/api/Statutes/58-10-10.html?all=true) |
| PCSD-SDAUTO-001 | [SDCL 32-35-70](https://sdlegislature.gov/api/Statutes/32-35-70.html?all=true) |
| PCSD-SDAUTO-002 | [SDCL 58-11-9](https://sdlegislature.gov/api/Statutes/58-11-9.html?all=true) |
| PCSD-SDAUTO-003 | [SDCL 58-11-9.5](https://sdlegislature.gov/api/Statutes/58-11-9.5.html?all=true) |
| PCSD-SDAUTO-004 | [SDCL 58-11-49](https://sdlegislature.gov/api/Statutes/58-11-49.html?all=true) |
| PCSD-SDAUTO-005 | [SDCL 58-11-51](https://sdlegislature.gov/api/Statutes/58-11-51.html?all=true) |
| PCSD-SDAUTO-006 | [SDCL 58-11-47](https://sdlegislature.gov/api/Statutes/58-11-47.html?all=true), [SDCL 58-11-49](https://sdlegislature.gov/api/Statutes/58-11-49.html?all=true) |
| PCSD-SDAUTO-007 | [SDCL 58-11-53](https://sdlegislature.gov/api/Statutes/58-11-53.html?all=true) |
| PCSD-SDWC-001 | [SDCL 62-4-2](https://sdlegislature.gov/api/Statutes/62-4-2.html?all=true) |
| PCSD-SDWC-002 | [SDCL 62-3-2](https://sdlegislature.gov/api/Statutes/62-3-2.html?all=true) |

## National exclusions and overrides
No national pick was excluded and none carries a wording override.

Checked and left alone: split limits 25/50/25 (PC-AUTO-005) match South Dakota's minimums (SDCL 32-35-70); the UIM explanation (PC-AUTO-017) matches South Dakota's limit of the insured's UIM limits less what the at-fault insurer paid (SDCL 58-11-9.5); the binder item (PC-GEN-028) agrees with SDCL 58-11-29 and 58-11-30; the valued policy item (PC-POL-028) agrees with SDCL 58-10-10; the workers' compensation items PC-LIA-015 and PC-LIA-020 agree with SDCL 62-3-2; the alien insurer item (PC-GEN-024) agrees with SDCL 58-1-2(1). The FAIR plan item (PC-OTH-014) is general knowledge; no South Dakota FAIR plan statute was found in the chapter indexes read, and the national explanation describes FAIR plans in general.

## Facts considered and not used
- Uninsured and underinsured motorist caps of $100,000 per person and $300,000 per accident unless the insured asks for more (SDCL 58-11-9, 58-11-9.4): used only inside the UM item's options.
- False claim grades below $1,000 ($400 or less a Class 2 misdemeanor, over $400 and under $1,000 a Class 1 misdemeanor, SDCL 58-33-37) appear only in the felony item's explanation.
- Promotional gifts up to $100 (SDCL 58-33-74) and the guaranty association summary (58-29C-62) are asked in the life and health bank instead.
- Temporary license eligibility (58-30-165), assumed name notice before use (58-30-164) and the Class 2 misdemeanor for violating a cease and desist order (58-33-45): verified, left out to keep the common items at eighteen.
- Valued policy exceptions (builder's risk, commercial blanket forms, renewals unchanged): not asked.
- Not read and not asked: surplus lines (chapter 58-32), rating (58-24), certificates of insurance, suit limitations against property insurers, marine and transportation, the second injury fund and workers' compensation benefit amounts, and the P&C guaranty association (58-29A).

## Category counts
| Category | National | South Dakota | Total |
|---|---|---|---|
| pcGeneral | 26 | 19 | 45 |
| pcPolicy | 26 | 2 | 28 |
| pcHomeowners | 14 | 0 | 14 |
| pcAuto | 10 | 7 | 17 |
| pcCommercial | 11 | 0 | 11 |
| pcLiability | 8 | 2 | 10 |
| pcOther | 5 | 0 | 5 |
| Total | 100 | 30 | 130 |

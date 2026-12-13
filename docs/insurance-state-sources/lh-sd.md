# South Dakota Life, Accident and Health or Sickness producer exam (InsSD_LAH45): sources (all accessed 2026-12-13)

The agent proxy refused curl to pearsonvue.com and dlr.sd.gov (HTTP 403), so no PDF could be checked with pdftotext. Every source below was read with WebFetch, which returns a model summary of the page plus short verbatim quotes (about 125 characters each); several pages came back as the tool's stored copy, retrieved between September and December 2026. Key numbers were asked for as exact statutory words, and the one number that looked unusual (the 20-day auto cancellation notice for nonpayment) was fetched a second time and confirmed verbatim.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | South Dakota Division of Insurance, which sets the passing score | [Candidate handbook 124200, Aug 2026, rev. 11/2026](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/124200.pdf) |
| Vendor | Pearson VUE | [Pearson VUE South Dakota insurance page](https://www.pearsonvue.com/us/en/sd/insurance.html) |
| Exams | Life (InsSD_Life41) and Accident & Health or Sickness (InsSD_Health42) are offered separately; InsSD_LAH45 combines both lines | [Handbook 124200, exam table](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/124200.pdf) |
| Exam and time | InsSD_LAH45: 145 questions in 150 minutes; each single line is 85 questions in 120 minutes | [Handbook 124200](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/124200.pdf) |
| Scored items | 130 scored (100 general + 30 South Dakota) plus 15 pretest items (10 general, 5 state) | [Content outlines 124201, effective March 1, 2024](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/124201.pdf) |
| State law | 30 of 130 scored: 8 common to all lines, 8 life only, 14 accident and health only | [Content outlines 124201](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/124201.pdf) |
| Pass mark | 70 on a 0 to 100 scale; a combination exam gets one score and must be passed as a whole | [Handbook 124200, score reporting](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/124200.pdf) |
| Retakes | Retake after 24 hours from the last attempt, with a new exam fee | [Handbook 124200](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/124200.pdf) |
| After passing | Apply for the license within 180 days of passing | [Handbook 124200](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/124200.pdf) |
| Online testing | OnVUE online version OPSD_LAH45; the Life exam alone is test center only | [Handbook 124200](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/124200.pdf) |

### Content outline (130 scored)
General (100): I Types of life policies 15; II Life provisions, riders, options and exclusions 15; III Completing the application, underwriting and delivering policies 12; IV Retirement and other insurance concepts 8; V Types of health policies 16; VI Health policy provisions, clauses and riders 15; VII Social insurance 6; VIII Other insurance concepts 5; IX Field underwriting procedures 8.
South Dakota (30): I Statutes common to all lines 8 (Director of Insurance powers, hearings, penalties and cease and desist; insurer definitions; licensing, including temporary, nonresident and business entity licenses, CE, address change, renewal, reinstatement and appointments; producer duties, including fiduciary duty and reporting; the life and health guaranty association and its advertising ban; unfair trade and claims practices; policy delivery; insurance fraud); II Life only 8 (advertising, illustrations, insurable interest, military sales; replacement; individual life free look, grace, loans, assignment; group life underwriting, conversion and dependents; annuity suitability and best interest and variable products); III Accident and health only 14 (dependent, newborn and disabled child eligibility; alcoholism, chiropractic and diabetes benefits; advertising; COBRA and state continuation and conversion; Medicare supplement; long-term care; small employer plans; ACA rules).

## Chosen form
130 items = 100 national picks + 30 South Dakota items at the outline's state weights (8 common, 8 life, 14 accident and health). South Dakota offers the combined line as its own exam (InsSD_LAH45), so no combining was needed; pretest items are not modeled. Pass mark 70 percent; the handbook gives a combination exam one score, so no separate part pass line is set.

National picks: the Pearson VUE general outline has the same nine areas and weights as the Texas, Georgia and South Carolina outlines, and South Carolina's form has the same 130 scored items (100 general, 30 state), so the South Carolina selection of 100 was the starting point and each pick was checked against South Dakota law. One pick was dropped and one added in the same category (see below). LH-TYPE-016 and LH-ANN-004 stay out as in Georgia and South Carolina: SDCL 58-30-116 treats variable contracts as a separate qualification, so "life license plus FINRA registration" would be an incomplete key.

## Law sources (official current text)
Statutes: South Dakota Codified Laws on the South Dakota Legislature's site, one section per page at https://sdlegislature.gov/api/Statutes/<section>.html?all=true (chapter index pages at https://sdlegislature.gov/api/Statutes/<chapter>.html), read with WebFetch on 2026-12-13. Each cited section's history (Source) line was read for 2025 and 2026 session laws; none of the cited sections shows one. The latest amendments among them are SDCL 58-1-2 (SL 2022, ch 180), 58-29C-62 (SL 2020, ch 210) and 58-33-74 (SL 2019, ch 215). Whole-chapter pages are cut at 120,000 characters by the fetch tool and mostly list captions, so every item rests on a single-section page.
Rules: Administrative Rules of South Dakota on the same site (https://sdlegislature.gov/api/Rules/20:06:08:60.html and 20:06:08:63), the 2012 replacement rules (39 SDR 55, effective October 4, 2012).

## Item sources

All 30 South Dakota questions are original and rest on the sections below. No question from an exam, practice test or prep guide was used. To rebuild, edit `tools/insurance/states/sd.json` and run `python3 -I tools/statefamily/build.py insurance`.

| Item | Authority |
|---|---|
| LHSD-SDREG-001 | [SDCL 58-4-28.1](https://sdlegislature.gov/api/Statutes/58-4-28.1.html?all=true) |
| LHSD-SDLIC-001 | [SDCL 58-30-165](https://sdlegislature.gov/api/Statutes/58-30-165.html?all=true) |
| LHSD-SDLIC-002 | [SDCL 58-30-116](https://sdlegislature.gov/api/Statutes/58-30-116.html?all=true) |
| LHSD-SDLIC-003 | [SDCL 58-30-154](https://sdlegislature.gov/api/Statutes/58-30-154.html?all=true) |
| LHSD-SDLIC-004 | [SDCL 58-30-194](https://sdlegislature.gov/api/Statutes/58-30-194.html?all=true) |
| LHSD-SDLIC-005 | [SDCL 58-30-176](https://sdlegislature.gov/api/Statutes/58-30-176.html?all=true), [SDCL 58-30-180](https://sdlegislature.gov/api/Statutes/58-30-180.html?all=true) |
| LHSD-SDGUA-001 | [SDCL 58-29C-62](https://sdlegislature.gov/api/Statutes/58-29C-62.html?all=true) |
| LHSD-SDUTP-001 | [SDCL 58-33-74](https://sdlegislature.gov/api/Statutes/58-33-74.html?all=true), [SDCL 58-33-24](https://sdlegislature.gov/api/Statutes/58-33-24.html?all=true) |
| LHSD-SDLIF-006 | [SDCL 58-16-39](https://sdlegislature.gov/api/Statutes/58-16-39.html?all=true) |
| LHSD-SDLIF-007 | [ARSD 20:06:08:60](https://sdlegislature.gov/api/Rules/20:06:08:60.html), [SDCL 58-15-8.1](https://sdlegislature.gov/api/Statutes/58-15-8.1.html?all=true) |
| LHSD-SDLIF-008 | [ARSD 20:06:08:60](https://sdlegislature.gov/api/Rules/20:06:08:60.html) |
| LHSD-SDLIF-001 | [SDCL 58-15-8.1](https://sdlegislature.gov/api/Statutes/58-15-8.1.html?all=true), [ARSD 20:06:08:60](https://sdlegislature.gov/api/Rules/20:06:08:60.html) |
| LHSD-SDLIF-002 | [SDCL 58-15-13](https://sdlegislature.gov/api/Statutes/58-15-13.html?all=true), [SDCL 58-17-17](https://sdlegislature.gov/api/Statutes/58-17-17.html?all=true) |
| LHSD-SDLIF-003 | [SDCL 58-15-22](https://sdlegislature.gov/api/Statutes/58-15-22.html?all=true) |
| LHSD-SDLIF-004 | [SDCL 58-15-15](https://sdlegislature.gov/api/Statutes/58-15-15.html?all=true) |
| LHSD-SDLIF-005 | [SDCL 58-15-15.6](https://sdlegislature.gov/api/Statutes/58-15-15.6.html?all=true) |
| LHSD-SDAH-008 | [SDCL 58-17-30.6](https://sdlegislature.gov/api/Statutes/58-17-30.6.html?all=true) |
| LHSD-SDAH-009 | [SDCL 58-18B-1](https://sdlegislature.gov/api/Statutes/58-18B-1.html?all=true) |
| LHSD-SDAH-010 | [SDCL 58-18B-1](https://sdlegislature.gov/api/Statutes/58-18B-1.html?all=true) |
| LHSD-SDAH-011 | [SDCL 58-18C-1](https://sdlegislature.gov/api/Statutes/58-18C-1.html?all=true) |
| LHSD-SDAH-001 | [SDCL 58-17-11](https://sdlegislature.gov/api/Statutes/58-17-11.html?all=true) |
| LHSD-SDAH-002 | [SDCL 58-17-17](https://sdlegislature.gov/api/Statutes/58-17-17.html?all=true) |
| LHSD-SDAH-003 | [SDCL 58-17-29](https://sdlegislature.gov/api/Statutes/58-17-29.html?all=true), [SDCL 58-17-15](https://sdlegislature.gov/api/Statutes/58-17-15.html?all=true) |
| LHSD-SDAH-004 | [SDCL 58-17-30.2](https://sdlegislature.gov/api/Statutes/58-17-30.2.html?all=true) |
| LHSD-SDAH-005 | [SDCL 58-17-30.2](https://sdlegislature.gov/api/Statutes/58-17-30.2.html?all=true) |
| LHSD-SDAH-006 | [SDCL 58-17-30.4](https://sdlegislature.gov/api/Statutes/58-17-30.4.html?all=true) |
| LHSD-SDAH-007 | [SDCL 58-17-30.1](https://sdlegislature.gov/api/Statutes/58-17-30.1.html?all=true) |
| LHSD-SDAH-012 | [SDCL 58-17A-8](https://sdlegislature.gov/api/Statutes/58-17A-8.html?all=true) |
| LHSD-SDAH-013 | [SDCL 58-17A-3](https://sdlegislature.gov/api/Statutes/58-17A-3.html?all=true) |
| LHSD-SDAH-014 | [SDCL 58-17B-9](https://sdlegislature.gov/api/Statutes/58-17B-9.html?all=true) |

## National exclusions and overrides
Excluded (key wrong or unsafe in South Dakota):
- LH-PROV-008: SDCL 58-15-10 makes a life policy incontestable after two years except for nonpayment of premium or fraud by the applicant or insured. The item keys payment after a deliberately hidden heart condition, which South Dakota lets the insurer contest as fraud, so the key is not safe here. Replaced in lifeProvisions by LH-PROV-026 (fixed amount settlement option), which does not depend on state law.

Overrides (wording only, keys and ids unchanged):
- LH-REG-002, LH-REG-003: stems moved from Florida and Texas to South Dakota; explanations cite the SDCL 58-1-2 definitions of alien, foreign and authorized insurers.
- LH-GEN-017: the same option change as Georgia and South Carolina (option A "Waiver" replaced with "Indemnity", explanation rewritten), because the national explanation itself says the insurer waived a right, which made Waiver a second defensible answer. No state content.
- LH-PROV-004: explanation states South Dakota's thirty-day life grace period and the deduction of the overdue premium (SDCL 58-15-13); the national text said 30 or 31 days.
- LH-PROV-005: explanation states the three-year reinstatement right and its conditions (SDCL 58-15-22).

Checked and left alone: entire contract (LH-PROV-001, SDCL 58-15-8); misstatement of age (LH-PROV-009, SDCL 58-15-9); group life conversion within 31 days without evidence of insurability (LH-LIFE-016, SDCL 58-16-39); health grace periods of 7, 10 and 31 days (LH-HPRV-001, SDCL 58-17-17); two-year time limit on certain defenses (LH-HPRV-006, SDCL 58-17-15); physical examination and autopsy is a required provision (LH-HPRV-008, the SDCL 58-17-28 caption says so; the national NAIC wording is kept). LH-HPRV-002 (reinstatement, SDCL 58-17-19), LH-HPRV-010 (misstatement of age, 58-17-33), LH-HPRV-012 (unpaid premium, 58-17-37) and LH-HTYP-028 (long-term care renewability, 58-17B-5) follow the NAIC model provisions; only the South Dakota captions were read, and none suggests a different rule.

## Facts considered and not used
- Temporary license eligibility (surviving spouse or personal representative, business entity member, a producer's designee on active military duty, SDCL 58-30-165): used only for the duration item.
- Suspected fraud reporting (SDCL 58-33-76) is permissive ("may notify"), so no item asks for a reporting duty or deadline.
- Uninsured and underinsured motorist caps, false claim penalty grades and other P&C facts are in pc-sd.md.
- Diabetes education limits (two comprehensive programs per lifetime, eight follow-up visits a year, SDCL 58-17-1.2), Medicare supplement refund timing (within 30 days of the returned policy, 58-17A-8) and the delivery receipt rules (policy presumed received 10 days after mailing, records kept 5 years, 58-17-11.1): accurate but left out to keep the accident and health items at fourteen.
- Not read in full and not asked: annuity suitability and best interest rules, military sales (SDCL 58-33-117 to 129), the guaranty association dollar limits (58-29C-46), state conversion rights after divorce (58-17-2.2) and the ACA topics, which are federal.

## Category counts
| Category | National | South Dakota | Total |
|---|---|---|---|
| insuranceRegulation | 7 | 8 | 15 |
| generalInsurance | 9 | 0 | 9 |
| lifeBasics | 7 | 3 | 10 |
| lifePolicyTypes | 10 | 0 | 10 |
| lifeProvisions | 14 | 5 | 19 |
| annuitiesRetirement | 7 | 0 | 7 |
| healthBasics | 12 | 4 | 16 |
| healthProvisions | 15 | 7 | 22 |
| healthPolicyTypes | 19 | 3 | 22 |
| Total | 100 | 30 | 130 |

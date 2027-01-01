# US real estate: wording review, 2026-11-28

Primary national references include the California DRE Reference Book
(https://www.dre.ca.gov/Publications/ReferenceBook.html), CFPB mortgage disclosures
(https://www.consumerfinance.gov/owning-a-home/loan-estimate/), and EPA lead disclosures
(https://www.epa.gov/lead/real-estate-disclosures-about-potential-lead-hazards).

This pass shortens stems and options in the national bank and every currently supported
state bank. It preserves the tested concepts, substantive exceptions, numerical inputs,
correct-answer positions, and IDs. Scenarios remain scenarios. Necessary qualifications
are kept even when they prevent a short stem. Full statutory names and citations generally
remain in the explanations rather than being repeated in the question.

Official material read and item-specific clarifications are recorded in:

- [National](national-sources.md)
- [California and New Jersey](ca-nj-sources.md)
- [New York and Pennsylvania](ny-pa-sources.md)
- [Massachusetts and Maryland](ma-md-sources.md)
- [Arizona, Colorado, Florida, Georgia, Illinois, Louisiana, Missouri, Tennessee, Texas and Washington](west-south-sources.md)
- [Michigan, North Carolina, Ohio and Virginia](mid-atlantic-sources.md)

The existing exam outlines and item-to-statute maps under `docs/re-state-sources/` remain
the historical provenance. This is an editorial review against the listed primary texts,
not a claim that every unrelated provision in each state's law has been re-audited.

## Stem-echo and explanation-label fixes, 2026-11-29

Wording only. No answer key, answer position, question ID, category, calculation input or
legal rule changed, and no new fact was added, so no new source was needed; each row still
rests on the official text already recorded for it (fetched 2026-11-28 and listed in the
files linked above). Shortening on 2026-11-28 had left the key as the only option repeating a distinctive
stem word in more rows: by the CI stem-echo rule (`tools/check_option_reuse.py`, key alone
shares the most stem words) the 21 banks went from 199 such rows before the shortening to
287 after it, and now 60. Each fix rewords the key or a distractor, or drops the echoed word
from the stem, so two or more options tie or none echoes. Stems stay short. Every changed
national row propagates to the state copies that inherit it.

National rows and the sources they rely on:

- CON-004 (recording versus validity), OWN-018 (delivery and acceptance), OWN-023 (recording
  acts, later good-faith purchaser) and OWN-024 (owner's versus lender's title policy): DRE
  Reference Book chapters 5 to 7.
- PROP-001 (fixture tests), PROP-015 (recorded plat) and PROP-026 (easement appurtenant runs
  with the land): DRE Reference Book chapters 4 and 5.
- CON-040 (agency disclosure before confidential information): DRE Reference Book chapter 10.
- FIN-003 (lien theory; the lien is the lender's security interest): DRE Reference Book
  chapter 12.
- OWN-008 (life estate pur autre vie): DRE Reference Book chapter 5.
- VAL-015 (value-contingent fee), VAL-025 (gross income multiplier uses all income, now "total
  yearly revenue"), VAL-026 (broker price opinion; the stem now says "an agent") and VAL-027
  (FIRREA credentialed appraiser): DRE Reference Book chapter 15. VAL-013 now says "valuation
  independence", the title of Regulation Z 1026.42, which is its recorded source.
- DISC-001 (EPA pamphlet and disclosure of known hazards): EPA lead disclosure page. DISC-011
  (Phase I for the innocent landowner defense) and DISC-012 (soil and groundwater sampling
  after a Phase I finding): EPA innocent landowners and brownfields pages.

Explanations that named people or labels no longer in the stem were fixed: OWN-023 and its
AZ, LA, NC, TN, TX, VA and WA overrides now say "the first buyer" and "the later buyer"
instead of Buyer 1 and Buyer 2 (state statutes as already cited in each explanation:
A.R.S. 33-412, La. Civil Code 1839 and 2442, G.S. 47-18, Tenn. Code Ann. 66-26-103, Property
Code 13.001, Va. Code 55.1-407, RCW 65.08.070); PROP-026 no longer names neighbor B;
CA R3-FAIR-001 now shows the $3,000 - $2,400 = $600 tenant share before the 3x test (Gov. Code
12955, DRE related-code excerpts); NJ RG-RTF-002 now shows each tier of the over-$350,000
schedule (Division of Taxation realty transfer fee page).

State rows (sources as cited in each explanation and listed in the state source files):

- CA: PROP-026 and OWN-018 overrides (Reference Book chapter 5), R4-MLO-DRE-SPONSOR-001
  (Commissioner's Regulation 2756, DRE Commissioner Regulations), HAZARD-001 (Civil Code 1103.2), R5-FAIR-PRIVACY-001 (CRD
  housing guidance).
- CO: COTRS-002 (Commission Rule 5.5). IL: ILDSC-008 (765 ILCS 77/25). LA: LACOM-005
  (LAC 46:LXVII, 1703). MD: MDCND-006 (COMAR 09.11.02.03C), MDETH-003 (COMAR 09.11.02.02C).
  MI: MIACT-001 (MCL 339.2512(1)(k)(v)). MO: MOGEN-002 (20 CSR 2250-2.040). NC: NCAGY-014
  (Rule 58A .0104(k)). OH: OHGOV-004 (ORC 4735.12(E)). TN: TNADV-004 (Rule 1260-02-.12(5)).
  TX: TXAGY-006 (Occupations Code 1101.651(d)). VA: VADSC-001 (Code 55.1-703).
- NJ: PROP-026 override, SH-GAP-FHA-001 and SH-GAP-BRIDGE-002 (national finance references),
  RG-PROBATE-002, ALL-RG-ADA-002 (ADA Title III supplement), REBATE-AFFILIATE-CONDITION-001 and
  REBATE-ELIGIBLE-RECIPIENT-001 (P.L. 2009 c.273, 45:15-16a), OUT-OF-STATE-DEVELOPMENT-SCOPE-001
  (Real Estate Sales Full Disclosure Act, REC portal).
- NY: NYAGY-005 (RPL 443) and NYLIC-009 (solicitation and cease-and-desist rules), both in the
  DOS Real Estate License Law compilation.
- PA: PAAGY-002 (RELRA 608(c), 49 Pa. Code 35.339), PAAGY-008 (RELRA 606.1(b)(1), 35.281(c)),
  PAREG-003 (35.307(a)), PAMSC-001 (68 Pa.C.S. 7303).

The 60 remaining echo rows predate the shortening and were left as they were.

## Official recheck for 2027

- 2027-01-01: Pearson VUE national outline 094401 (effective March 1, 2025), https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/094401.pdf: 80 scored + 5 pretest, sales items 11/9/11/16/10/9/7/7. PSI Georgia bulletin 4672 (7/1/2026): 11 areas, contracts 19%, agency 13%. Conclusion: Pearson VUE weights unchanged; our claim that PSI matches them is wrong.

## Official recheck for 2027

- 2027-01-01 (repair): The page no longer says the PSI outline matches Pearson VUE, and gives PSI counts as 80 to 100. Source: https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/094401.pdf

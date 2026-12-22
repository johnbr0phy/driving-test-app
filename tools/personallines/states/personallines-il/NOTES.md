# Illinois personal lines: unfinished, stopped 2026-12-22

**Done:** the state was checked and is worth building. The exam facts below were read on the
official pages that day. The family, the national bank and `tools/personallines/core.json` (verified
citations for all 200 national questions) are in place.

**Not done:** everything else. No question, state source file, `row.json`, reader round or evidence
record exists. The build was stopped during research to save credits, not because of a fault.

**To carry on:** run the saved workflow `state-family-versions` with family and folder
`personallines`, stem `personal-lines-insurance`, prefix `PLINS`, tag `PERSONALLINES`,
`coreReady: true` and this state, then the second source read. Check the facts below again first.
Rules for the bank: at least 6 questions reused from the national bank, no quote with a row of
leader dots, no commercial lines, nothing copied from the pnc, txpersonal or flpersonal banks.

## Exam facts

Vendor: Pearson VUE for the Illinois Department of Insurance. Personal lines is TWO separately scheduled exams, both required and both to be passed within 90 days: GEN-Pers55 'IL Personal Line General' (75 scored + 5 pretest, 90 minutes) and STATE-Pers55 'IL Personal Lines State' (37 scored, 45 minutes; the personal lines state outline prints no pretest count). Together 112 scored, 135 minutes. Pass mark: reported score of 70 on each exam, on a 0-100 scale that the handbook says is not a percentage. Bulletins: 'Illinois Insurance Content Outlines' #121402, 10/2026: https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121402.pdf ; 'Illinois Insurance Candidate Handbook' #121400, August 2026: https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121400.pdf ; vendor page https://www.pearsonvue.com/us/en/il/insurance.html . REPLACEMENT CHECK: #121402 holds one set for exams before January 1, 2027 and one for exams on or after it. I diffed both personal lines outlines: same scored counts, section weights and topics; the only content difference is that the 2027 state set drops Auto item 13 'Financial/Safety responsibility filing' (625 ILCS 5/7-317, still cited under item 6, the financial responsibility surcharge). So the exam itself is not being replaced; build to the 2027 outline. GENERAL

OUTLINE (75): I Types of property policies 10; II Types of casualty policies 13; III P&C insurance terms and related concepts and IV P&C policy provisions and contract law share the other 52, whose split I did not read out: take the two figures from the PDF, 2027 'PERSONAL LINES-GENERAL'. STATE

OUTLINE (37): I Statutes common to all lines 22 (Director 1-2; license and registration 5-13; fiduciary 1-3; commissions 0-1; disclosure 0-1; marketing practices 2-6; Guaranty Fund 0-1); II Common to P&C 5 (renewal, nonrenewal, cancellation, certificates 1-4; premium finance 0-1; Claims Fraud Prevention 0-1; credit information 0-1; hate crimes 0-1); III Personal lines only 10 (rejection by location 0-1; FAIR Plan 0-2; mine subsidence 0-2; customer affairs department 0-1; auto 5-8).

STATE-LAW SHARE: 37 of 112 scored, about 33%, its own exam.

LAW SITES (tested today): ilga.gov omits an intermediate certificate, so plain curl fails; it opens with TLS verification kept on after adding Sectigo's public intermediate (http://crt.sectigo.com/SectigoPublicServerAuthenticationCAOVR40.crt, which verifies against the existing roots) to a temporary CA bundle: https://www.ilga.gov/Documents/legislation/ilcs/documents/021500050K143.17.htm and https://www.ilga.gov/agencies/JCAR/EntirePart?titlepart=05000919 both returned 200 with real text. No login or bot block.

DATE NOTE: docs/insurance-state-sources/pc-il.md records changes effective January 1, 2027 to 5/143.17 (nonrenewal notice 30 to 60 days), 5/524 (FAIR Plan statewide), 5/801.1 and 5/805.1 (mine subsidence) and 625 ILCS 5/7-601, and July 1, 2027 to 5/143.29 (defensive driving course 8 to 4 hours) and 5/143.17: re-read each before use.

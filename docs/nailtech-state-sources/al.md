# Alabama manicurist theory exam (accessed 2026-12-22)

State version `nailtech-al` of `nailtech`. Alabama uses the PSI National Manicurist / Nail Technician Theory test. The national Tigertest bank follows the NIC outline. This form follows the PSI scored topic weights, the same outline the California and Colorado versions use, and omits the 5 unscored items. Three shorter tests divide the same questions among them. All questions are original Tigertest material. No actual, sample or third-party prep questions were used.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Alabama Board of Cosmetology and Barbering | https://www.aboc.alabama.gov/exams/exam-requirements-fees |
| Vendor | PSI (PSI account alcos) | https://test-takers.psiexams.com/alcos |
| Exam name | PSI National Manicurist Theory test, also called Nail Technician Theory in the guide | https://test-takers.psiexams.com/api/content/bulletin/11441 |
| Bulletin | Alabama Manicurist test taker guide, NAIL TECH V1.0 EFF 5/1/26 (bulletin 11438 is the same text) | https://test-takers.psiexams.com/api/content/bulletin/11441 |
| Questions | 65 total, 60 scored and 5 unscored experimental | https://test-takers.psiexams.com/api/content/bulletin/11441 |
| Time | 90 minutes | https://test-takers.psiexams.com/api/content/bulletin/11441 |
| Passing score | At least 70% | https://test-takers.psiexams.com/api/content/bulletin/11441 and 250-X-6-.01(6), amended effective May 15, 2026, https://admincode.alaleg.gov/api/rule/250-X-6-.01 |
| Fees | Written $75, practical $130 | https://www.aboc.alabama.gov/exams/exam-requirements-fees |
| Retakes | As soon as the last result is released, within 24 months of the original application (250-X-6-.01(3) and (4)) | https://admincode.alaleg.gov/api/rule/250-X-6-.01 |
| State law section | None. The outline has no Alabama law domain. It names federal safety regulations (OSHA, EPA, FDA) under Safety. | https://test-takers.psiexams.com/api/content/bulletin/11441 |
| Practical exam | Alabama also requires a PSI practical test, 70% to pass. It is not modelled. | https://test-takers.psiexams.com/api/content/bulletin/11441 |

Neither the guide nor the Board's exam page announces a replacement test.

## Scored blueprint

PSI Alabama Manicurist test taker guide, V1.0 effective 5/1/26, pages 11 to 13 (content outline), fetched 2026-12-22. The outline gives percentages of the 60 scored questions. As items they are 30, 10.8, 6 and 13.2, rounded as in the other versions of the same PSI outline.

| Domain | PSI weight | Scored items |
|---|---:|---:|
| Safety and infection control | 50% | 30 |
| Client consultation and nail analysis | 18% | 11 |
| Skin care | 10% | 6 |
| Nail care | 22% | 13 |
| Total | 100% | 60 |

Practice uses `passPct` 70, which is 42 of 60.

## Alabama law

- Ala. Admin. Code r. 250-X-3-.02, Health and Public Safety Standards, amended effective October 15, 2026. https://admincode.alaleg.gov/api/rule/250-X-3-.02
- Code of Alabama 34-7B-1(15), definition of manicure, in the Board's PDF edition with amendments through May 15, 2026. https://www.aboc.alabama.gov/sites/default/files/2026-06/Rules%20and%20Regs%20Document%205.15.2026.pdf
- The Board's newest edition, with amendments through October 15, 2026, is a Word file only, which the evidence check cannot open. https://www.aboc.alabama.gov/sites/default/files/2026-10/RulesAndRegsDocument10152026.docx
- The wording of 34-7B-1(15) is the same in both editions. The PDF edition holds the older health and safety standards, so those are cited only from the state's own PDF of the amended rule.
- The 16 Alabama questions sit in the PSI domains and are not a law section.

## Question sources

The editable file `tools/nailtech/states/al.json` maps 16 existing questions by `nationalId` to `tools/nailtech/national.json` and holds 44 questions written for this form. A national question is reused only when `tools/nailtech/core.json` holds its citation and the answer is true in Alabama. All 16 carry their own wording and options in `al.json`, on the same subject. NAILAL-INF-009 now asks which chemical group benzalkonium chloride belongs to, NAILAL-DIS-010 asks where tinea unguium is found, NAILAL-STR-002 asks what the lunula is the edge of, NAILAL-MAN-012 asks for petrissage, NAILAL-MAN-018 asks what color red polish can leave on nails worn without a base coat, NAILAL-MAN-030 asks what the fine side of an emery board is for, and NAILAL-INF-010 asks which acid makes chlorine kill microbes. Citations to another state's board in the shared evidence were dropped, because the reworded questions do not rest on them.

The PSI guide supplies the outline and format. Its listed commercial textbooks were not used. The [source list](../../tools/nailtech/states/nailtech-al/sources.md) links every document. Every quotation was matched to its source on 2026-12-22.

## Not modelled

- The 5 unscored experimental questions.
- The PSI practical test.
- Alabama licensing law (hours, fees, renewal, inspections), because the theory outline does not test it.

## References by question

Questions appear in bank order.

| Question ID | References and topics |
|---|---|
| NAILAL-ALSAFE-001 | Ala. Admin. Code r. 250-X-3-.02, Paragraph (20). |
| NAILAL-ALSAFE-002 | Ala. Admin. Code r. 250-X-3-.02, Paragraph (20). |
| NAILAL-ALSAFE-003 | Ala. Admin. Code r. 250-X-3-.02, Paragraph (20). |
| NAILAL-ALSAFE-004 | Ala. Admin. Code r. 250-X-3-.02, Paragraph (4). |
| NAILAL-ALSAFE-005 | Ala. Admin. Code r. 250-X-3-.02, Paragraph (5). EPA Protecting the Health of Nail Salon Workers, Appendix, ingredients table, Ethyl methacrylate. |
| NAILAL-ALSAFE-006 | Ala. Admin. Code r. 250-X-3-.02, Paragraph (20). |
| NAILAL-ALSAFE-007 | Ala. Admin. Code r. 250-X-3-.02, Paragraph (27). |
| NAILAL-ALSAFE-008 | Ala. Admin. Code r. 250-X-3-.02, Paragraph (30)(d); Paragraph (30)(b). |
| NAILAL-ALSAFE-009 | Ala. Admin. Code r. 250-X-3-.02, Paragraph (30)(a); Paragraph (30)(b); Paragraph (30)(c). |
| NAILAL-ALSAFE-010 | Ala. Admin. Code r. 250-X-3-.02, Paragraph (34). |
| NAILAL-ALSAFE-011 | OpenStax Microbiology, Section 13.2, Autoclaves. |
| NAILAL-ALSAFE-012 | 29 CFR 1910.1200, Paragraph (g)(2)(i); Paragraph (g)(2)(xvi). |
| NAILAL-ALSAFE-013 | 29 CFR 1910.1030, Paragraph (g)(1)(i)(C); Paragraph (g)(1)(i)(E). |
| NAILAL-ALSAFE-014 | Ala. Admin. Code r. 250-X-3-.02, Paragraph (23). |
| NAILAL-ALSAFE-015 | 29 CFR 1910.1030, Paragraph (f)(2)(i). |
| NAILAL-ALSAFE-016 | EPA Protecting the Health of Nail Salon Workers, Gloves, page 5. |
| NAILAL-ALSAFE-017 | 29 CFR 1910.1200, Paragraph (g)(2)(viii) to (xi). |
| NAILAL-ALSAFE-018 | 29 CFR 1910.1200, Paragraph (c), definition of signal word. |
| NAILAL-ALSAFE-019 | 29 CFR 1910.155, Paragraph (c), Class B fire; Paragraph (c), Class A fire; Paragraph (c), Class C fire. |
| NAILAL-INF-005 | OpenStax Microbiology, Section 16.3, Contact Transmission; Section 16.3, Vector Transmission. |
| NAILAL-INF-002 | Related Science: Cosmetology (ERIC ED072245), Bacteriology unit, three general forms of bacteria. |
| NAILAL-ALSAFE-020 | OpenStax Microbiology, Section 13.3, Surfactants; Section 13.3, Figure 13.26. |
| NAILAL-ALSAFE-021 | 29 CFR 1910.1200, Appendix C, C.2.1.4. |
| NAILAL-INF-010 | OpenStax Microbiology, Section 13.3, Halogens; Section 13.3, Phenolics. |
| NAILAL-INF-009 | OpenStax Microbiology, Section 13.3, Surfactants. |
| NAILAL-ALSAFE-022 | EPA Protecting the Health of Nail Salon Workers, Appendix, ingredients table, Dibutyl phthalate; Appendix, ingredients table, Formalin. |
| NAILAL-ALSAFE-023 | EPA Protecting the Health of Nail Salon Workers, To minimize inhalation, page 2. |
| NAILAL-ALSAFE-024 | EPA foot spa procedures, Step-by-step instructions, After Each Client. |
| NAILAL-ALSAFE-025 | 29 CFR 1910.1030, Paragraph (d)(4)(iv)(A)(1); Paragraph (b), definition of contaminated laundry. |
| NAILAL-ALSAFE-026 | OpenStax Microbiology, Section 13.2, Autoclaves. |
| NAILAL-DIS-001 | MedlinePlus Nail abnormalities, Considerations; Causes, Infection and Diseases. |
| NAILAL-DIS-002 | MedlinePlus Nail abnormalities, Considerations. AAD 12 nail changes, Spoon-shaped nails. |
| NAILAL-DIS-012 | MedlinePlus Nail abnormalities, Considerations; Causes, Diseases. |
| NAILAL-DIS-010 | OpenStax Microbiology, Section 21.4, Table 21.3. |
| NAILAL-ALCONS-001 | Reinecke and Hinshaw, Nail health in women, Green nail; Onychomycosis. |
| NAILAL-STR-002 | PSSCIVE Beauty Therapist XI, Nail Structure, Nail Root. OpenStax Anatomy and Physiology 2e, Section 5.2, Nails. |
| NAILAL-ALCONS-002 | AAD Dip powder manicure, Tip on allergic reactions. |
| NAILAL-ALCONS-003 | AAD Manicure and pedicure safety, Tip on shaving the lower legs. |
| NAILAL-ALCONS-004 | Ala. Admin. Code r. 250-X-3-.02, Paragraph (13). |
| NAILAL-ALCONS-005 | AAD 12 nail changes, Table of nail colors. |
| NAILAL-ALCONS-006 | MedlinePlus Paronychia, Definition; Symptoms. MedlinePlus Nail abnormalities, Considerations. |
| NAILAL-ALSKIN-001 | Ala. Admin. Code r. 250-X-3-.02, Paragraph (8). |
| NAILAL-ALSKIN-002 | Alabama Cosmetology Act and Rules, 2026 Edition, Code of Alabama 34-7B-1(15), definition of manicure, page 1. |
| NAILAL-ALSKIN-003 | Ala. Admin. Code r. 250-X-3-.02, Paragraph (15). |
| NAILAL-MAN-011 | Ntoumas and others, relaxation massage trial (PMC11765054), Section 2.6.1, Relaxation Massage. |
| NAILAL-MAN-012 | Ntoumas and others, relaxation massage trial (PMC11765054), Section 2.6.1, Relaxation Massage. |
| NAILAL-ALSKIN-004 | OpenStax Anatomy and Physiology 2e, Section 5.1, Stratum Lucidum; Section 5.1, The Epidermis. |
| NAILAL-ALNAIL-001 | Ala. Admin. Code r. 250-X-3-.02, Paragraph (6). |
| NAILAL-CHM-019 | OpenStax Organic Chemistry, Section 31.1, anionic polymerization and super glue. |
| NAILAL-ENH-039 | Reinecke and Hinshaw, Nail health in women, Nail cosmetics and skin cancer. |
| NAILAL-CON-011 | AAD Artificial nails, Introduction. |
| NAILAL-MAN-030 | PSSCIVE Beauty Therapist XI, Equipment, Emery board; Equipment, 3-way buffer; Equipment, Nail buffer. |
| NAILAL-ALNAIL-002 | AAD Manicure and pedicure safety, Tip on strengthening polishes. |
| NAILAL-ALNAIL-003 | AAD Dip powder manicure, Give your nails time to recover. |
| NAILAL-ALNAIL-004 | AAD Removing gel nail polish, Letting gel polish grow out. |
| NAILAL-ALNAIL-005 | EPA Protecting the Health of Nail Salon Workers, Appendix, ingredients table, Benzoyl peroxide. |
| NAILAL-ALNAIL-006 | PSSCIVE Beauty Therapist XI, Step-by-step manicure, step 11. |
| NAILAL-ALNAIL-007 | EPA Protecting the Health of Nail Salon Workers, Factsheet on liquid methyl methacrylate monomer, page v. |
| NAILAL-ALNAIL-008 | AAD Artificial nails, Tip on curing lights. |
| NAILAL-MAN-018 | AAD 12 nail changes, Yellow nails. |

## Questions added from other state banks

`data/universal/nailtech-al.json` lists 140 general questions of 39 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 60 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `NAILAL-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.

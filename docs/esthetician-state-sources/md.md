# Maryland esthetician theory exam (accessed 2026-12-22)

State version `esthetician-md` of `esthetician`. The Maryland State Board of Cosmetologists uses PSI. The national Tigertest bank follows the NIC outline. This form follows the scored topic counts of the PSI National Esthetician Theory test that Maryland uses, the same outline as `esthetician-ca`, and omits the 10 unscored items. Three shorter tests divide the same questions among them. All questions are original Tigertest material. No actual, sample or third-party prep questions were used.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Maryland State Board of Cosmetologists, Maryland Department of Labor | https://labor.maryland.gov/License/cos/cosexam.shtml |
| Exam vendor | PSI Services | https://labor.maryland.gov/License/cos/cosexam.shtml |
| Exam name | PSI National Esthetician Theory test, sold as "MD Esthetician - English" | https://test-takers.psiexams.com/api/content/bulletin/4179 |
| Bulletin | Maryland Esthetician Test Taker Guide, ESTHETICIAN v1.1 EFF 7/8/26 | https://test-takers.psiexams.com/api/content/bulletin/4179 |
| Questions | 85 total, 75 scored and 10 unscored experimental | https://test-takers.psiexams.com/api/content/bulletin/4179 |
| Time | 90 minutes | https://test-takers.psiexams.com/api/content/bulletin/4179 |
| Passing score | At least 75% on the theory test | https://test-takers.psiexams.com/api/content/bulletin/4179 |
| Practical exam | Separate PSI practical test, also passed at 75% or more. Both parts are required. | https://test-takers.psiexams.com/api/content/bulletin/4179 |
| State law | No Maryland law section on the theory outline | https://test-takers.psiexams.com/api/content/bulletin/4179 |
| Safety and infection control | 40% of the 75 scored questions | https://test-takers.psiexams.com/api/content/bulletin/4179 |
| Eligibility | 600 hours of an approved esthetician program, or an apprenticeship | https://test-takers.psiexams.com/api/content/bulletin/4179 |
| Languages | English, Spanish and Vietnamese in the PSI Maryland account | https://test-takers.psiexams.com/api/account/mdcos/test/YTLQV7E3 |

The Board page links the older v1.0 guide (EFF 2/26/26, https://proctor2.psionline.com/media/programs/Instructions/MD-CIB-EST-NEW.pdf). The v1.1 guide is the one the PSI Maryland account serves today for test YTLQV7E3. No replacement outline is announced in either document. The v1.1 guide lists a theory-only fee; fees are not shown on Tigertest.

This state version exists because the Maryland outline differs from the NIC outline of the national bank. It has no state law share. That is the same basis as `cosmetology-md`.

## Scored blueprint

PSI Maryland Esthetician Test Taker Guide v1.1, pages 18 to 21, read 2026-12-22. Page 21 gives the 75% passing score. The guide prints percentages of the 75 scored questions. The item counts round them the way `esthetician-ca` does, so the six domains add up to 75.

| Domain | Weight | Exact share of 75 | Scored items |
|---|---:|---:|---:|
| Safety and infection control | 40% | 30 | 30 |
| Client consultation and skin analysis | 19% | 14.25 | 14 |
| Skin care | 17% | 12.75 | 13 |
| Makeup | 3% | 2.25 | 2 |
| Eyelash and eyebrow | 6% | 4.5 | 5 |
| Hair removal | 15% | 11.25 | 11 |
| Total | 100% | 75 | 75 |

## Question sources

The editable file `tools/esthetician/states/md.json` maps 31 existing questions by `nationalId` to `tools/esthetician/national.json` and holds 44 questions written for this form. A national question was reused only when its primary-source citation was on file and its answer holds under Maryland's salon rules. Every reused row was reworded for this form from the passages on file for it, so that the answer cannot be reached from the stem or by picking the careful option. Each reused row keeps its `sourceQuestionId` and takes the PSI topic.

The 44 new questions come from the Board's own prohibition and sanitation rules (COMAR 09.22.02.03, .04, .05 and .07) and from public federal and medical sources: FDA rules and Federal Register notices on color additives and alpha hydroxy acids, and American Academy of Dermatology (AAD) guidance on hair removal and mascara. One question on color terms comes from the NCERT Beauty Therapist Class XII handbook. One question on aftercare for tweezed brows comes from the South Carolina V-TECS cosmetology guide. A question on a Maryland rule names Maryland in the stem. A question on a figure from the FDA, the National Cancer Institute, the AAD or OpenStax names that source in the stem. The PSI guide supplies the outline and format only. Its listed commercial textbooks were not used.

The [source list](../../tools/esthetician/states/esthetician-md/sources.md) links every document and gives the passages behind each question. Left out: fees, training hours, licence classes, renewal and the practical test. The Business Occupations and Professions Article, Title 5 (https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gbo&section=5-101&enactments=false) and the COMAR 09.22.01 chapter (https://regs.maryland.gov/us/md/exec/comar/09.22.01) were read for scope and are not tested, because the theory outline has no state law section.

National questions not reused for Maryland: ESTH-MUP-006 (Maryland has pencils sharpened after each use, COMAR 09.22.02.05B(2)), ESTH-FAC-004 and ESTH-HRL-008 (their citations are California rules; Maryland's own rule, COMAR 09.22.02.03C, allows the service when a physician authorizes it), ESTH-INF-024 (a California single-use rule), ESTH-ELE-005 (Maryland prohibits electrical muscle stimulators for lifts) and ESTH-HRL-009 (lasers need a health occupation license in Maryland). ESTH-HRL-004 was left out because its source and the AAD give different hair lengths for waxing; the new question names the AAD.

Outline lines without questions: facial massage movements, safe water temperature, ventilation and electrical safety. No open primary source read for this form gave checkable rules for them.

## References by question

Questions appear in bank order.

| Question IDs | References and topics |
|---|---|
| ESTHMD-INF-005 | 29 CFR 1910.1030(d)(2)(i). 29 CFR 1910.1030(b), definition of engineering controls. |
| ESTHMD-INF-006 | 29 CFR 1910.1030(c)(1)(i). 29 CFR 1910.1030(c)(1)(ii)(B). |
| ESTHMD-INF-009 | OpenStax Microbiology, Section 13.3, Alcohols. |
| ESTHMD-INF-010 | OpenStax Microbiology, Section 13.2, Heat. OpenStax Microbiology, Section 13.3, introduction. |
| ESTHMD-INF-012 | OpenStax Microbiology, Section 16.1, Patterns of incidence. |
| ESTHMD-INF-013 | OpenStax Microbiology, Section 13.1, Disinfection. OpenStax Microbiology, Section 13.1, Antisepsis. |
| ESTHMD-INF-016 | 29 CFR 1910.1200(g)(2). |
| ESTHMD-INF-015 | 29 CFR 1910.1200(g)(1). 29 CFR 1910.1200(b)(1). 29 CFR 1910.1200(g)(8). |
| ESTHMD-INF-017 | 29 CFR 1910.1200(f)(11). 29 CFR 1910.1200(g)(5). |
| ESTHMD-INF-018 | 29 CFR 1910.1030(d)(2)(v). 29 CFR 1910.1030(d)(3)(ix)(A). |
| ESTHMD-INF-019 | NIH National Library of Medicine, MedlinePlus health topic, Scabies, Summary. ERIC ED072245, Related Science: Cosmetology, Unit V, The Hair and Scalp, scalp diseases caused by parasites. NIH National Library of Medicine, MedlinePlus health topic, Impetigo, Summary. NIH National Library of Medicine, MedlinePlus health topic, Tinea Infections, Summary. |
| ESTHMD-CHM-004 | 29 CFR 1910.1030(f)(2)(i). |
| ESTHMD-MDSAFE-001 | COMAR 09.22.02.04B(12). |
| ESTHMD-MDSAFE-002 | COMAR 09.22.02.04B(13). COMAR 09.22.02.04B(13)(b). COMAR 09.22.02.04B(14). |
| ESTHMD-MDSAFE-003 | COMAR 09.22.02.04B(21). |
| ESTHMD-MDSAFE-004 | COMAR 09.22.02.04B(10). |
| ESTHMD-MDSAFE-005 | COMAR 09.22.02.05B(7). |
| ESTHMD-MDSAFE-006 | COMAR 09.22.02.04B(12). |
| ESTHMD-MDSAFE-007 | COMAR 09.22.02.04B(33). |
| ESTHMD-MDSAFE-008 | COMAR 09.22.02.05B(6). |
| ESTHMD-MDSAFE-009 | COMAR 09.22.02.04B(6). |
| ESTHMD-MDSAFE-010 | COMAR 09.22.02.04B(18). |
| ESTHMD-MDSAFE-011 | COMAR 09.22.02.04B(19). |
| ESTHMD-MDSAFE-012 | COMAR 09.22.02.04B(19). COMAR 09.22.02.04B(14). |
| ESTHMD-MDSAFE-013 | COMAR 09.22.02.04B(15). COMAR 09.22.02.05B(8). COMAR 09.22.02.05B(2). COMAR 09.22.02.04B(11). |
| ESTHMD-MDSAFE-014 | COMAR 09.22.02.04B(16). |
| ESTHMD-MDSAFE-015 | COMAR 09.22.02.04B(20). |
| ESTHMD-MDSAFE-016 | COMAR 09.22.02.05B(2). |
| ESTHMD-MDSAFE-017 | COMAR 09.22.02.04B(7). |
| ESTHMD-MDSAFE-018 | COMAR 09.22.02.07B(3). |
| ESTHMD-CON-002 | 21 CFR 201.327(i)(3)(ii)(A). |
| ESTHMD-DIS-022 | National Cancer Institute, Melanoma Treatment (PDQ), Patient Version, Signs of melanoma. National Cancer Institute, Common Moles, Dysplastic Nevi, and Risk of Melanoma, What does melanoma look like?. |
| ESTHMD-DIS-023 | National Cancer Institute, Melanoma Treatment (PDQ), Patient Version, Signs of melanoma. |
| ESTHMD-DIS-021 | OpenStax Anatomy and Physiology 2e, Section 5.4, Basal Cell Carcinoma. National Cancer Institute, Skin Cancer Treatment (PDQ), Patient Version, Stages of skin cancer. OpenStax Anatomy and Physiology 2e, Section 5.4, Melanoma. |
| ESTHMD-DIS-007 | ERIC ED072245, Related Science: Cosmetology, Unit IV, The Skin, Diseases and Disorders of the Sebaceous Glands. ERIC ED072245, Related Science: Cosmetology, Unit IV, The Skin, glossary. |
| ESTHMD-DIS-002 | NIH National Library of Medicine, MedlinePlus health topic, Sweat, Summary. ERIC ED072245, Related Science: Cosmetology, Unit IV, The Skin, Diseases of the Sudoriferous Glands. |
| ESTHMD-DIS-024 | ERIC ED072245, Related Science: Cosmetology, Unit IV, The Skin, Lesions. |
| ESTHMD-SKN-012 | OpenStax Anatomy and Physiology 2e, Section 5.2, Sweat Glands. |
| ESTHMD-SKN-006 | OpenStax Anatomy and Physiology 2e, Section 5.1, Reticular Layer. OpenStax Anatomy and Physiology 2e, Section 5.1, Figure 5.7. |
| ESTHMD-SKN-017 | OpenStax Anatomy and Physiology 2e, Section 5.1, Stratum Basale. OpenStax Anatomy and Physiology 2e, Section 5.1, Pigmentation. OpenStax Anatomy and Physiology 2e, Section 5.1, Dermis. |
| ESTHMD-SKN-002 | OpenStax Anatomy and Physiology 2e, Section 5.1, Stratum Spinosum. OpenStax Anatomy and Physiology 2e, Section 5.1, The Epidermis. |
| ESTHMD-MDCON-001 | COMAR 09.22.02.03C. COMAR 09.22.02.03A. COMAR 09.22.02.03D. COMAR 09.22.02.03F. |
| ESTHMD-MDCON-002 | AAD, How to wax, Soothe your skin, closing advice. |
| ESTHMD-MDCON-003 | AAD, 6 ways to remove unwanted hair, Depilatories, Always, test first. |
| ESTHMD-CHM-009 | 70 FR 1721, FDA notice on alpha hydroxy acid labeling, Section II, Comments on Draft Guidance. |
| ESTHMD-FAC-020 | 21 CFR 201.327(e)(2). 21 CFR 201.327(d)(2). |
| ESTHMD-FAC-021 | FDA sunscreen final rule, Federal Register, June 17, 2011, Section I.A, Rulemaking History. |
| ESTHMD-FAC-024 | 21 CFR 201.327(a)(2)(i). 21 CFR 201.327(a)(2)(ii). 21 CFR 201.327(g). |
| ESTHMD-CHM-002 | 21 CFR 701.3(f). 21 CFR 701.3(f)(1) and (2). 21 CFR 701.3(f)(3). |
| ESTHMD-ELE-006 | Cohen M and others, Home-based devices in dermatology: a systematic review of safety and efficacy, Arch Dermatol Res 2022;314(3):239-246, Light emitting diode for acne vulgaris. Kololgi SP and others, Unlocking the Secrets of Home-Based Dermatology Devices, Indian J Dermatol 71(3):239-242, Types of home-based devices, LED masks. |
| ESTHMD-MDSKIN-001 | COMAR 09.22.02.03J(3). COMAR 09.22.02.03J. |
| ESTHMD-MDSKIN-002 | COMAR 09.22.02.03J(1). COMAR 09.22.02.03J. |
| ESTHMD-MDSKIN-003 | COMAR 09.22.02.03E. COMAR 09.22.02.03J(4)(b). |
| ESTHMD-MDSKIN-004 | 21 CFR 333.310. |
| ESTHMD-MDSKIN-005 | FDA final guidance on alpha hydroxy acid labeling (January 2005), Section V, Sunburn Alert statement. FDA final guidance on alpha hydroxy acid labeling (January 2005), Section I, safety review. 70 FR 1721, FDA notice on alpha hydroxy acid labeling, Summary. |
| ESTHMD-MDSKIN-006 | 70 FR 1721, FDA notice on alpha hydroxy acid labeling, Section II, Comments on Draft Guidance, CIR Expert Panel conclusion. |
| ESTHMD-MDSKIN-007 | 70 FR 1721, FDA notice on alpha hydroxy acid labeling, Section II, Comments on Draft Guidance, CIR Expert Panel conclusion. |
| ESTHMD-MDMUP-001 | AAD, When to toss your makeup and sunscreen, Introduction. |
| ESTHMD-MUP-007 | PSS Central Institute of Vocational Education (NCERT), Beauty and Wellness: Beauty Therapist, Class XII student handbook, CBSE, Unit 1, Session 4, Terms. Same handbook, Unit 1, Glossary. |
| ESTHMD-MDLASH-001 | COMAR 09.22.02.07B(5). |
| ESTHMD-MDLASH-002 | COMAR 09.22.02.07B(9). COMAR 09.22.02.07B(8). |
| ESTHMD-HRL-011 | 21 CFR 73.2550(c). 21 CFR 73.2550(c)(1). |
| ESTHMD-MDLASH-003 | 21 CFR 73.2550(c)(4). 21 CFR 73.2550(c)(3). 21 CFR 73.2550(c). |
| ESTHMD-MUP-008 | California Board of Barbering and Cosmetology, Eyelash Extensions Safety Tips, Quoted FDA statement, page 1. |
| ESTHMD-HRL-002 | PSS Central Institute of Vocational Education (NCERT), Beauty and Wellness: Beauty Therapist, Class XI student handbook, CBSE, Unit 1, Session 2, Beauty Therapy Services, Waxing. ERIC ED264398, V-TECS Guide for Cosmetology, Task: Remove Hair Using Wax Depilatory, performance guide. |
| ESTHMD-MDREMO-001 | AAD, 6 ways to remove unwanted hair, Threading, Fast facts. |
| ESTHMD-MDREMO-002 | ERIC ED264398, V-TECS Guide for Cosmetology, Appendix E, Written Evaluation, answers, Caring for Skin, Hands, and Feet. |
| ESTHMD-MDREMO-003 | AAD, How to wax, Ensure optimal hair length. |
| ESTHMD-MDREMO-004 | AAD, How to wax, Avoid retinoid creams before waxing. |
| ESTHMD-MDREMO-005 | AAD, 6 ways to remove unwanted hair, Waxing, How to get the best results. AAD, How to wax, Introduction. |
| ESTHMD-MDREMO-006 | AAD, 6 ways to remove unwanted hair, Waxing, How to get the best results. AAD, How to wax, Reduce discomfort. |
| ESTHMD-MDREMO-007 | AAD, 6 ways to remove unwanted hair, Threading, Fast facts. AAD, 6 ways to remove unwanted hair, Depilatories, Fast facts. AAD, 6 ways to remove unwanted hair, Shaving, Fast facts. |
| ESTHMD-MDREMO-008 | AAD, How to wax, Apply the cloth strip. |
| ESTHMD-MDREMO-009 | AAD, How to wax, Warm the wax. |
| ESTHMD-MDREMO-010 | AAD, How to wax, Reduce discomfort. |

## Questions added from other state banks

`data/universal/esthetician-md.json` lists 125 general questions of 33 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 75 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `ESTHMD-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.

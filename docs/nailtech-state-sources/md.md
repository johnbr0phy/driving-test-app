# Maryland nail technician theory exam (accessed 2026-12-22)

State version `nailtech-md` of `nailtech`. The Maryland State Board of Cosmetologists uses PSI. The national Tigertest bank follows the NIC outline. This form follows the scored topic counts of the PSI National Nail Technician Theory test that Maryland uses, the same outline as `nailtech-ca`, and omits the 5 unscored items. Three shorter tests divide the same questions among them. All questions are original Tigertest material. No actual, sample or third-party prep questions were used.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Maryland State Board of Cosmetologists, Maryland Department of Labor | https://labor.maryland.gov/License/cos/cosexam.shtml |
| Exam vendor | PSI Services | https://labor.maryland.gov/License/cos/cosexam.shtml |
| Exam name | PSI National Nail Technician Theory test | https://test-takers.psiexams.com/api/content/bulletin/4185 |
| Bulletin | Maryland Nail Technician Test Taker Guide, NAIL TECHNICIAN v1.1 EFF 7/8/26 | https://test-takers.psiexams.com/api/content/bulletin/4185 |
| Questions | 65 total, 60 scored and 5 unscored experimental | https://test-takers.psiexams.com/api/content/bulletin/4185 |
| Time | 90 minutes | https://test-takers.psiexams.com/api/content/bulletin/4185 |
| Passing score | At least 75% on the theory test | https://test-takers.psiexams.com/api/content/bulletin/4185 |
| Practical exam | Separate PSI practical test, also passed at 75% or more. The Board asks for both parts. | https://test-takers.psiexams.com/api/content/bulletin/4185 |
| State law | No Maryland law section on the theory outline | https://test-takers.psiexams.com/api/content/bulletin/4185 |
| Safety and infection control | 50% of the 60 scored questions | https://test-takers.psiexams.com/api/content/bulletin/4185 |

The guide is also served in Spanish (bulletin 4186) and Vietnamese (bulletin 4187). No replacement outline is announced in the guide.

## Scored blueprint

PSI Maryland Nail Technician Test Taker Guide v1.1, pages 18 to 21, read 2026-12-22. Page 21 gives the 75% passing score. The guide prints percentages of the 60 scored questions. The item counts below are those percentages of 60, rounded to whole questions that sum to 60.

| Domain | Weight | Scored items |
|---|---:|---:|
| Safety and infection control | 50% | 30 |
| Client consultation and nail analysis | 18% | 11 |
| Skin care | 10% | 6 |
| Nail care | 22% | 13 |
| Total | 100% | 60 |

## Question sources

The editable file `tools/nailtech/states/md.json` maps 18 existing questions by `nationalId` to `tools/nailtech/national.json` and holds 42 questions written for this form. A national question was reused only when its primary-source citation was on file and its answer holds under Maryland's salon rules. All 18 were reworded so that the answer cannot be read off the stem or the options. Each reused row keeps its `sourceQuestionId` and takes the PSI topic.

The 42 new questions come from the Board's own prohibition and sanitation rules (COMAR 09.22.02.03, .04 and .06, 17 questions in all) and from public federal and medical sources: EPA foot spa and nail salon guidance, the OSHA bloodborne pathogens and hazard communication standards, open-access medical articles on nail products, American Academy of Dermatology (AAD) guidance, MedlinePlus, OpenStax and the California Board's health and safety textbook. A question on a Maryland rule names Maryland in the stem. A question on a figure or recommendation from the EPA, OSHA, the FDA or the AAD names that source in the stem. The PSI guide supplies the outline and format only. Its listed commercial textbooks were not used.

The [source list](../../tools/nailtech/states/nailtech-md/sources.md) links every document. Left out: fees, training hours, licence classes, renewal and the practical test. The Business Occupations and Professions Article, Title 5 (https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gbo&section=5-101&enactments=false) was read for scope and is not tested, because the theory outline has no state law section.

National questions left out for Maryland: NAIL-TOO-007 and NAIL-INF-012 rest on California rules, and Maryland's own rules on implements, creams and single-use items are tested by new questions instead. Other cited national questions were left out because a beginner could reach the answer from the stem or from common sense.

## References by question

Questions appear in bank order. California citations support the general standard only.

| Question IDs | References and topics |
|---|---|
| NAILMD-INF-002 | ERIC ED072245, Related Science of Cosmetology, Bacteriology unit, three general forms of bacteria. California 16 CCR Article 12 (general standard), 16 CCR section 984(c), list of infectious or communicable diseases. |
| NAILMD-INF-010 | OpenStax Microbiology 13.3, Section 13.3, Halogens. MedlinePlus Sodium hypochlorite poisoning, Paragraph warning against mixing with ammonia. |
| NAILMD-CHM-013 | The Safety of Nail Products (PMC12256712). Nail technician exposure study, Boston (PMC6565444). EPA Protecting the Health of Nail Salon Workers, Appendix, ingredients table, Ethyl acetate. |
| NAILMD-CHM-014 | Nail technician exposure study, Boston (PMC6565444). EPA Protecting the Health of Nail Salon Workers, Appendix, factsheet on liquid MMA monomer, page v. |
| NAILMD-INF-014 | California Board Pedicure Safety Tips, Before your pedicure. AAD Manicure and pedicure safety, Tip on shaving the lower legs. |
| NAILMD-MDSAFE-001 | COMAR 09.22.02.04B(12). |
| NAILMD-MDSAFE-002 | COMAR 09.22.02.04B(12). |
| NAILMD-MDSAFE-003 | 29 CFR 1910.1200(f)(10). |
| NAILMD-MDSAFE-004 | COMAR 09.22.02.04B(13). |
| NAILMD-MDSAFE-005 | COMAR 09.22.02.04B(10). |
| NAILMD-MDSAFE-006 | COMAR 09.22.02.04B(21). |
| NAILMD-MDSAFE-007 | COMAR 09.22.02.04B(15). COMAR 09.22.02.06B(10). COMAR 09.22.02.06B(14). COMAR 09.22.02.06B(7). |
| NAILMD-MDSAFE-008 | COMAR 09.22.02.06B(2). COMAR 09.22.02.04B(20). |
| NAILMD-MDSAFE-009 | COMAR 09.22.02.04B(33). |
| NAILMD-MDSAFE-010 | COMAR 09.22.02.06B(8)(a). COMAR 09.22.02.06B(8)(b). |
| NAILMD-MDSAFE-011 | COMAR 09.22.02.06B(17). |
| NAILMD-MDSAFE-012 | COMAR 09.22.02.06B(9). |
| NAILMD-MDSAFE-013 | EPA foot spa guidance, Step-by-step instructions, after each client. |
| NAILMD-MDSAFE-014 | EPA foot spa guidance, Step-by-step instructions, Nightly. EPA foot spa guidance, Step-by-step instructions, after each client. |
| NAILMD-MDSAFE-015 | EPA Protecting the Health of Nail Salon Workers, Gloves, page 5. |
| NAILMD-MDSAFE-016 | EPA Protecting the Health of Nail Salon Workers, Masks and respirators, page 6. |
| NAILMD-MDSAFE-017 | EPA Protecting the Health of Nail Salon Workers, To minimize inhalation, page 2. |
| NAILMD-MDSAFE-018 | 29 CFR 1910.1030(f)(2)(i). |
| NAILMD-MDSAFE-019 | 29 CFR 1910.1200(c), Signal word. |
| NAILMD-MDSAFE-020 | 29 CFR 1910.1200(g)(2). 29 CFR Appendix D, Table D.1, item 8. |
| NAILMD-MDSAFE-021 | OpenStax Microbiology 13.3, Section 13.3, Alcohols. |
| NAILMD-MDSAFE-022 | OpenStax Microbiology 16.3, Section 16.3, Contact transmission. |
| NAILMD-MDSAFE-023 | COMAR 09.22.02.04B(20). |
| NAILMD-MDSAFE-024 | California Board Health and Safety Course. EPA Protecting the Health of Nail Salon Workers, Appendix, ingredients table and notes, Formalin. |
| NAILMD-MDSAFE-025 | EPA foot spa guidance, Step-by-step instructions, after each client, note on circulating spas. |
| NAILMD-DIS-001 | MedlinePlus Nail abnormalities, Considerations. MedlinePlus Nail abnormalities, Causes, Infection and Diseases. PSSCIVE Beauty Therapist Class XI, Identification of Nail Conditions, ridged nails. |
| NAILMD-DIS-002 | MedlinePlus Nail abnormalities, Considerations. MedlinePlus Iron in diet, Side Effects, low iron level. |
| NAILMD-DIS-012 | MedlinePlus Nail abnormalities, Considerations. MedlinePlus Nail abnormalities, Causes, Infection and Diseases. |
| NAILMD-DIS-011 | MedlinePlus Warts, Definition. MedlinePlus Warts, Causes and Symptoms. MedlinePlus Warts, Symptoms. |
| NAILMD-STR-016 | OpenStax Anatomy and Physiology 2e 5.1, Section 5.1, The Epidermis. |
| NAILMD-MDCON-001 | AAD 12 nail changes, Yellow nail syndrome. |
| NAILMD-MDCON-002 | AAD Dip powder manicure, Get one dip nail your first time. |
| NAILMD-MDCON-003 | MedlinePlus Nail abnormalities, Causes, Diseases. AAD 12 nail changes, Fingernail lifting up. |
| NAILMD-MDCON-004 | AAD Manicure and pedicure safety, Tip on artificial nails. |
| NAILMD-MDCON-005 | OpenStax Anatomy and Physiology 2e 5.2, Section 5.2, Nails. |
| NAILMD-MDCON-006 | AAD 12 nail changes, Infection under nail. |
| NAILMD-MAN-011 | Ntoumas and others, relaxation massage study (PMC11765054), Materials and Methods, section 2.6.1, Relaxation Massage. PSSCIVE Beauty Therapist Class XI, Step-by-step manicure, step 14. |
| NAILMD-MAN-012 | Ntoumas and others, relaxation massage study (PMC11765054), Materials and Methods, section 2.6.1, Relaxation Massage. PSSCIVE Beauty Therapist Class XI, Step-by-step manicure, steps 15 and 16. |
| NAILMD-MDSKIN-001 | COMAR 09.22.02.03I. COMAR 09.22.02.03E. COMAR 09.22.02.03J(1). COMAR 09.22.02.06B(13)(b). |
| NAILMD-MDSKIN-002 | COMAR 09.22.02.06B(11)(c). |
| NAILMD-MDSKIN-003 | COMAR 09.22.02.03J(3). COMAR 09.22.02.03J. |
| NAILMD-MDSKIN-004 | COMAR 09.22.02.06B(11)(b). |
| NAILMD-MAN-029 | ERIC ED264398, V-TECS Guide for Cosmetology, V-TECS 92, performance guide steps 9 to 14. PSSCIVE Beauty Therapist Class XI, Step-by-step manicure, steps 13 and 14. |
| NAILMD-MAN-030 | ERIC ED264398, V-TECS Guide for Cosmetology, V-TECS 92, evaluation, answer 3. ERIC ED264398, V-TECS Guide for Cosmetology, V-TECS 92, evaluation, question 3. |
| NAILMD-CHM-019 | OpenStax Organic Chemistry 31.1, Section 31.1, anionic polymerization and super glue. |
| NAILMD-CHM-012 | The Safety of Nail Products (PMC12256712). Nail health in women (PMC7105659). EPA Protecting the Health of Nail Salon Workers, Appendix, ingredients table, Ethyl acetate. |
| NAILMD-CON-011 | AAD Artificial nails, Introduction. |
| NAILMD-CHM-011 | The Safety of Nail Products (PMC12256712). |
| NAILMD-MDNAIL-001 | COMAR 09.22.02.06B(16). |
| NAILMD-MDNAIL-002 | AAD Dip powder manicure, Give your nails time to recover after each dip powder manicure. |
| NAILMD-MDNAIL-003 | AAD Dip powder manicure, Get one dip nail your first time. |
| NAILMD-MDNAIL-004 | AAD Gel manicures, Wear sunscreen. |
| NAILMD-MDNAIL-005 | AAD Artificial nails, Go to a salon that uses an LED curing light. |
| NAILMD-MDNAIL-006 | EPA Protecting the Health of Nail Salon Workers, Appendix, factsheet on liquid MMA monomer, page v. |
| NAILMD-MDNAIL-007 | AAD Removing gel nail polish, Growing your nails offers a safe alternative. |

Rebuild this state's bank from the editable rows with `tools/statefamily/build.py` (`banks("nailtech")`).

## Questions added from other state banks

`data/universal/nailtech-md.json` lists 140 general questions of 40 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 60 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `NAILMD-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.

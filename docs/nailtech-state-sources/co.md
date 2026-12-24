# Colorado nail technician theory exam (accessed 2026-12-22)

State version `nailtech-co` of `nailtech`. The Colorado Office of Barber and Cosmetology Licensure uses PSI. The national Tigertest bank follows the NIC outline. This form follows the scored topic counts of the PSI National Nail Technician Theory test as Colorado gives it and omits the 5 unscored items. Three shorter tests divide the same questions among them. All questions are original Tigertest material. No actual, sample or third-party prep questions were used.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Colorado Office of Barber and Cosmetology Licensure, Division of Professions and Occupations | https://dpo.colorado.gov/BarberCosmetology/Education |
| Vendor | PSI administers the examinations for the Office | https://dpo.colorado.gov/BarberCosmetology/Education |
| Exam name | PSI National Nail Technician Theory test | https://test-takers.psiexams.com/api/content/bulletin/3662 |
| Bulletin | Colorado Nail Technician Test Taker Guide, NAIL TECH v1.6, effective 6/23/2026 | https://test-takers.psiexams.com/api/content/bulletin/3662 |
| Questions | 65 total, 60 scored and 5 unscored experimental | https://test-takers.psiexams.com/api/content/bulletin/3662 |
| Time | 90 minutes | https://test-takers.psiexams.com/api/content/bulletin/3662 |
| Passing | At least 70% | https://test-takers.psiexams.com/api/content/bulletin/3662 |
| State law share | 0%. The outline has no Colorado law section. | https://test-takers.psiexams.com/api/content/bulletin/3662 |
| Order | The practical test is passed before the theory test is scheduled. | https://test-takers.psiexams.com/api/content/bulletin/3662 |
| Retakes | 30 days between theory attempts, 14 days between practical attempts, within the one-year application period | https://test-takers.psiexams.com/api/content/bulletin/3662 |
| Practical test | About 90 minutes, 70% to pass. Not modelled here. | https://test-takers.psiexams.com/api/content/bulletin/3662 |
| Rules | 4 CCR 731-1, Barber and Cosmetology Licensure Rules and Regulations, last amended effective 10/30/2025 | https://www.sos.state.co.us/CCR/DisplayRule.do?action=ruleinfo&ruleId=2313&deptID=18&agencyID=14&seriesNum=4%20CCR%20731-1 |
| Statute | C.R.S. Title 12, Article 105, Barbers and Cosmetologists. Board copy linked from the Office's laws page. Not re-opened for this form; see `docs/cosmetology-state-sources/co.md`. | https://dpo.colorado.gov/BarberCosmetology/Laws |

The bulletin, the Office's education page and the rules PDF were opened on 2026-12-22. The guide announces no replacement outline.

## Scored blueprint

PSI Colorado Nail Technician Test Taker Guide v1.6, Nail Technician Theory Content Outline, pages 20 to 22, fetched 2026-12-22. The outline gives each topic a percent of the 60 scored questions. Page 23 gives the 70% passing rule. The outline is the same PSI outline the California version uses.

| Domain | Weight | Scored items |
|---|---:|---:|
| Safety and infection control | 50% | 30 |
| Client consultation and nail analysis | 18% | 11 |
| Skin care | 10% | 6 |
| Nail care | 22% | 13 |
| Total | 100% | 60 |

## Question sources

The editable file `tools/nailtech/states/co.json` maps 27 existing questions by `nationalId` to `tools/nailtech/national.json` and holds 33 questions written for this form. A national question is reused only when its checked citation exists and its answer is true under Colorado's rules. Each reused question keeps its `sourceQuestionId` and takes the PSI topic. 23 reused questions are reworded for this form with the same sourced subject; 21 of them also take new wrong answers, and the other 6 keep the national options. One reused question (NAILCO-TOO-007) is now asked on a Colorado rule. One more (NAILCO-MAN-007) is now asked on an American Academy of Dermatology page about nail polish. Another (NAILCO-DIS-006) is now asked on a different fact from the MedlinePlus nail abnormalities page, NAILCO-CHM-015 now asks what skin sensitization means, and NAILCO-CHM-013 now asks which OSHA pictogram marks a skin sensitizer. The PSI bulletin supplies the outline and format only. Its listed commercial textbooks were not used.

Of the 33 new questions, 22 rest on 4 CCR 731-1 (Rules 1.7, 1.8 and 1.9) and name Colorado in the stem. The other 11 rest on two EPA publications for nail salons and one American Academy of Dermatology page, and name the source in the stem. No question rests on the statute, because the form has no law section.

The [source list](../../tools/nailtech/states/nailtech-co/sources.md) links every document and gives the source of each question. Rule citations below refer to 4 CCR 731-1 unless specified.

## Round 1 review (2026-12-22)

A blind read, a novice read and an options-only read of all 60 questions were settled against the sources. Four keys the readers doubted were confirmed in 4 CCR 731-1 and kept unchanged (NAILCO-CONAIL-001, NAILCO-COSAFE-001, NAILCO-COSAFE-003, NAILCO-COSAFE-004). Thirteen questions a beginner could guess were rewritten or replaced with another sourced fact of the same topic, with ids, topics and answer letters unchanged: NAILCO-INF-005, NAILCO-COSAFE-010, NAILCO-COSAFE-011, NAILCO-COSAFE-016, NAILCO-DIS-010, NAILCO-DIS-015, NAILCO-COCONS-002, NAILCO-COSKIN-001, NAILCO-MAN-007, NAILCO-TOO-007, NAILCO-CHM-002, NAILCO-TOO-004 and NAILCO-CONAIL-004.

## Round 2 review (2026-12-22)

A second blind, novice and options-only read was settled against the sources. The one key a reader doubted (NAILCO-TOO-007, the container label for unused single-use items) was confirmed in Rule 1.7(G)(5); the question was also a giveaway, so it now asks the Rule 1.7(A)(13) definition of a single-use item. Seven questions a beginner could guess were rewritten or replaced with another sourced fact of the same topic, with ids, topics and answer letters unchanged: NAILCO-COSAFE-011 (what a disinfectant might not kill, Rule 1.7(A)(4)), NAILCO-COSAFE-016 (UV light box, Rules 1.7(A)(5) and 1.8(A)(2)(d)), NAILCO-DIS-015 (stem no longer names the mechanism, new wrong answers), NAILCO-COSKIN-001 (one wax applicator for a whole service, Rule 1.7(K)(2)), NAILCO-MAN-007 (the MedlinePlus toenail trim), NAILCO-TOO-007 and NAILCO-CONAIL-004 (proof of electric file training, Rule 1.9(F)(7)).

## Round 3 review (2026-12-22)

A third blind, novice and options-only read was settled against the sources. The one key a reader doubted (NAILCO-TOO-007, a single-use item is intended for one client service) was confirmed word for word in Rule 1.7(A)(13), with the one-application wording belonging to the separate term in Rule 1.7(A)(12), and the question is unchanged. Two questions a beginner could guess were replaced with a different sourced fact of the same topic, with ids, topics and answer letters unchanged: NAILCO-MAN-007 (why strengthening polishes may make nails break, AAD Manicure and pedicure safety) and NAILCO-CONAIL-004 (which body approves electric file schools, Rule 1.9(F)(4) with the abbreviations in Rule 1.1(A)).

## Round 4 review (2026-12-22)

A fourth blind, novice and options-only read was settled against the sources. No reader doubted a key. One question a beginner could guess was replaced with a different sourced fact of the same topic, with its id, topic and answer letter unchanged: NAILCO-CONAIL-004 (a topic the electric file training must cover, Rule 1.9(F)(3)(a)).

## Round 5 review (2026-12-22)

A fifth blind, novice and options-only read was settled against the sources. The one question a reader flagged (NAILCO-CONAIL-004) was checked against Rule 1.9(F)(3)(a): pedicure procedures is one of the seven listed training topics, and nail disorder recognition, client record keeping and motor repair are not on the list, so the key is confirmed and the question is unchanged. No question was a giveaway or unclear, and no question changed.

## Subject reader review (2026-12-22)

An independent subject reader opened every cited source and raised nine objections. No key was wrong. All nine questions were corrected, with ids, topics, options and answer letters unchanged. NAILCO-COSAFE-018 now asks for the step left to the nightly routine, because draining and removing debris is done after each client as well as nightly. NAILCO-DIS-004 no longer mentions lengthwise ridges, which neither cited source gives. Seven explanations lost a sentence that no cited source carries: NAILCO-DIS-002, NAILCO-INF-010, NAILCO-DIS-012, NAILCO-MAN-030, NAILCO-ENH-039, NAILCO-CHM-019 and NAILCO-CHM-002.

## Second subject reader review (2026-12-22)

A second subject reader opened every cited source again and objected to two questions. No key was wrong. Both were corrected against the reopened sources, with ids, topics, options and answer letters unchanged. The NAILCO-CHM-013 explanation now says only that the EPA lists ethyl acetate and butyl acetate as polish ingredients and acetone as a remover ingredient. NAILCO-DIS-006 no longer says how often injury is the cause, because MedlinePlus lists injury as one possible cause and gives no frequency. Citations that did not bear on the question were removed from NAILCO-MAN-007, NAILCO-TOO-007 and NAILCO-CHM-002, whose wording is unchanged.

## Round 7 review (2026-12-22)

A seventh blind, novice and options-only read was settled against the sources. No reader doubted a key. One question a beginner could guess was replaced with a different sourced fact of the same topic, with its id, topic and answer letter unchanged: NAILCO-DIS-006 (a disease that may make the nail plate lift from its bed, MedlinePlus Nail abnormalities).

## Third subject reader review (2026-12-22)

A third subject reader objected to three questions. No key was wrong. All three were corrected against the sources, with ids, topics, options and answer letters unchanged. NAILCO-COSAFE-008 now asks what the client injury rule provides for, because Rule 1.7(F)(1) does not forbid ending the service. The NAILCO-COSAFE-015 explanation says only that Rule 1.8(A)(3) makes no exception for sealed containers. The NAILCO-ENH-029 explanation now gives both methods the American Academy of Dermatology page allows, a disposable container or sprinkling.

## Round 9 review (2026-12-22)

A ninth blind, novice and options-only read was settled against the sources. No reader doubted a key. Two questions a beginner could guess were replaced with different sourced facts of the same topic, with ids, topics and answer letters unchanged: NAILCO-COSAFE-008 (the body that approves N95 dust masks) and NAILCO-COSAFE-015 (the product that contains benzoyl peroxide). Both now rest on the EPA guide Protecting the Health of Nail Salon Workers.

## Round 11 review (2026-12-22)

An eleventh blind, novice and options-only read was settled against the sources. No reader doubted a key. One question a beginner could guess was replaced with a different sourced fact of the same topic, with its id, topic and answer letter unchanged: NAILCO-CHM-013 (the OSHA pictogram for a chemical that may cause an allergic skin reaction, 29 CFR 1910.1200, Appendix C). The symbol tables are images in the GPO PDF and were read from the page images.

## References by question

Questions appear in bank order.

| Question ID | References and topics |
|---|---|
| NAILCO-INF-027 | California Board Health and Safety Course (shared-bank citation), Health and Safety Course, Safety Data Sheets, SDS Section 4. |
| NAILCO-INF-010 | OpenStax Microbiology, Section 13.3, Halogens. MedlinePlus Sodium hypochlorite poisoning, Paragraph warning against mixing with ammonia. |
| NAILCO-INF-005 | OpenStax Microbiology, Section 16.3, Contact Transmission; Section 16.3, Vector Transmission. |
| NAILCO-CHM-008 | CPSC methacrylic acid final rule, 64 FR 32799, Background, 2. Methacrylic Acid. EPA Protecting the Health of Nail Salon Workers, Appendix, ingredients table, Methacrylic acid; Acetone. Reinecke and Hinshaw, Nail health in women, Nail hardeners. |
| NAILCO-CHM-013 | 29 CFR 1910.1200, Appendix C, C.4.7 Sensitization - Skin; Figure C.1; C.4.4. |
| NAILCO-CHM-015 | EPA Protecting the Health of Nail Salon Workers, Appendix, ingredients table, Ethyl methacrylate. 29 CFR 1910.1200, Appendix A, A.4.1.1. 4 CCR 731-1, Rule 1.9(F)(1)(c). |
| NAILCO-COSAFE-001 | 4 CCR 731-1, Rule 1.7(C)(1). MedlinePlus Germs and Hygiene (general 60% advice). |
| NAILCO-COSAFE-002 | 4 CCR 731-1, Rule 1.7(D)(4). |
| NAILCO-COSAFE-003 | 4 CCR 731-1, Rule 1.7(D)(2). |
| NAILCO-COSAFE-004 | 4 CCR 731-1, Rule 1.7(D)(2); Rule 1.7(D)(1). |
| NAILCO-COSAFE-005 | 4 CCR 731-1, Rule 1.7(D)(1). |
| NAILCO-COSAFE-006 | 4 CCR 731-1, Rule 1.7(D)(5); Rule 1.7(D)(2). |
| NAILCO-COSAFE-007 | 4 CCR 731-1, Rule 1.7(D)(6)(b). |
| NAILCO-COSAFE-008 | EPA Protecting the Health of Nail Salon Workers, Masks and respirators, page 6. |
| NAILCO-COSAFE-009 | 4 CCR 731-1, Rule 1.7(G)(4); Rule 1.7(G)(2). |
| NAILCO-COSAFE-010 | 4 CCR 731-1, Rule 1.7(L)(1). |
| NAILCO-COSAFE-011 | 4 CCR 731-1, Rule 1.7(A)(4). |
| NAILCO-COSAFE-012 | 4 CCR 731-1, Rule 1.7(A)(16); Rule 1.7(D)(5). |
| NAILCO-COSAFE-013 | 4 CCR 731-1, Rule 1.7(A)(10). |
| NAILCO-COSAFE-014 | 4 CCR 731-1, Rule 1.7(A)(14). |
| NAILCO-COSAFE-015 | EPA Protecting the Health of Nail Salon Workers, Appendix, ingredients table, page ii, Benzoyl peroxide; Acetone; Ethyl cyanoacrylate; Formalin. 4 CCR 731-1, Rule 1.9(F)(1)(c). |
| NAILCO-COSAFE-016 | 4 CCR 731-1, Rule 1.7(A)(5); Rule 1.8(A)(2)(d); Rule 1.7(A)(1). |
| NAILCO-COSAFE-017 | EPA foot spa procedures, Step-by-step instructions, After Each Client. |
| NAILCO-COSAFE-018 | EPA foot spa procedures, Step-by-step instructions, Nightly; Step-by-step instructions, After Each Client. |
| NAILCO-COSAFE-019 | EPA foot spa procedures, Customer precautions. |
| NAILCO-COSAFE-020 | EPA Protecting the Health of Nail Salon Workers, Gloves, page 5. |
| NAILCO-COSAFE-021 | EPA Protecting the Health of Nail Salon Workers, Masks and respirators, page 6. |
| NAILCO-COSAFE-022 | EPA Protecting the Health of Nail Salon Workers, To minimize inhalation, page 2; Best shop practices checklist for workers. |
| NAILCO-COSAFE-023 | EPA Protecting the Health of Nail Salon Workers, To minimize inhalation, page 2. |
| NAILCO-COSAFE-024 | EPA Protecting the Health of Nail Salon Workers, Other best shop practices, page 4. |
| NAILCO-DIS-001 | MedlinePlus Nail abnormalities, Considerations; Causes, Infection and Diseases. PSSCIVE Beauty Therapist XI, Identification of Nail Conditions, ridged nails. |
| NAILCO-DIS-002 | MedlinePlus Nail abnormalities, Considerations. MedlinePlus Iron in diet, Side Effects, low iron level. |
| NAILCO-DIS-004 | New Jersey Related Science: Cosmetology (ERIC ED072245), Unit on the nail, nail irregularities. PSSCIVE Beauty Therapist XI, Manicure unit, conditions that restrict treatment. |
| NAILCO-DIS-006 | MedlinePlus Nail abnormalities, Causes, Diseases; Considerations; Causes, Infection. |
| NAILCO-DIS-010 | MedlinePlus Athlete's foot, Definition. OpenStax Microbiology, Section 21.4, Table of common tineas; Section 21.4, Table 21.3. AAD 12 nail changes, Nail lifting up. |
| NAILCO-DIS-012 | MedlinePlus Nail abnormalities, Considerations; Causes, Infection and Diseases. |
| NAILCO-DIS-015 | MedlinePlus Blue discoloration of the skin, Definition; Considerations; Causes (Raynaud phenomenon). |
| NAILCO-STR-006 | PSSCIVE Beauty Therapist XI, Unit on nails, nail growth; Nail Growth. Reinecke and Hinshaw, Nail health in women, Onychomycosis. |
| NAILCO-STR-007 | OpenStax Anatomy and Physiology 2e, Section 5.2, Nails. |
| NAILCO-COCONS-001 | 4 CCR 731-1, Rule 1.7(E)(1). |
| NAILCO-COCONS-002 | AAD 12 nail changes, Washboard nails; Deep grooves. |
| NAILCO-MAN-011 | Ntoumas and others, relaxation massage trial (PMC11765054), Introduction, Swedish massage techniques. PSSCIVE Beauty Therapist XI, Step-by-step manicure, step 14. |
| NAILCO-MAN-012 | Ntoumas and others, relaxation massage trial (PMC11765054), Introduction, Swedish massage techniques. PSSCIVE Beauty Therapist XI, Step-by-step manicure, steps 15 and 16. |
| NAILCO-MAN-029 | South Carolina V-TECS Guide for Cosmetology (ERIC ED264398), V-TECS 92, performance guide steps 9 to 14. PSSCIVE Beauty Therapist XI, Step-by-step manicure, steps 13 and 14. |
| NAILCO-COSKIN-001 | 4 CCR 731-1, Rule 1.7(K)(2)(c); Rule 1.7(K)(2)(b). |
| NAILCO-COSKIN-002 | 4 CCR 731-1, Rule 1.7(I)(5); Rule 1.7(I)(4). |
| NAILCO-COSKIN-003 | 4 CCR 731-1, Rule 1.8(A)(1)(a). |
| NAILCO-MAN-007 | AAD Manicure and pedicure safety, Tip on strengthening polishes. |
| NAILCO-MAN-030 | South Carolina V-TECS Guide for Cosmetology (ERIC ED264398), V-TECS 92, evaluation, answer 3; V-TECS 92, evaluation, question 3. |
| NAILCO-CON-011 | AAD Artificial nails: dermatologists' tips for reducing nail damage, Introduction. |
| NAILCO-ENH-029 | AAD Dip powder manicure: 5 tips to keep your nails healthy, Skip the double dip. |
| NAILCO-ENH-039 | AAD Artificial nails: dermatologists' tips for reducing nail damage, Tip on curing lights. Reinecke and Hinshaw, Nail health in women, Nail cosmetics and skin cancer. |
| NAILCO-CHM-019 | OpenStax Organic Chemistry, Section 31.1, anionic polymerization and super glue. |
| NAILCO-TOO-007 | 4 CCR 731-1, Rule 1.7(A)(13); Rule 1.7(A)(12); Rule 1.7(G)(1); Rule 1.7(G)(2). |
| NAILCO-CHM-002 | Reinecke and Hinshaw, Nail health in women, Sculptured nails. 4 CCR 731-1, Rule 1.9(F)(1)(c). OpenStax Biology 2e, Section 3.1, Dehydration Synthesis. |
| NAILCO-TOO-004 | PSSCIVE Beauty Therapist XI, Manicure and Pedicure Equipment and Materials, cuticle nipper; cuticle knife; nail scissors; toe nail clippers. |
| NAILCO-CONAIL-001 | 4 CCR 731-1, Rule 1.9(F)(3)(a); Rule 1.9(G)(3). |
| NAILCO-CONAIL-002 | 4 CCR 731-1, Rule 1.7(C)(1). |
| NAILCO-CONAIL-003 | 4 CCR 731-1, Rule 1.8(A)(2)(a); Rule 1.9(F)(1)(c). |
| NAILCO-CONAIL-004 | 4 CCR 731-1, Rule 1.9(F)(3)(a). |

## Questions added from other state banks

`data/universal/nailtech-co.json` lists 140 general questions of 40 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 60 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `NAILCO-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.

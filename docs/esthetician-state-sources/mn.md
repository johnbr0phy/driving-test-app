# Minnesota esthetician written exams (accessed 2026-12-22)

State version `esthetician-mn` of `esthetician`. The Minnesota Board of Cosmetology uses PSI. An esthetician passes three written exams: General Theory, State and Written Practical. They can be taken together as a combo exam or one at a time. Practice has one item per scored question of all three, 155 in all, and omits the 20 unscored items. Advanced Practice Esthetician is a separate license with its own exams and is not covered. All questions are original Tigertest material. No actual, sample or third-party prep questions were used.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Minnesota Board of Cosmetology. Its site returns a bot check to scripts, so PSI and the Revisor of Statutes are cited | https://test-takers.psiexams.com/api/content/bulletin/6202 |
| Vendor | PSI | https://test-takers.psiexams.com/api/content/bulletin/6202 |
| Bulletin | PSI Minnesota cosmetology bulletin, effective 12/15/2026, esthetician pages 23 to 26 | https://test-takers.psiexams.com/api/content/bulletin/6202 |
| Combo exam | 155 scored and 20 unscored questions, 4 hours, $85 | https://test-takers.psiexams.com/api/content/bulletin/6202 |
| General Theory | 75 scored and 10 unscored questions, 1.5 hours, $33 | https://test-takers.psiexams.com/api/content/bulletin/6202 |
| State | 30 scored and 5 unscored questions, 1 hour, $24 | https://test-takers.psiexams.com/api/content/bulletin/6202 |
| Written Practical | 50 scored and 5 unscored questions, 1.5 hours, $28 | https://test-takers.psiexams.com/api/content/bulletin/6202 |
| Passing | 75% on each. All three are needed, together or one at a time, and only a failed exam is retaken | https://test-takers.psiexams.com/api/content/bulletin/6202 |
| Languages | English, Spanish and Vietnamese | https://test-takers.psiexams.com/api/content/bulletin/6202 |
| Statute | Minnesota Statutes 2026, chapter 155A | https://www.revisor.mn.gov/statutes/cite/155A/full |
| Rules | Minnesota Rules, chapter 2105 | https://www.revisor.mn.gov/rules/2105/full |

## Scored blueprint

PSI bulletin, effective 12/15/2026, pages 23 to 26. The bulletin prints percentages. The item counts round them so that each paper adds up to its scored total.

### General Theory (90 minutes)

| Category | Topic | Weight | Exact share | Scored items |
|---|---|---:|---:|---:|
| `mnEstSafety` | Safety and Infection Control | 35% | 26.25 | 26 |
| `mnEstClient` | Client Consultation and Professional Conduct | 10% | 7.5 | 7 |
| `mnEstSkin` | Skin Structure and Physiology | 14% | 10.5 | 11 |
| `mnEstFacials` | Basic Facials | 23% | 17.25 | 17 |
| `mnEstHairRemoval` | Hair Removal | 10% | 7.5 | 8 |
| `mnEstMakeup` | Makeup | 8% | 6 | 6 |
| | Total | 100% | 75 | 75 |

### State Exam (60 minutes)

| Category | Topic | Weight | Exact share | Scored items |
|---|---|---:|---:|---:|
| `mnEstGeneral` | Minnesota Board and Scope | 15% | 4.5 | 4 |
| `mnEstLicensing` | Minnesota Licensing | 25% | 7.5 | 8 |
| `mnEstPractice` | Minnesota Salon Practice | 45% | 13.5 | 14 |
| `mnEstEnforcement` | Minnesota Enforcement | 15% | 4.5 | 4 |
| | Total | 100% | 30 | 30 |

### Written Practical (90 minutes)

| Category | Topic | Weight | Exact share | Scored items |
|---|---|---:|---:|---:|
| `mnEstpSafety` | Practical: Safety and Infection Control | 24% | 12 | 12 |
| `mnEstpAnalysis` | Practical: Skin Analysis | 16% | 8 | 8 |
| `mnEstpFacial` | Practical: Basic Facial | 26% | 13 | 13 |
| `mnEstpMakeup` | Practical: Makeup | 12% | 6 | 6 |
| `mnEstpHairRemoval` | Practical: Hair Removal | 22% | 11 | 11 |
| | Total | 100% | 50 | 50 |

Halves round up for skin structure and hair removal and down for client consultation on General Theory. On the State exam they round up for the two largest topics, licensing and practice.

## Question sources

The editable file `tools/esthetician/states/mn.json` maps 29 items to `tools/esthetician/national.json` by `nationalId` and holds 126 questions written for this form. A national question is reused only when its checked citation exists and its answer is true in Minnesota. Every reused item is reworded on the same sourced subject. 44 questions cite chapter 155A or chapter 2105, and a question on a Minnesota rule names Minnesota in the stem or follows a Minnesota step. The commercial textbooks the bulletin lists were not used.

Section 155A.275 was repealed by 2026 c 119 art 4 s 38, so no question asks about special events permits. The rule for them, Minn. R. 2105.0410, subp. 2, is still printed but is not used. The rules still print the board's former name; the questions use the 2026 statutory name, Board of Cosmetology.

The [source list](../../tools/esthetician/states/esthetician-mn/sources.md) links every document and gives the source of each question.

## References by question

Questions appear in bank order.

| Question ID | References |
|---|---|
| ESTHMN-INF-005 | 29 CFR 1910.1030, July 1, 2024 edition (GPO), 29 CFR 1910.1030(h)(1)(ii)(B); 29 CFR 1910.1030(h)(1)(iv). |
| ESTHMN-INF-006 | 29 CFR 1910.1030, July 1, 2024 edition (GPO), 29 CFR 1910.1030(f)(5). |
| ESTHMN-MNSAF-002 | 29 CFR 1910.1030, July 1, 2024 edition (GPO), 29 CFR 1910.1030(f)(2)(i). |
| ESTHMN-MNSAF-003 | 29 CFR 1910.1030, July 1, 2024 edition (GPO), 29 CFR 1910.1030(h)(2)(ii); 29 CFR 1910.1030(h)(1)(iv). |
| ESTHMN-MNSAF-004 | CDC, Prevention of Hepatitis B Virus Infection in the United States, MMWR Recommendations and Reports 2018;67(1), PMC5837403 version 1, Background, transmission. |
| ESTHMN-MNSAF-005 | 29 CFR 1910.1200, July 1, 2024 edition (GPO), 29 CFR 1910.1200(g)(2)(iv); 29 CFR 1910.1200(g)(2)(ii); 29 CFR 1910.1200(g)(2)(vi); 29 CFR 1910.1200(g)(2)(viii). |
| ESTHMN-INF-014 | 29 CFR 1910.1200, July 1, 2024 edition (GPO), 29 CFR 1910.1200(g)(2); 29 CFR 1910.1200(g)(2)(v); 29 CFR 1910.1200(g)(2)(xi). |
| ESTHMN-INF-017 | 29 CFR 1910.1200, July 1, 2024 edition (GPO), 29 CFR 1910.1200(f)(8); 29 CFR 1910.1200(c), definition of immediate use. |
| ESTHMN-MNSAF-006 | 29 CFR 1910.1200, July 1, 2024 edition (GPO), 29 CFR 1910.1200, Appendix B, B.6.1. |
| ESTHMN-MNSAF-007 | 29 CFR 1910.155, July 1, 2024 edition (GPO), 29 CFR 1910.155(c)(9); 29 CFR 1910.155(c)(8); 29 CFR 1910.155(c)(10); 29 CFR 1910.155(c)(11). |
| ESTHMN-INF-010 | OpenStax, Microbiology (2016), web edition read 2026-12-22, Section 13.2, Autoclaves. |
| ESTHMN-MNSAF-008 | OpenStax, Microbiology (2016), web edition read 2026-12-22, Section 13.2, Autoclaves. |
| ESTHMN-INF-009 | OpenStax, Microbiology (2016), web edition read 2026-12-22, Section 13.3, Alcohols; Section 13.3, Peroxygens. |
| ESTHMN-MNSAF-009 | OpenStax, Microbiology (2016), web edition read 2026-12-22, Section 13.3, Quaternary ammonium salts. |
| ESTHMN-MNSAF-010 | OpenStax, Microbiology (2016), web edition read 2026-12-22, Section 13.3, Surfactants. |
| ESTHMN-MNSAF-011 | OpenStax, Microbiology (2016), web edition read 2026-12-22, Section 16.3, Reservoirs and Carriers. |
| ESTHMN-MNSAF-012 | OpenStax, Microbiology (2016), web edition read 2026-12-22, Section 16.3, Contact Transmission; Section 16.3, Vector Transmission. |
| ESTHMN-MNSAF-013 | OpenStax, Microbiology (2016), web edition read 2026-12-22, Section 21.2, Staphylococcal infections. New Jersey Department of Education, Division of Vocational Education, Related Science: Cosmetology (1972), ERIC ED072245, Unit II, bacteria, shapes and arrangements. |
| ESTHMN-INF-019 | NIH National Library of Medicine, MedlinePlus health topic, Scabies, page read 2026-12-22, Summary. |
| ESTHMN-MNSAF-014 | 29 CFR 1910.1030, July 1, 2024 edition (GPO), 29 CFR 1910.1030(g)(1)(i)(C). |
| ESTHMN-MNSAF-015 | NIH National Library of Medicine, MedlinePlus, Eye emergencies, page read 2026-12-22, Chemical in the eye, first aid. |
| ESTHMN-MNSAF-016 | 21 CFR 740.11, April 1, 2024 edition (GPO), 21 CFR 740.11(a)(1). |
| ESTHMN-MNSAF-017 | American Academy of Dermatology, How to test skin care products, last updated 8/10/21, How to test skin care products, tips. |
| ESTHMN-MNSAF-018 | 21 CFR 73.2190, April 1, 2025 edition (GPO), 21 CFR 73.2190(c). |
| ESTHMN-MNSAF-019 | CDC, Prevention of Hepatitis B Virus Infection in the United States, MMWR Recommendations and Reports 2018;67(1), PMC5837403 version 1, Clinical Features and Natural History. |
| ESTHMN-MNSAF-020 | OpenStax, Microbiology (2016), web edition read 2026-12-22, Section 21.2, Superficial Staphylococcal Infections. |
| ESTHMN-CON-018 | NIH National Library of Medicine, MedlinePlus Drug Information, Isotretinoin, last revised 08/15/2018, page read 2026-12-22, What special precautions should I follow?. |
| ESTHMN-MNCLI-002 | American Academy of Dermatology, 6 ways to remove unwanted hair, last updated 9/7/23, Waxing, how to get the best results. |
| ESTHMN-MNCLI-003 | American Academy of Dermatology, How to test skin care products, last updated 8/10/21, Tips for testing a skin care product. |
| ESTHMN-CON-001 | Snatchfold J, Cutaneous acceptability of a moisturizing cream in subjects with sensitive skin, J Cosmet Dermatol 2019;18(1):226-229, PMC7379718 version 1, Table 1, Skin phototype classification. |
| ESTHMN-MNCLI-004 | Pace F, Barbering: A Teacher's Guide, New Jersey Department of Education and Rutgers (April 1975), ERIC ED112217, Student Information Sheet E, Massage, item 2; Student Information Sheet E, Massage, item 1. |
| ESTHMN-MNCLI-005 | PSS Central Institute of Vocational Education (NCERT), Beauty and Wellness: Beauty Therapist, Class XI student handbook, CBSE, Unit 4, waxing, Contra-Indications to Treatment. |
| ESTHMN-MNCLI-006 | 21 CFR 201.327, April 1, 2025 edition (GPO), 21 CFR 201.327(c)(2); 21 CFR 201.327(d)(2). |
| ESTHMN-MNSKN-001 | OpenStax, Anatomy and Physiology 2e (2022), web edition read 2026-12-22, Section 5.1, The Epidermis. |
| ESTHMN-SKN-002 | OpenStax, Anatomy and Physiology 2e (2022), web edition read 2026-12-22, Section 5.1, Stratum Spinosum. |
| ESTHMN-MNSKN-002 | OpenStax, Anatomy and Physiology 2e (2022), web edition read 2026-12-22, Section 5.1, Stratum Basale. |
| ESTHMN-SKN-001 | OpenStax, Anatomy and Physiology 2e (2022), web edition read 2026-12-22, Section 5.1, Stratum Corneum. |
| ESTHMN-SKN-006 | OpenStax, Anatomy and Physiology 2e (2022), web edition read 2026-12-22, Section 5.1, Dermis; Section 5.1, Papillary Layer. |
| ESTHMN-SKN-012 | OpenStax, Anatomy and Physiology 2e (2022), web edition read 2026-12-22, Section 5.2, Sweat Glands. |
| ESTHMN-MNSKN-004 | OpenStax, Anatomy and Physiology 2e (2022), web edition read 2026-12-22, Section 5.1, Pigmentation, vitiligo; Section 5.1, Pigmentation, albinism. |
| ESTHMN-MNSKN-005 | DermNet, Terminology in dermatology, page read 2026-12-22, Lesion types, macule; Lesion types, papule; Lesion types, nodule; Lesion types, weal. |
| ESTHMN-DIS-021 | OpenStax, Anatomy and Physiology 2e (2022), web edition read 2026-12-22, Section 5.4, Basal Cell Carcinoma; Section 5.4, Squamous Cell Carcinoma; Section 5.4, Melanoma. |
| ESTHMN-MNSKN-006 | OpenStax, Microbiology (2016), web edition read 2026-12-22, Section 21.2, Impetigo. |
| ESTHMN-MNSKN-007 | New Jersey Department of Education, Division of Vocational Education, Related Science: Cosmetology (1972), ERIC ED072245, Unit IV, Diseases of the sebaceous glands. NIH National Library of Medicine, MedlinePlus health topic, Sweat, page read 2026-12-22, Summary. |
| ESTHMN-MNFAC-001 | PSS Central Institute of Vocational Education (NCERT), Beauty and Wellness: Beauty Therapist, Class XI student handbook, CBSE, Unit 2, types of skin, Dry skin. |
| ESTHMN-MNFAC-002 | PSS Central Institute of Vocational Education (NCERT), Beauty and Wellness: Beauty Therapist, Class XI student handbook, CBSE, Unit 2, types of skin, Oily skin. |
| ESTHMN-MNFAC-003 | Chuesomboon P and others, Potential of Encapsulated Bovine Colostrum in Powder-Based Formulations for Facial Clay, Peel-Off Gel, and Sleeping Gel Masks, Gels 2025;11(2):111, PMC11854522 version 1, Section 2.5.1, Blank Powder for Conventional Facial Clay Masks. |
| ESTHMN-MNFAC-004 | FDA, notice of guidance on labeling for cosmetics containing alpha hydroxy acids, Federal Register, January 10, 2005 (70 FR 1721), Section II, Comments on Draft Guidance. |
| ESTHMN-MNFAC-005 | PSS Central Institute of Vocational Education (NCERT), Beauty and Wellness: Beauty Therapist, Class XI student handbook, CBSE, Unit 2, Usage of masks. |
| ESTHMN-MNFAC-006 | Barnes TM and others, Vehicles for Drug Delivery and Cosmetic Moisturizers: Review and Comparison, Pharmaceutics 2021;13(12):2012, PMC8703425, Table 2, Common moisturizers. |
| ESTHMN-MNFAC-007 | American Academy of Dermatology, How to decode sunscreen labels, page read 2026-12-22, What does the SPF number on sunscreen mean?. |
| ESTHMN-FAC-021 | American Academy of Dermatology, How to decode sunscreen labels, page read 2026-12-22, What does the SPF number on sunscreen mean?. |
| ESTHMN-FAC-024 | 21 CFR 201.327, April 1, 2025 edition (GPO), 21 CFR 201.327(a)(2)(i); 21 CFR 201.327(a)(2)(ii). |
| ESTHMN-CHM-010 | Kornhauser A and others, The Effects of Topically Applied Glycolic Acid and Salicylic Acid on Ultraviolet Radiation-Induced Erythema, DNA Damage and Sunburn Cell Formation in Human Skin, J Dermatol Sci 2009;55(1):10-17, PMC2791365 version 1, Introduction. Măgerușan Ș and others, A Comprehensive Bibliographic Review Concerning the Efficacy of Organic Acids for Chemical Peels Treating Acne Vulgaris, Molecules 2023, PMC10608815 version 1, Section 4.2.1, Glycolic Acid. PSS Central Institute of Vocational Education (NCERT), Beauty and Wellness: Beauty Therapist, Class XI student handbook, CBSE, Unit 2, Whitehead Extraction, Mandelic acid. |
| ESTHMN-MNFAC-008 | Măgerușan Ș and others, A Comprehensive Bibliographic Review Concerning the Efficacy of Organic Acids for Chemical Peels Treating Acne Vulgaris, Molecules 2023, PMC10608815 version 1, Section 4.2.1, Glycolic Acid. |
| ESTHMN-MNFAC-009 | American Academy of Dermatology, Acne symptoms, page read 2026-12-22, Why are blackheads black?. |
| ESTHMN-ANA-020 | Pace F, Barbering: A Teacher's Guide, New Jersey Department of Education and Rutgers (April 1975), ERIC ED112217, Student Information Sheet E, Massage, item 6. |
| ESTHMN-MNFAC-010 | Central Board of Secondary Education, Beauty and Wellness, Class XI student handbook (2018), Unit 2, Massage Movements. |
| ESTHMN-ANA-015 | OpenStax, Anatomy and Physiology 2e (2022), web edition read 2026-12-22, Section 13.4, Cranial Nerves. |
| ESTHMN-CHM-002 | 21 CFR 701.3, April 1, 2024 edition (GPO), 21 CFR 701.3(f)(2); 21 CFR 701.3(f)(1); 21 CFR 701.3(f)(3). |
| ESTHMN-MNFAC-011 | New Jersey Department of Education, Division of Vocational Education, Related Science: Cosmetology (1972), ERIC ED072245, Unit VII, Mixtures, suspension. |
| ESTHMN-HRL-002 | PSS Central Institute of Vocational Education (NCERT), Beauty and Wellness: Beauty Therapist, Class XI student handbook, CBSE, Unit 4, Different types of hot wax, Hard wax; Unit 4, Different types of hot wax, Soft wax. |
| ESTHMN-HAI-001 | PSS Central Institute of Vocational Education (NCERT), Beauty and Wellness: Beauty Therapist, Class XI student handbook, CBSE, Unit 4, The growth cycle of hair, Catagen; Unit 4, The growth cycle of hair, Telogen; Unit 4, The growth cycle of hair, Anagen. |
| ESTHMN-HAI-002 | Grymowicz M and others, Hormonal Effects on Hair Follicles, Int J Mol Sci 2020;21(15):5342, PMC7432488 version 1, Section 4, Hirsutism. |
| ESTHMN-HRL-004 | American Academy of Dermatology, Hair removal: How to wax, page read 2026-12-22, Ensure optimal hair length. |
| ESTHMN-MNHRL-001 | American Academy of Dermatology, Hair removal: How to wax, page read 2026-12-22, Avoid retinoid creams before waxing. |
| ESTHMN-MNHRL-002 | American Academy of Dermatology, 6 ways to remove unwanted hair, last updated 9/7/23, Depilatories, Always, test first. |
| ESTHMN-MNHRL-003 | American Academy of Dermatology, 6 ways to remove unwanted hair, last updated 9/7/23, Threading, fast facts. |
| ESTHMN-HRL-005 | Yesiladali M and others, Where are we in the diagnosis and treatment of hirsutism? A narrative review, Rev Endocr Metab Disord 2026;27(5):1041-1057, PMC13615992 version 1, Mechanical hair removal, Temporary Methods. |
| ESTHMN-MNMUP-001 | Central Board of Secondary Education, Beauty and Wellness, Class XI student handbook (2018), Unit on makeup, Complementary Make-up Colours for Green Eyes. |
| ESTHMN-MNMUP-002 | PSS Central Institute of Vocational Education (NCERT), Beauty and Wellness: Beauty Therapist, Class XII student handbook, CBSE, Unit 1, Session 4, Terms. |
| ESTHMN-MNMUP-003 | PSS Central Institute of Vocational Education (NCERT), Beauty and Wellness: Beauty Therapist, Class XII student handbook, CBSE, Unit 1, Session 4, Terms. |
| ESTHMN-HRL-011 | 21 CFR 73.2550, April 1, 2025 edition (GPO), 21 CFR 73.2550(d)(2). |
| ESTHMN-MUP-005 | American Academy of Dermatology, When to toss your makeup and sunscreen, last updated 5/15/24, Introduction. |
| ESTHMN-MNMUP-004 | OpenStax, Organic Chemistry (2023), Section 31.1, anionic polymerization and super glue. |
| ESTHMN-MNGEN-001 | Minn. Stat. 155A.20(a). |
| ESTHMN-MNGEN-002 | Minn. Stat. 155A.20(a); Minn. Stat. 155A.20(a)(3) to (5). |
| ESTHMN-MNGEN-003 | Minn. R. 2105.0010, subp. 11e. |
| ESTHMN-MNGEN-004 | Minn. R. 2105.0010, subp. 13; Minn. R. 2105.0105, subp. 2; Minn. R. 2105.0105, subp. 2, item E; Minn. R. 2105.0105, subp. 2, item D. |
| ESTHMN-MNLIC-001 | Minn. R. 2105.0200, subp. 2, item A. Minn. Stat. 155A.271, subd. 1(a). |
| ESTHMN-MNLIC-002 | Minn. Stat. 155A.271, subd. 1(a). |
| ESTHMN-MNLIC-003 | Minn. R. 2105.0190, subp. 2. |
| ESTHMN-MNLIC-004 | Minn. R. 2105.0200, subp. 1; Minn. R. 2105.0330, subp. 2. |
| ESTHMN-MNLIC-005 | Minn. R. 2105.0200, subp. 1; Minn. R. 2105.0330, subp. 7, item C. |
| ESTHMN-MNLIC-006 | Minn. Stat. 155A.271, subd. 4. |
| ESTHMN-MNLIC-007 | Minn. R. 2105.0190, subp. 4, item A; Minn. R. 2105.0190, subp. 4, item C. |
| ESTHMN-MNLIC-008 | Minn. R. 2105.0322, subp. 6. |
| ESTHMN-MNPRA-001 | Minn. R. 2105.0105, subp. 2; Minn. R. 2105.0105, subp. 5, item A; Minn. R. 2105.0105, subp. 5, item B. |
| ESTHMN-MNPRA-002 | Minn. R. 2105.0105, subp. 2; Minn. R. 2105.0105, subp. 5. |
| ESTHMN-MNPRA-003 | Minn. R. 2105.0360, subp. 1. |
| ESTHMN-MNPRA-004 | Minn. R. 2105.0110, item E. |
| ESTHMN-MNPRA-005 | Minn. R. 2105.0110, item D. |
| ESTHMN-MNPRA-006 | Minn. R. 2105.0360, subp. 6, item F. |
| ESTHMN-MNPRA-007 | Minn. R. 2105.0375, subp. 4a, item C. |
| ESTHMN-MNPRA-008 | Minn. R. 2105.0390, item D. |
| ESTHMN-MNPRA-009 | Minn. R. 2105.0377, item D. |
| ESTHMN-MNPRA-010 | Minn. R. 2105.0105, subp. 4. |
| ESTHMN-MNPRA-011 | Minn. R. 2105.0360, subp. 6, item B. |
| ESTHMN-MNPRA-012 | Minn. R. 2105.0010, subp. 14. |
| ESTHMN-MNPRA-013 | Minn. Stat. 155A.29, subd. 2(4). |
| ESTHMN-MNPRA-014 | Minn. R. 2105.0322, subp. 10. |
| ESTHMN-MNENF-001 | Minn. R. 2105.0115, subp. 2, item A. |
| ESTHMN-MNENF-002 | Minn. R. 2105.0115, subp. 3. |
| ESTHMN-MNENF-003 | Minn. Stat. 155A.33, subd. 3(d). |
| ESTHMN-MNENF-004 | Minn. Stat. 155A.36. |
| ESTHMN-MNPSA-001 | Minn. R. 2105.0375, subp. 3. |
| ESTHMN-MNPSA-002 | Minn. R. 2105.0375, subp. 4, item A. |
| ESTHMN-MNPSA-003 | Minn. R. 2105.0375, subp. 4, item E. |
| ESTHMN-MNPSA-004 | Minn. R. 2105.0375, subp. 9; Minn. R. 2105.0375, subp. 4, item E; Minn. R. 2105.0375, subp. 10. |
| ESTHMN-MNPSA-005 | Minn. R. 2105.0375, subp. 4, item D. |
| ESTHMN-MNPSA-006 | Minn. R. 2105.0375, subp. 6, item C; Minn. R. 2105.0375, subp. 6, item A. |
| ESTHMN-MNPSA-007 | Minn. R. 2105.0375, subp. 5, item D. |
| ESTHMN-MNPSA-008 | Minn. R. 2105.0375, subp. 5, item E. |
| ESTHMN-MNPSA-009 | Minn. R. 2105.0375, subp. 15, item G. |
| ESTHMN-MNPSA-010 | Minn. R. 2105.0375, subp. 15, item E. |
| ESTHMN-MNPSA-011 | Minn. R. 2105.0375, subp. 6, item F. |
| ESTHMN-MNPSA-012 | Minn. R. 2105.0375, subp. 7, item E. |
| ESTHMN-MNPAN-001 | 21 CFR 201.327, April 1, 2025 edition (GPO), 21 CFR 201.327(i)(3)(ii)(A). |
| ESTHMN-MNPAN-002 | PSS Central Institute of Vocational Education (NCERT), Beauty and Wellness: Beauty Therapist, Class XI student handbook, CBSE, Unit 2, Whitehead Extraction. |
| ESTHMN-MNPAN-003 | DermNet, Terminology in dermatology, page read 2026-12-22, Colour, telangiectasia; Colour, erythema; Colour, purpura. |
| ESTHMN-DIS-024 | New Jersey Department of Education, Division of Vocational Education, Related Science: Cosmetology (1972), ERIC ED072245, Unit IV, The Skin, Lesions. |
| ESTHMN-MNPAN-005 | New Jersey Department of Education, Division of Vocational Education, Related Science: Cosmetology (1972), ERIC ED072245, Unit IV, The Skin, Lesions (scan text); Unit IV, The Skin, Lesions. |
| ESTHMN-MNPAN-006 | New Jersey Department of Education, Division of Vocational Education, Related Science: Cosmetology (1972), ERIC ED072245, Unit IV, The Skin, Glossary, Chloasma; Unit IV, The Skin, Glossary, Keratoma. |
| ESTHMN-MNPAN-007 | OpenStax, Anatomy and Physiology 2e (2022), web edition read 2026-12-22, Section 5.4, Scars and Keloids. |
| ESTHMN-DIS-022 | OpenStax, Anatomy and Physiology 2e (2022), web edition read 2026-12-22, Section 5.4, Melanoma. |
| ESTHMN-MNPFA-001 | South Carolina Department of Education, V-TECS Guide for Cosmetology (1985), ERIC ED264398, Performance Objective V-TECS 85, Give Facials; Performance Objective V-TECS 85, checklist. |
| ESTHMN-MNPFA-002 | 21 CFR 201.327, April 1, 2025 edition (GPO), 21 CFR 201.327(e)(1)(ii); 21 CFR 201.327(e)(4). |
| ESTHMN-MNPFA-003 | Măgerușan Ș and others, A Comprehensive Bibliographic Review Concerning the Efficacy of Organic Acids for Chemical Peels Treating Acne Vulgaris, Molecules 2023, PMC10608815 version 1, Section 4.2.1, Glycolic Acid. |
| ESTHMN-MNPFA-004 | Barnes TM and others, Vehicles for Drug Delivery and Cosmetic Moisturizers: Review and Comparison, Pharmaceutics 2021;13(12):2012, PMC8703425, Section 7.1.2, Emollients; Table 2, Common moisturizers. |
| ESTHMN-MNPFA-005 | PSS Central Institute of Vocational Education (NCERT), Beauty and Wellness: Beauty Therapist, Class XII student handbook, CBSE, Unit 2, Session 2, Using an Electric Brush. |
| ESTHMN-MNPFA-006 | PSS Central Institute of Vocational Education (NCERT), Beauty and Wellness: Beauty Therapist, Class XII student handbook, CBSE, Unit 2, Session 2, Electric brush, Contra-indications. |
| ESTHMN-MNPFA-007 | South Carolina Department of Education, V-TECS Guide for Cosmetology (1985), ERIC ED264398, Performance Objective V-TECS 85, Give Facials. |
| ESTHMN-MNPFA-008 | South Carolina Department of Education, V-TECS Guide for Cosmetology (1985), ERIC ED264398, Performance Objective V-TECS 85, Give Facials. |
| ESTHMN-MNPFA-009 | Ntoumas I and others, The Impact of Relaxation Massage Prior to Bedtime on Sleep Quality and Quantity in People with Symptoms of Chronic Insomnia, Healthcare (Basel) 2025;13(2):180, PMC11765054 version 1, Section 2.6.1, Relaxation Massage. |
| ESTHMN-MNPFA-010 | OpenStax, Anatomy and Physiology 2e (2022), web edition read 2026-12-22, Section 2.4, The Concept of pH. |
| ESTHMN-MNPFA-011 | PSS Central Institute of Vocational Education (NCERT), Beauty and Wellness: Beauty Therapist, Class XII student handbook, CBSE, Unit 1, Session 7, Using Cold Cream. |
| ESTHMN-MNPFA-012 | Barnes TM and others, Vehicles for Drug Delivery and Cosmetic Moisturizers: Review and Comparison, Pharmaceutics 2021;13(12):2012, PMC8703425, Table 2, Common moisturizers. |
| ESTHMN-MNPFA-013 | PSS Central Institute of Vocational Education (NCERT), Beauty and Wellness: Beauty Therapist, Class XII student handbook, CBSE, Unit 2, Session 1, steaming, step 4. |
| ESTHMN-MNPMU-001 | PSS Central Institute of Vocational Education (NCERT), Beauty and Wellness: Beauty Therapist, Class XII student handbook, CBSE, Unit 1, Session 2, Types of Blush, Cream Blush; Unit 1, Session 2, Types of Blush, Powder Blush. |
| ESTHMN-MNPMU-002 | PSS Central Institute of Vocational Education (NCERT), Beauty and Wellness: Beauty Therapist, Class XII student handbook, CBSE, Unit 1, Session 3, Application of Foundation. |
| ESTHMN-MNPMU-003 | Central Board of Secondary Education, Beauty and Wellness, Class XI student handbook (2018), Corrective Make-up for Eyes, Wide-Set Eyes. |
| ESTHMN-MNPMU-004 | PSS Central Institute of Vocational Education (NCERT), Beauty and Wellness: Beauty Therapist, Class XII student handbook, CBSE, Unit 1, Session 3, Application of Lipstick. |
| ESTHMN-MNPMU-005 | PSS Central Institute of Vocational Education (NCERT), Beauty and Wellness: Beauty Therapist, Class XI student handbook, CBSE, Unit 4, Threading, eyebrow shapes, Long face shape; Unit 4, Threading, eyebrow shapes, Round face shape. |
| ESTHMN-MNPMU-006 | South Carolina Department of Education, V-TECS Guide for Cosmetology (1985), ERIC ED264398, Performance Objective V-TECS 87, performance guide. |
| ESTHMN-MNPHR-001 | South Carolina Department of Education, V-TECS Guide for Cosmetology (1985), ERIC ED264398, V-TECS 88, written question 122 and answer. |
| ESTHMN-MNPHR-002 | American Academy of Dermatology, Hair removal: How to wax, page read 2026-12-22, Apply the wax; Remove the cloth strip. |
| ESTHMN-MNPHR-003 | PSS Central Institute of Vocational Education (NCERT), Beauty and Wellness: Beauty Therapist, Class XI student handbook, CBSE, Unit 4, Waxing procedure, step 9. |
| ESTHMN-MNPHR-004 | American Academy of Dermatology, Hair removal: How to wax, page read 2026-12-22, Apply the cloth strip. |
| ESTHMN-MNPHR-005 | American Academy of Dermatology, Hair removal: How to wax, page read 2026-12-22, Warm the wax. |
| ESTHMN-MNPHR-006 | PSS Central Institute of Vocational Education (NCERT), Beauty and Wellness: Beauty Therapist, Class XI student handbook, CBSE, Unit 4, Waxing Preparation, step 3. |
| ESTHMN-MNPHR-007 | PSS Central Institute of Vocational Education (NCERT), Beauty and Wellness: Beauty Therapist, Class XI student handbook, CBSE, Unit 4, Aftercare advice. |
| ESTHMN-MNPHR-008 | Minn. R. 2105.0375, subp. 14. |
| ESTHMN-MNPHR-009 | American Academy of Dermatology, Hair removal: How to wax, page read 2026-12-22, Soothe your skin, closing advice. |
| ESTHMN-MNPHR-010 | Minn. R. 2105.0375, subp. 7, item O; Minn. R. 2105.0375, subp. 7, item O(6). |
| ESTHMN-MNPHR-011 | American Academy of Dermatology, Hair removal: How to wax, page read 2026-12-22, Reduce discomfort. |

## Questions added from other state banks

`data/universal/esthetician-mn.json` lists 45 general questions of 23 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 155 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `ESTHMN-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.

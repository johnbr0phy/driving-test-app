# Minnesota cosmetologist written exams (accessed 2026-12-22)

State version `cosmetology-mn` of `cosmetology`. The Minnesota Board of Cosmetology uses PSI. A cosmetologist passes three written exams: General Theory, State and Written Practical. They can be taken together as a combo exam or one at a time. Practice has one item per scored question of all three, 190 in all, and omits the 20 unscored items. All questions are original Tigertest material. No actual, sample or third-party prep questions were used.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Minnesota Board of Cosmetology. Its site returns a bot check to scripts, so PSI and the Revisor of Statutes are cited | https://test-takers.psiexams.com/api/content/bulletin/6202 |
| Vendor | PSI | https://test-takers.psiexams.com/mncos |
| Bulletin | PSI Minnesota cosmetology bulletin, effective 12/15/2026 | https://test-takers.psiexams.com/api/content/bulletin/6202 |
| Combo exam | 190 scored and 20 unscored questions, 5 hours, $85 | https://test-takers.psiexams.com/api/content/bulletin/6202 |
| General Theory | 100 scored and 10 unscored questions, 2 hours, $33 | https://test-takers.psiexams.com/api/content/bulletin/6202 |
| State | 30 scored and 5 unscored questions, 1 hour, $24 | https://test-takers.psiexams.com/api/content/bulletin/6202 |
| Written Practical | 60 scored and 5 unscored questions, 2 hours, $28 | https://test-takers.psiexams.com/api/content/bulletin/6202 |
| Passing | 75% on each | https://test-takers.psiexams.com/api/content/bulletin/6202 |
| Languages | English, Spanish and Vietnamese | https://test-takers.psiexams.com/api/content/bulletin/6202 |
| Statute | Minnesota Statutes 2026, chapter 155A | https://www.revisor.mn.gov/statutes/cite/155A/full |
| Rules | Minnesota Rules, chapter 2105 | https://www.revisor.mn.gov/rules/2105/full |

## Scored blueprint

### General Theory (120 minutes)

| Category | Topic | Scored items |
|---|---|---:|
| `mnSafety` | Safety and Infection Control | 25 |
| `mnClients` | Client Services | 4 |
| `mnAnatomy` | Hair, Skin and Nail Anatomy | 8 |
| `mnShampoo` | Shampooing and Scalp Care | 5 |
| `mnStyling` | Hairstyling | 7 |
| `mnCutting` | Haircutting | 12 |
| `mnColor` | Haircoloring | 12 |
| `mnTexture` | Chemical Texture | 11 |
| `mnEsthetics` | Skin Care | 8 |
| `mnNails` | Nail Care | 8 |
| | Total | 100 |

### State Exam (60 minutes)

| Category | Topic | Scored items |
|---|---|---:|
| `mnGeneral` | Minnesota Board and Scope | 4 |
| `mnLicensing` | Minnesota Licensing | 8 |
| `mnPractice` | Minnesota Salon Practice | 14 |
| `mnEnforcement` | Minnesota Enforcement | 4 |
| | Total | 30 |

### Written Practical (120 minutes)

| Category | Topic | Scored items |
|---|---|---:|
| `mnpSafety` | Practical: Safety | 9 |
| `mnpShampoo` | Practical: Shampoo and Analysis | 7 |
| `mnpStyling` | Practical: Styling | 6 |
| `mnpColor` | Practical: Haircolor | 8 |
| `mnpWaving` | Practical: Permanent Waving | 4 |
| `mnpRelaxing` | Practical: Relaxing | 4 |
| `mnpCutting` | Practical: Haircutting | 8 |
| `mnpSkin` | Practical: Facials and Makeup | 5 |
| `mnpRemoval` | Practical: Hair Removal | 3 |
| `mnpNails` | Practical: Manicure and Pedicure | 4 |
| `mnpEnhance` | Practical: Nail Enhancements | 2 |
| | Total | 60 |

The State outline gives percentages: general information 15%, licensing 25%, practice 45% and enforcement 15%. On 30 questions that is 4.5, 7.5, 13.5 and 4.5. We use 4, 8, 14 and 4, giving the extra items to the two largest topics.

## Question sources

The editable file `tools/cosmetology/states/mn.json` maps 20 items to `tools/cosmetology/national.json` by `nationalId` and holds 170 questions written for this form. A national question is reused only when its checked citation exists and its answer is true in Minnesota. Most reused items are reworded on the same sourced subject, with harder wrong answers. 41 questions cite chapter 155A or chapter 2105. The commercial textbooks the bulletin lists were not used.

Section 155A.275 was repealed by 2026 c 119 art 4 s 38, so no question asks about special events permits. The rule for them, Minn. R. 2105.0410, subp. 2, is still printed but is not used.

The [source list](../../tools/cosmetology/states/cosmetology-mn/sources.md) links every document.

## References by question

Questions appear in bank order.

| Question ID | References |
|---|---|
| COSMOMN-INF-018 | OpenStax, Microbiology (2016), 21.4, Tineas; 21.4, Table 21.3. |
| COSMOMN-INF-001 | OpenStax, Microbiology (2016), 13.1, Degerming; 13.1, Sanitization. |
| COSMOMN-INF-023 | 29 CFR 1910.1030, Bloodborne pathogens, 1910.1030(b), Universal Precautions, p. 296; 1910.1030(b), Other Potentially Infectious Materials, item (1), p. 296; 1910.1030(d)(1), p. 297. |
| COSMOMN-INF-035 | OpenStax, Microbiology (2016), 16.3, Contact Transmission. |
| COSMOMN-INF-022 | OpenStax, Microbiology (2016), 21.2, Staphylococcal Infections of the Skin; 21.2, Streptococcal Infections of the Skin. New Jersey Department of Education, Division of Vocational Education, Related Science: Cosmetology, Unit II, The Unseen World, Bacteria. |
| COSMOMN-INF-015 | 29 CFR 1910.1030, Bloodborne pathogens, 1910.1030(g)(1)(i)(C)-(E), p. 305. |
| COSMOMN-INF-033 | 29 CFR 1910.1200, Hazard communication, 1910.1200(c), Immediate use, p. 544; 1910.1200(f)(8), p. 548. |
| COSMOMN-SAF-001 | OpenStax, Microbiology (2016), Section 18.5; Section 18.5, Vaccines; Section 18.5, Subunit Vaccines and Table 18.3; Section 18.5, Table 18.3, Subunit row. |
| COSMOMN-SAF-002 | 29 CFR 1910.1200, 29 CFR 1910.1200(g)(2). |
| COSMOMN-SAF-003 | 29 CFR 1910.1200, 29 CFR 1910.1200(c), Signal word. |
| COSMOMN-SAF-004 | 21 CFR 740.11, 21 CFR 740.11(a)(1). |
| COSMOMN-SAF-005 | 29 CFR 1910.155, 29 CFR 1910.155(c)(10); 29 CFR 1910.155(c)(8); 29 CFR 1910.155(c)(9). |
| COSMOMN-SAF-006 | NIH National Library of Medicine, MedlinePlus, Eye emergencies, Chemical in the eye, first aid. |
| COSMOMN-SAF-007 | 29 CFR 1910.1200, Hazard communication, 29 CFR 1910.1200, Appendix A, A.4.1.1. Cal/OSHA, The Cal/OSHA Hazard Communication Regulation, a Guide for Employers That Use Hazardous Chemicals, June 2023, Attachment C, Labels and Pictograms, pictogram table, page 16, Exclamation Mark; Attachment C, Labels and Pictograms, pictogram table, page 16, Health Hazard; Attachment C, Labels and Pictograms, pictogram table, page 16, Corrosion. |
| COSMOMN-SAF-008 | 21 CFR 701.3, 21 CFR 701.3(f)(1); 21 CFR 701.3(f)(2). |
| COSMOMN-SAF-009 | 29 CFR 1910.1030, 29 CFR 1910.1030(h)(2)(ii); 29 CFR 1910.1030(h)(1)(iv). |
| COSMOMN-SAF-010 | 29 CFR 1910.1030, 29 CFR 1910.1030(f)(2)(i). |
| COSMOMN-SAF-011 | 29 CFR 1910.1200, 29 CFR 1910.1200(g)(2)(ix); 29 CFR 1910.1200, Appendix D, Table D.1, item 9; 29 CFR 1910.1200, Appendix D, Table D.1, item 5. |
| COSMOMN-SAF-012 | OpenStax, College Physics 2e (2022), Section 23.8, Figure 23.34; Section 23.8, ground fault interrupter; 23.8, ground fault interrupter. |
| COSMOMN-SAF-013 | OpenStax, Microbiology (2016), Section 13.2, Autoclaves. |
| COSMOMN-SAF-014 | California Board of Barbering and Cosmetology, Health and Safety Course textbook, Communicable diseases section, blood-borne diseases. |
| COSMOMN-SAF-015 | NIH National Library of Medicine, MedlinePlus health topic, Impetigo, Summary. NIH National Library of Medicine, MedlinePlus health topic, Cold Sores, Summary. NIH National Library of Medicine, MedlinePlus health topic, Scabies, Summary. |
| COSMOMN-SAF-016 | California Board of Barbering and Cosmetology, Health and Safety Course textbook, Section 2, Safely using chemicals, chemical blowouts. |
| COSMOMN-LAW-001 | Minn. R. 2105.0375, subp. 4a. |
| COSMOMN-LAW-002 | Minn. R. 2105.0375, subp. 4. |
| COSMOMN-NAL-019 | NIDDK, Diabetes & Foot Problems, last reviewed January 2017, What can I do to keep my feet healthy? / Wash your feet every day. |
| COSMOMN-SKN-020 | Department of Basic Education (South Africa), Hairdressing Technology Teacher Guide Year 3: Barbering, Chapter 3, Unit 3, Hair density. |
| COSMOMN-CON-001 | Department of Basic Education (South Africa), Hairdressing Technology Teacher Guide Year 3: Barbering, Chapter 3, Unit 3, Analyse the hair, skin and scalp. |
| COSMOMN-CON-002 | South Carolina Department of Education, V-TECS Guide for Cosmetology (1985), ERIC ED264398, Skin sensitivity test, performance guide, step 5. |
| COSMOMN-ANA-012 | OpenStax, Anatomy and Physiology 2e (2022), 5.2 Accessory Structures of the Skin, Hair. |
| COSMOMN-ANA-002 | OpenStax, Anatomy and Physiology 2e (2022), 5.1 Layers of the Skin, Stratum Basale; 5.1 Layers of the Skin, The Epidermis. |
| COSMOMN-ANA-101 | Department of Basic Education (South Africa), Hairdressing Technology Teacher Guide Year 3: Barbering, Chapter 3, Type of Hair. |
| COSMOMN-ANA-102 | Department of Basic Education (South Africa), Hairdressing Technology Teacher Guide Year 3: Barbering, Chapter 4, Side bonds of the cortex. |
| COSMOMN-ANA-103 | New Jersey Department of Education, Division of Vocational Education, Related Science: Cosmetology, Unit V, The hair and scalp, split hair ends; Unit V, The hair and scalp, beaded hair. |
| COSMOMN-ANA-104 | DermNet, Terminology in dermatology, Lesion types, papule; Lesion types, pustule; Lesion types, vesicle; Lesion types, macule. |
| COSMOMN-ANA-105 | New Jersey Department of Education, Division of Vocational Education, Related Science: Cosmetology, Unit VI, The Nail, structures surrounding the nail; Unit VI, structure of the nail. |
| COSMOMN-ANA-106 | NIH National Library of Medicine, MedlinePlus Medical Encyclopedia, Nail abnormalities, Considerations. |
| COSMOMN-SHA-001 | Gavazzoni Dias MFR, Hair Cosmetics: An Overview, Int J Trichology 2015;7(1):2-15, PMC4387693 version 1, Surfactants section. |
| COSMOMN-SHA-002 | Gavazzoni Dias MFR, Hair Cosmetics: An Overview, Int J Trichology 2015;7(1):2-15, PMC4387693 version 1, Conditioners section. |
| COSMOMN-SHA-003 | South Carolina Department of Education, V-TECS Guide for Cosmetology (1985), ERIC ED264398, Performance Objective V-TECS 53, written question 7; Performance Objective V-TECS 53, answers 6 and 7. |
| COSMOMN-SHA-004 | New Jersey Department of Education, Division of Vocational Education, Related Science: Cosmetology, Diseases of the sebaceous glands. |
| COSMOMN-SHA-005 | Department of Basic Education (South Africa), Hairdressing Technology Teacher Guide Year 3: Barbering, Chapter 4, Unit 1, Basics of chemistry. OpenStax, Anatomy and Physiology 2e (2022), Section 2.4, The concept of pH. |
| COSMOMN-STY-001 | South Carolina Department of Education, V-TECS Guide for Cosmetology (1985), ERIC ED264398, Performing wig services, V-TECS 97, answers. |
| COSMOMN-STY-002 | South Carolina Department of Education, V-TECS Guide for Cosmetology (1985), ERIC ED264398, V-TECS 101, set and style a wig, answers. |
| COSMOMN-STY-003 | South Carolina Department of Education, V-TECS Guide for Cosmetology (1985), ERIC ED264398, Performance Objective V-TECS 61, performance guide, step 13. |
| COSMOMN-STY-004 | South Carolina Department of Education, V-TECS Guide for Cosmetology (1985), ERIC ED264398, Performance Objective V-TECS 60, written question 3; Performance Objective V-TECS 60, answers. |
| COSMOMN-STY-005 | American Academy of Dermatology, Hairstyles that pull can lead to hair loss, How can I prevent hair loss caused by my hairstyle?; Introduction. |
| COSMOMN-STY-006 | South Carolina Department of Education, V-TECS Guide for Cosmetology (1985), ERIC ED264398, Performance Objective V-TECS 61, checklist; Performance Objective V-TECS 61, written question 4; Performance Objective V-TECS 61, answers 3 and 4. |
| COSMOMN-STY-007 | South Carolina Department of Education, V-TECS Guide for Cosmetology (1985), ERIC ED264398, Performance objective 62, question 2; Performance objective 62, evaluation answers. |
| COSMOMN-CUT-001 | Central Board of Secondary Education, Beauty and Wellness, Class XI student handbook (2018), Unit 6, Various Hair Cutting Lines. |
| COSMOMN-CUT-002 | South Africa Department of Basic Education, Hairdressing Technology Teacher Guide, Year 3 (Afro), Chapter 5, Unit 3, Cutting techniques; Chapter 5, Unit 1, Reference points. |
| COSMOMN-CUT-003 | Department of Basic Education (South Africa), Hairdressing Technology Teacher Guide Year 3: Afro, Chapter 5, Unit 1, Reference points, Parietal ridge. |
| COSMOMN-CUT-004 | Department of Basic Education (South Africa), Hairdressing Technology Teacher Guide Year 3: Afro, Chapter 5, Unit 1, Reference points, lines and angles. |
| COSMOMN-CUT-005 | Department of Basic Education (South Africa), Hairdressing Technology Teacher Guide Year 3: Afro, Cutting tools, texturizing shears. |
| COSMOMN-CUT-006 | New Jersey Department of Education, Vocational-Technical Curriculum Laboratory, Haircutting Guide for Cosmetology Students (1977), ERIC ED138745, Manipulating techniques with scissors, Slithering. |
| COSMOMN-CUT-007 | South Africa Department of Basic Education, Hairdressing Technology Teacher Guide, Year 3 (Afro), Chapter 5, Unit 3, Slide Cutting; Chapter 5, Unit 3, Scissor over comb. |
| COSMOMN-CUT-008 | New Jersey Department of Education, Vocational-Technical Curriculum Laboratory, Haircutting Guide for Cosmetology Students (1977), ERIC ED138745, Page 5 as printed (PDF page 13), Haircutting Implements and Their Uses (quoted as the scanned text layer spells it; see the page image). |
| COSMOMN-CUT-009 | Department of Basic Education (South Africa), Hairdressing Technology Teacher Guide Year 3: Afro, Chapter 5, Unit 1, Reference points, lines and angles; Chapter 5, Unit 1, Reference points, lines. |
| COSMOMN-CUT-010 | Department of Basic Education (South Africa), Hairdressing Technology Teacher Guide Year 3: Afro, Chapter 5, Unit 2, Parts of a scissors. |
| COSMOMN-CUT-011 | BCcampus, Barbering Techniques for Hairstylists (Magtiza and Franceschini, 2021), Section 3.1, Facial Hair Reduction Methods. |
| COSMOMN-CUT-012 | Department of Basic Education (South Africa), Hairdressing Technology Teacher Guide Year 3: Barbering, Chapter 5, Salon practice, step 11b. |
| COSMOMN-COL-001 | Central Board of Secondary Education, Beauty and Wellness, Class XI student handbook (2018), Unit 7, Things to be examined before Applying Hair Colour. |
| COSMOMN-COL-002 | Central Board of Secondary Education, Beauty and Wellness, Class XI student handbook (2018), Unit 7, Complementary Colours. |
| COSMOMN-COL-003 | Central Board of Secondary Education, Beauty and Wellness, Class XI student handbook (2018), Unit 7, Tertiary Colours. |
| COSMOMN-COL-004 | 21 CFR 73.2110, 21 CFR 73.2110(c). Hair dye poisoning and the developing world, J Emerg Trauma Shock 2009, PMC2700586, Hair dyes, basic facts. FDA, Termination of Listing of Color Additives Exempt From Certification; Lead Acetate, Federal Register, October 8, 2021, Summary. 21 CFR 73.2550, 21 CFR 73.2550(c). |
| COSMOMN-COL-005 | New Jersey Department of Education, Division of Vocational Education, Related Science: Cosmetology, Unit VIII, Compounds. |
| COSMOMN-COL-006 | Gavazzoni Dias MFR, Hair Cosmetics: An Overview, Int J Trichology 2015;7(1):2-15, PMC4387693 version 1, Demi-permanent dyes. |
| COSMOMN-COL-007 | Gavazzoni Dias MFR, Hair Cosmetics: An Overview, Int J Trichology 2015;7(1):2-15, PMC4387693, Hair dyes. |
| COSMOMN-COL-008 | Gavazzoni Dias MFR, Hair Cosmetics: An Overview, Int J Trichology 2015;7(1):2-15, PMC4387693 version 1, Hair dyes. |
| COSMOMN-COL-009 | Central Board of Secondary Education, Beauty and Wellness, Class XI student handbook (2018), Unit 7, Different Volumes and Developer Strength. |
| COSMOMN-COL-010 | BCcampus, Hair Colour for Hairstylists: Level 2 (2021), Section 1.2, Melanin. |
| COSMOMN-COL-011 | New Jersey Department of Education, Division of Vocational Education, Related Science: Cosmetology, Unit VIII, Bleaches. |
| COSMOMN-COL-012 | South Carolina Department of Education, V-TECS Guide for Cosmetology (1985), ERIC ED264398, V-TECS 76, answers. |
| COSMOMN-TEX-003 | New Jersey Department of Education, Division of Vocational Education, Related Science: Cosmetology, Unit VII, The Chemistry of Hair Products, How Cold Wave Solutions Work; Unit VII, The Chemistry of Hair Products, Oxidation Reduction. |
| COSMOMN-TEX-016 | Gavazzoni Dias MFR, Hair Cosmetics: An Overview, Int J Trichology 2015;7(1):2-15, PMC4387693 version 1, Hair straightening section. |
| COSMOMN-TEX-020 | Gavazzoni Dias MFR, Hair Cosmetics: An Overview, Int J Trichology 2015;7(1):2-15, PMC4387693 version 1, Hair straightening section. |
| COSMOMN-CHM-005 | New Jersey Department of Education, Division of Vocational Education, Related Science: Cosmetology, Unit VII, The Chemistry of Hair Products, Oxidation Reduction; Unit VII, The Chemistry of Hair Products, How Cold Wave Solutions Work, summary. |
| COSMOMN-TXT-001 | Department of Basic Education (South Africa), Hairdressing Technology Teacher Guide Year 3: Afro, No-lye relaxers; Hydroxide neutralization. |
| COSMOMN-TXT-002 | Gavazzoni Dias MFR, Hair Cosmetics: An Overview, Int J Trichology 2015;7(1):2-15, PMC4387693 version 1, Hair straighteners. |
| COSMOMN-TXT-003 | Gavazzoni Dias MFR, Hair Cosmetics: An Overview, Int J Trichology 2015;7(1):2-15, PMC4387693 version 1, Hair straightening. |
| COSMOMN-TXT-004 | Department of Basic Education (South Africa), Hairdressing Technology Teacher Guide Year 3: Afro, Hydroxide relaxers. |
| COSMOMN-TXT-005 | Department of Basic Education (South Africa), Hairdressing Technology Teacher Guide Year 3: Afro, Chapter 7, Unit 1, Thio Relaxers. |
| COSMOMN-TXT-006 | New Jersey Department of Education, Division of Vocational Education, Related Science: Cosmetology, Unit VIII, Metallic tints. |
| COSMOMN-TXT-007 | Department of Basic Education (South Africa), Hairdressing Technology Teacher Guide Year 3: Afro, Chemical hair relaxing unit, base cream. |
| COSMOMN-EST-001 | PSS Central Institute of Vocational Education (NCERT), Beauty and Wellness: Beauty Therapist, Class XI student handbook, CBSE, Unit 2, Session 2, Skin types, Dry skin. |
| COSMOMN-EST-002 | Central Board of Secondary Education, Beauty and Wellness, Class XI student handbook (2018), Unit 5, Session 1, Advance Techniques of Facial, Galvanic Facial Treatment. |
| COSMOMN-EST-003 | Barnes TM and others, Vehicles for Drug Delivery and Cosmetic Moisturizers: Review and Comparison, Pharmaceutics 2021;13(12):2012, PMC8703425, Section 7.1.2, Emollients; Table 2, Common moisturizers. |
| COSMOMN-EST-004 | FDA, notice of draft guidance on labeling for cosmetics containing alpha hydroxy acids, Federal Register, December 2, 2002 (67 FR 71577), draft guidance, Sunburn Alert statement. |
| COSMOMN-EST-005 | 21 CFR 73.2550, 21 CFR 73.2550(c)(4); 21 CFR 73.2550(c). |
| COSMOMN-EST-006 | PSS Central Institute of Vocational Education (NCERT), Beauty and Wellness: Beauty Therapist, Class XII student handbook, CBSE, Unit 1, Session 4, Terms. |
| COSMOMN-EST-007 | Pace F, Barbering: A Teacher's Guide, New Jersey Department of Education and Rutgers (April 1975), ERIC ED112217, Student information sheet, E, Massage. New Jersey Department of Education, Division of Vocational Education, Related Science: Cosmetology, Unit III, The Human Body, Muscle Massage. |
| COSMOMN-EST-008 | American Academy of Ophthalmology, eye makeup safety page, How to Avoid Eye Infection. |
| COSMOMN-NAL-003 | OpenStax, Microbiology (2016), 21.4, Table 21.3; 21.4, Figure 21.29. |
| COSMOMN-NAL-002 | New Jersey Department of Education, Division of Vocational Education, Related Science: Cosmetology, Unit VI, The Nail, Disorders of the Nail. |
| COSMOMN-NLS-001 | South Carolina Department of Education, V-TECS Guide for Cosmetology (1985), ERIC ED264398, V-TECS 92, evaluation, answer 3; V-TECS 92, evaluation, question 3. |
| COSMOMN-NLS-002 | Reinecke JK, Hinshaw MA, Nail health in women, Int J Womens Dermatol 2020;6(2):73-79, PMC7105659 version 1, Sculptured nails. |
| COSMOMN-NLS-003 | American Academy of Dermatology, Dermatologist's secret for removing gel nail polish at home, Growing your nails out. |
| COSMOMN-NLS-004 | Reinecke JK, Hinshaw MA, Nail health in women, Int J Womens Dermatol 2020;6(2):73-79, PMC7105659 version 1, Nail cosmetics and skin cancer. |
| COSMOMN-NLS-005 | Cole de Paula A and others, Nail Polishes: A Review on Composition, Presence of Toxic Components, and Inadequate Labeling, Dermatol Res Pract 2025;2025:6330337, PMC11991789 version 1, Section 3.1.1, Nitrocellulose (NC); Section 1, Introduction. |
| COSMOMN-LAW-003 | Minn. R. 2105.0375, subp. 13. |
| COSMOMN-GEN-001 | Minn. Stat. 155A.20, paragraph (a). |
| COSMOMN-GEN-002 | Minn. Stat. 155A.23, subd. 4. Minn. R. 2105.0105, subp. 5. |
| COSMOMN-GEN-003 | Minn. R. 2105.0010, subp. 14. |
| COSMOMN-GEN-004 | Minn. R. 2105.0105, subp. 3. |
| COSMOMN-LIC-001 | Minn. Stat. 155A.25, subd. 4. |
| COSMOMN-LIC-002 | Minn. R. 2105.0200, subp. 2. |
| COSMOMN-LIC-003 | Minn. R. 2105.0200, subp. 1. |
| COSMOMN-LIC-004 | Minn. R. 2105.0322, subp. 6. |
| COSMOMN-LIC-005 | Minn. R. 2105.0322, subp. 10. |
| COSMOMN-LIC-006 | Minn. Stat. 155A.271, subd. 4. |
| COSMOMN-LIC-007 | Minn. R. 2105.0145, subp. 1; Minn. R. 2105.0183, subp. 1. |
| COSMOMN-LIC-008 | Minn. R. 2105.0190, subp. 2. |
| COSMOMN-PRA-001 | Minn. R. 2105.0390. |
| COSMOMN-PRA-002 | Minn. R. 2105.0360, subp. 6. |
| COSMOMN-PRA-003 | Minn. R. 2105.0370. |
| COSMOMN-PRA-004 | Minn. R. 2105.0370. |
| COSMOMN-PRA-005 | Minn. R. 2105.0375, subp. 4a. |
| COSMOMN-PRA-006 | Minn. R. 2105.0375, subp. 4a. |
| COSMOMN-PRA-007 | Minn. R. 2105.0377. |
| COSMOMN-PRA-008 | Minn. R. 2105.0377. |
| COSMOMN-PRA-009 | Minn. R. 2105.0377. |
| COSMOMN-PRA-010 | Minn. R. 2105.0360, subp. 1. |
| COSMOMN-PRA-011 | Minn. R. 2105.0390. |
| COSMOMN-PRA-012 | Minn. R. 2105.0360, subp. 5. |
| COSMOMN-PRA-013 | Minn. R. 2105.0190, subp. 1a. |
| COSMOMN-PRA-014 | Minn. R. 2105.0360, subp. 1. |
| COSMOMN-ENF-001 | Minn. R. 2105.0115, subp. 3. |
| COSMOMN-ENF-002 | Minn. Stat. 155A.36. |
| COSMOMN-ENF-003 | Minn. R. 2105.0190, subp. 4. |
| COSMOMN-ENF-004 | Minn. R. 2105.0110. |
| COSMOMN-PSA-001 | Minn. R. 2105.0375, subp. 9. |
| COSMOMN-PSA-002 | Department of Basic Education (South Africa), Hairdressing Technology Teacher Guide Year 3: Barbering, Step by step cutting gents hair, step 3. |
| COSMOMN-INF-002 | OpenStax, Microbiology (2016), 13.2, Autoclaves. |
| COSMOMN-INF-005 | California Board of Barbering and Cosmetology, 2026 Barbering and Cosmetology Act and Regulations Excerpts (16 CCR Division 9), 16 CCR Article 12, section 977, definition of disinfectant. Minn. R. 2105.0375, subp. 4. |
| COSMOMN-PSA-003 | Minn. R. 2105.0375, subp. 7; Minn. R. 2105.0375, subp. 4. |
| COSMOMN-PSA-004 | Minn. R. 2105.0375, subp. 8. |
| COSMOMN-PSA-005 | Minn. R. 2105.0375, subp. 6. |
| COSMOMN-PSA-006 | Minn. R. 2105.0375, subp. 6. |
| COSMOMN-PSA-007 | Minn. R. 2105.0375, subp. 13. |
| COSMOMN-PSH-001 | Department of Basic Education (South Africa), Hairdressing Technology Teacher Guide Year 3: Barbering, Chapter 3, Unit 3, Hair porosity. |
| COSMOMN-CON-003 | New Jersey Department of Education, Division of Vocational Education, Related Science: Cosmetology, Unit VI, Hair, How to Analyze Hair. New Jersey Department of Education, Vocational-Technical Curriculum Laboratory, Haircutting Guide for Cosmetology Students (1977), ERIC ED138745, Terminology in Hair Shaping, Elasticity. |
| COSMOMN-PSH-002 | South Carolina Department of Education, V-TECS Guide for Cosmetology (1985), ERIC ED264398, Shampoo hair, performance guide, step 10. |
| COSMOMN-PSH-003 | New Jersey Department of Education, Division of Vocational Education, Related Science: Cosmetology, Unit IV, The skin, sebaceous gland diseases; Unit IV glossary, steatoma. |
| COSMOMN-PSH-004 | New Jersey Department of Education, Division of Vocational Education, Related Science: Cosmetology, Unit V, The hair and scalp, dandruff; Unit V, vocabulary. |
| COSMOMN-PSH-005 | Department of Basic Education (South Africa), Hairdressing Technology Teacher Guide Year 3: Barbering, Chapter 3, Unit 3, Analyse the hair, skin and scalp. |
| COSMOMN-PSH-006 | Billero V, Miteva M, Traction alopecia: the root of the problem, Clin Cosmet Investig Dermatol 2018;11:149-159, PMC5896661 version 1, Clinical features and diagnosis. |
| COSMOMN-PST-001 | South Carolina Department of Education, V-TECS Guide for Cosmetology (1985), ERIC ED264398, V-TECS 57, written question 5 and answer 5; V-TECS 57, learning activity 6. |
| COSMOMN-PST-002 | South Carolina Department of Education, V-TECS Guide for Cosmetology (1985), ERIC ED264398, Performance Objective V-TECS 100, Shape Wig or Hairpiece, answer 2. |
| COSMOMN-PST-003 | South Carolina Department of Education, V-TECS Guide for Cosmetology (1985), ERIC ED264398, Performance Objective 58, Set Hair Using Hot Rollers, learning activities; Performance Objective 58, written questions and answers. |
| COSMOMN-PST-004 | Department of Basic Education (South Africa), Hairdressing Technology Teacher Guide Year 3: Afro, Chapter 6, Unit 2, Self-stick extensions. |
| COSMOMN-PST-005 | Gavazzoni Dias MFR, Hair Cosmetics: An Overview, Int J Trichology 2015;7(1):2-15, PMC4387693 version 1, Hair care, heat protection. |
| COSMOMN-PST-006 | South Carolina Department of Education, V-TECS Guide for Cosmetology (1985), ERIC ED264398, V-TECS 57, pin curls, written question 1; V-TECS 57, answers. |
| COSMOMN-PCO-001 | New Jersey Department of Education, Division of Vocational Education, Related Science: Cosmetology, Unit VIII, Aniline Derivative Tints. |
| COSMOMN-PCO-002 | Central Board of Secondary Education, Beauty and Wellness, Class XI student handbook (2018), Unit 7, Semi-Permanent Dyes. |
| COSMOMN-PCO-003 | South Carolina Department of Education, V-TECS Guide for Cosmetology (1985), ERIC ED264398, V-TECS 78, Apply Virgin Bleach, written question 1; V-TECS 78, answers. |
| COSMOMN-PCO-004 | BCcampus, Hair Colour for Hairstylists: Level 2 (2021), Section 7.2, Tint Back; Section 7.2, Filler. |
| COSMOMN-PCO-005 | South Carolina Department of Education, V-TECS Guide for Cosmetology (1985), ERIC ED264398, Performance objective 83, Remove hair color from skin, answers. |
| COSMOMN-PCO-006 | BCcampus, Hair Colour for Hairstylists: Level 2 (2021), Section 4.3, Colour Removal. |
| COSMOMN-PCO-007 | BCcampus, Hair Colour for Hairstylists: Level 2 (2021), Section 4.3, Application. |
| COSMOMN-PCO-008 | Central Board of Secondary Education, Beauty and Wellness, Class XI student handbook (2018), Unit 7, Different Volumes and Developer Strength. |
| COSMOMN-PWA-001 | South Carolina Department of Education, V-TECS Guide for Cosmetology (1985), ERIC ED264398, V-TECS 68, steps 13 to 15. |
| COSMOMN-PWA-002 | Pennsylvania State Board of Barber Examiners, Content Outlines & Skills Lists, #133901, May 2026, Practical skills list, Permanent Wave step 3; Practical skills list, Permanent Wave step 4. |
| COSMOMN-PWA-003 | New Jersey Department of Education, Division of Vocational Education, Related Science: Cosmetology, Unit VIII, The Test for Metallic Salts. |
| COSMOMN-PWA-004 | South Carolina Department of Education, V-TECS Guide for Cosmetology (1985), ERIC ED264398, Permanent waving, written questions. |
| COSMOMN-PRE-001 | South Africa Department of Basic Education, Hairdressing Technology Learner Guide, Year 3 (Afro), Chapter 7, Hydroxide Neutralization. |
| COSMOMN-PRE-002 | South Africa Department of Basic Education, Hairdressing Technology Learner Guide, Year 3 (Afro), Chapter 7, Applying Hydroxide Relaxer, step 2. |
| COSMOMN-PRE-003 | South Africa Department of Basic Education, Hairdressing Technology Learner Guide, Year 3 (Afro), Chapter 7, Applying Hydroxide Relaxer, step 5a. |
| COSMOMN-TEX-019 | South Carolina Department of Education, V-TECS Guide for Cosmetology (1985), ERIC ED264398, V-TECS 69, Perform a Preliminary Strand Test for Relaxer, standard; V-TECS 69, Perform a Preliminary Strand Test for Relaxer, performance guide. |
| COSMOMN-PCU-001 | South Africa Department of Basic Education, Hairdressing Technology Teacher Guide, Year 3 (Afro), Chapter 5, Unit 2, Cutting tools. |
| COSMOMN-PCU-002 | South Africa Department of Basic Education, Hairdressing Technology Teacher Guide, Year 3 (Afro), Chapter 5, Step by step cutting a one length, step 12a. |
| COSMOMN-PCU-003 | Department of Basic Education (South Africa), Hairdressing Technology Teacher Guide Year 3: Afro, Chapter 5, Unit 2, Barber comb; Chapter 5, Unit 2, Tail comb; Chapter 5, Unit 2, Wide-tooth comb. |
| COSMOMN-PCU-004 | New Jersey Department of Education, Vocational-Technical Curriculum Laboratory, Haircutting Guide for Cosmetology Students (1977), ERIC ED138745, Use of Thinning Shears, item 7; Use of Thinning Shears, item 5. |
| COSMOMN-PCU-005 | Department of Basic Education (South Africa), Hairdressing Technology Teacher Guide Year 3: Barbering, Chapter 5, Unit 1, Cutting tools and equipment, Clippers. |
| COSMOMN-PCU-006 | Department of Basic Education (South Africa), Hairdressing Technology Teacher Guide Year 3: Afro, Chapter 5, Unit 3, Scissor over comb, printed page 68. |
| COSMOMN-PCU-007 | Department of Basic Education (South Africa), Hairdressing Technology Teacher Guide Year 3: Barbering, Chapter 7, Unit 1, Cutting tools. |
| COSMOMN-PCU-008 | Pace F, Barbering: A Teacher's Guide, New Jersey Department of Education and Rutgers (April 1975), ERIC ED112217, Student Information Sheet, Haircutting, item 9. |
| COSMOMN-PSK-001 | Kwaśny M and others, Application of Wood's Lamp in Dermatological and Dental Photodiagnostics, Sensors (Basel) 2025;25(11):3253, PMC12158097 version 1, Section 2.2, Wood's Lamp in the Diagnosis of Skin Infections. |
| COSMOMN-PSK-002 | American Academy of Dermatology, Acne symptoms, Why are blackheads black?. |
| COSMOMN-PSK-003 | PSS Central Institute of Vocational Education (NCERT), Beauty and Wellness: Beauty Therapist, Class XII student handbook, CBSE, Unit 1, Types of Blush. |
| COSMOMN-SKN-018 | PSS Central Institute of Vocational Education (NCERT), Beauty and Wellness: Beauty Therapist, Class XI student handbook, CBSE, Unit 2, types of masks, Clay mask; Unit 2, types of masks, Peel-off masks. |
| COSMOMN-PSK-004 | Cohen M and others, Home-based devices in dermatology: a systematic review of safety and efficacy, Arch Dermatol Res 2022;314(3):239-246, PMC8918178 version 1, Light emitting diode for acne vulgaris. |
| COSMOMN-SKN-004 | NIH National Library of Medicine, MedlinePlus Drug Information, Isotretinoin, Isotretinoin, special precautions. |
| COSMOMN-PRM-001 | PSS Central Institute of Vocational Education (NCERT), Beauty and Wellness: Beauty Therapist, Class XI student handbook, CBSE, Unit 4, waxing procedure, step 9. |
| COSMOMN-PRM-002 | PSS Central Institute of Vocational Education (NCERT), Beauty and Wellness: Beauty Therapist, Class XI student handbook, CBSE, Unit 5, Waxing, step 7. |
| COSMOMN-PNA-001 | PSS Central Institute of Vocational Education (NCERT), Beauty and Wellness: Beauty Therapist, Class XI student handbook, CBSE, Step-by-step manicure, step 11, p. 105. |
| COSMOMN-PNA-002 | South Carolina Department of Education, V-TECS Guide for Cosmetology (1985), ERIC ED264398, V-TECS 92, performance guide steps 9 to 14. |
| COSMOMN-PNA-003 | PSS Central Institute of Vocational Education (NCERT), Beauty and Wellness: Beauty Therapist, Class XI student handbook, CBSE, Manicure and pedicure sessions. |
| COSMOMN-PNA-004 | Minn. R. 2105.0375, subp. 13. |
| COSMOMN-PEN-001 | Reinecke JK, Hinshaw MA, Nail health in women, Int J Womens Dermatol 2020;6(2):73-79, PMC7105659 version 1, Onycholysis. |
| COSMOMN-PEN-002 | OpenStax, Organic Chemistry (2023), Section 31.1, anionic polymerization and super glue. |

## Questions added from other state banks

`data/universal/cosmetology-mn.json` lists 10 general questions of 8 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 190 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `COSMOMN-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.

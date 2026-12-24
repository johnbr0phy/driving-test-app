# Maryland cosmetologist theory exam (accessed 2026-12-22)

State version `cosmetology-md` of `cosmetology`. The Maryland State Board of Cosmetologists uses PSI. The national Tigertest bank follows the NIC outline. This form follows the scored topic counts of the PSI National Cosmetology Theory test that Maryland uses, the same outline as `cosmetology-ca`, and omits the 10 unscored items. Three shorter tests divide the same questions among them. All questions are original Tigertest material. No actual, sample or third-party prep questions were used.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Maryland State Board of Cosmetologists, Maryland Department of Labor | https://labor.maryland.gov/License/cos/cosexam.shtml |
| Exam vendor | PSI Services | https://labor.maryland.gov/License/cos/cosexam.shtml |
| Exam name | PSI National Cosmetology Theory test, sold as "MD Cosmetologist - English" | https://test-takers.psiexams.com/api/content/bulletin/4176 |
| Bulletin | Maryland Cosmetology Test Taker Guide, COSMETOLOGY v1.1 EFF 7/8/26 | https://test-takers.psiexams.com/api/content/bulletin/4176 |
| Questions | 110 total, 100 scored and 10 unscored experimental | https://test-takers.psiexams.com/api/content/bulletin/4176 |
| Time | 120 minutes | https://test-takers.psiexams.com/api/content/bulletin/4176 |
| Passing score | At least 75% on the theory test | https://test-takers.psiexams.com/api/content/bulletin/4176 |
| Practical exam | Separate PSI practical test, also passed at 75% or more. Both parts are required. | https://test-takers.psiexams.com/api/content/bulletin/4176 |
| State law | No Maryland law section on the theory outline | https://test-takers.psiexams.com/api/content/bulletin/4176 |
| Safety and infection control | 30 of the 100 scored questions | https://test-takers.psiexams.com/api/content/bulletin/4176 |

The Board page links the older v1.0 guide (EFF 2/26/26, https://proctor2.psionline.com/media/programs/Instructions/MD-CIB-COS-NEW.pdf). It has the same outline and counts. The v1.1 guide is the one the PSI Maryland account serves today. No replacement outline is announced in either document.

## Scored blueprint

PSI Maryland Cosmetology Test Taker Guide v1.1, pages 23 to 28, read 2026-12-22. Page 28 gives the 75% passing score. The guide prints percentages of the 100 scored questions, so each percentage is the item count.

| Domain | Weight | Scored items |
|---|---:|---:|
| Safety and infection control | 30% | 30 |
| Client consultation and hair, skin and nail analysis | 19% | 19 |
| Hairstyling | 2% | 2 |
| Haircutting | 3% | 3 |
| Haircoloring | 10% | 10 |
| Chemical texture services | 12% | 12 |
| Skin care | 4% | 4 |
| Eyelash and eyebrow | 4% | 4 |
| Hair removal | 8% | 8 |
| Nail care | 8% | 8 |
| Total | 100% | 100 |

## Question sources

The editable file `tools/cosmetology/states/md.json` maps 49 existing questions by `nationalId` to `tools/cosmetology/national.json` and holds 51 questions written for this form. A national question was reused only when its primary-source citation was on file and its answer holds under Maryland's salon rules. Eleven reused rows keep the national question and options; four of them (COSMOMD-ANA-013, COSMOMD-NAL-004, COSMOMD-COL-012 and COSMOMD-TEX-016) carry an explanation reworded to the cited source after the subject reader review of 2026-12-22. The round 1 review of 2026-12-22 reworded the other 38 from the open sources in the source list, and three of those (COSMOMD-INF-025, COSMOMD-INF-028 and COSMOMD-CUT-006) now test a Maryland rule. Each reused row keeps its `sourceQuestionId` and takes the PSI topic.

The 51 new questions come from the Board's own sanitation and prohibition rules (COMAR 09.22.02.03 to .07) and from public federal and medical sources: federal statutes, regulations and Federal Register notices on cosmetics, American Academy of Dermatology (AAD) patient guidance and an open-access trichology review. A question on a Maryland rule names Maryland in the stem. A question on a figure from the FDA, the AAD or the review names that source in the stem. The PSI guide supplies the outline and format only. Its listed commercial textbooks were not used.

The [source list](../../tools/cosmetology/states/cosmetology-md/sources.md) links every document. Left out: fees, training hours, licence classes, renewal and the practical test. The Business Occupations and Professions Article, Title 5 (https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gbo&section=5-101&enactments=false) was read for scope and is not tested, because the theory outline has no state law section.

Reused national questions dropped for Maryland: COSMO-INF-004, COSMO-INF-005, COSMO-INF-008 and COSMO-INF-031. Maryland's rule names an EPA-registered disinfectant effective against HIV and hepatitis viruses or a hospital-grade tuberculocidal one, asks for enough solution to cover the parts of an implement that touch the client, and stores disinfected implements in a closed, dry drawer that holds nothing else. COSMO-CON-003 was left out because open sources give different stretch figures for wet hair.

## References by question

Questions appear in bank order. Each row lists the IDs covered by the cited sections. California rule citations on reused questions support the general standard only. The Maryland check for those questions is COMAR 09.22.02.03 to .06.

| Question IDs | References and topics |
|---|---|
| COSMOMD-INF-001 | OpenStax Microbiology 13.3. PSSCIVE Beauty Therapist Class XI. |
| COSMOMD-INF-002 | California 16 CCR Article 12 (general standard), definition of sterilize. California 16 CCR Article 12 (general standard), definition of autoclave. OpenStax Microbiology 13.1. |
| COSMOMD-INF-003 | California 16 CCR Article 12 (general standard), section 979(a). California 16 CCR Article 12 (general standard), definition of non-electrical tools. California 16 CCR Article 12 (general standard), section 978(a)(6). |
| COSMOMD-INF-007 | EPA Selected EPA-Registered Disinfectants. |
| COSMOMD-INF-014 | California Board Health and Safety Course. |
| COSMOMD-INF-015 | 29 CFR 1910.1030. |
| COSMOMD-INF-018 | OpenStax Microbiology 21.4. |
| COSMOMD-INF-021 | OpenStax Microbiology 13.1. |
| COSMOMD-INF-022 | OpenStax Microbiology 21.2. ERIC ED072245, Related Science of Cosmetology. |
| COSMOMD-INF-023 | 29 CFR 1910.1030. |
| COSMOMD-INF-025 | COMAR 09.22.02.07B(2). COMAR 09.22.02.04B(9). |
| COSMOMD-INF-026 | 29 CFR 1910.1200. |
| COSMOMD-INF-027 | 21 U.S.C. 393(b)(2)(D). 21 U.S.C. 321(i). 21 CFR 720.4(c)(8). 21 U.S.C. 364e(c). 15 U.S.C. 2052(a)(5)(H). EPA Selected EPA-Registered Disinfectants. 29 CFR 1910.1200. |
| COSMOMD-INF-028 | COMAR 09.22.02.04B(16). |
| COSMOMD-INF-030 | California 16 CCR Article 12 (general standard), definition of autoclave. California 16 CCR Article 12 (general standard), definition of sterilize. OpenStax Microbiology 13.2. |
| COSMOMD-INF-033 | 29 CFR 1910.1200. |
| COSMOMD-INF-035 | OpenStax Microbiology 16.3. |
| COSMOMD-INF-036 | EPA Selected EPA-Registered Disinfectants. OpenStax Microbiology 13.1. |
| COSMOMD-CUT-006 | COMAR 09.22.02.04B(18). COMAR 09.22.02.04B(27). |
| COSMOMD-CHM-009 | ERIC ED072245, Related Science of Cosmetology. |
| COSMOMD-MDSAFE-001 | COMAR 09.22.02.04B(12). |
| COSMOMD-MDSAFE-002 | COMAR 09.22.02.04B(13). COMAR 09.22.02.04B(13)(b). COMAR 09.22.02.04B(14). |
| COSMOMD-MDSAFE-003 | COMAR 09.22.02.04B(21). |
| COSMOMD-MDSAFE-004 | COMAR 09.22.02.04B(10). |
| COSMOMD-MDSAFE-005 | COMAR 09.22.02.04B(15). COMAR 09.22.02.05B(8). COMAR 09.22.02.06B(10). COMAR 09.22.02.04B(29). |
| COSMOMD-MDSAFE-006 | COMAR 09.22.02.05B(7). COMAR 09.22.02.06B(8). |
| COSMOMD-MDSAFE-007 | COMAR 09.22.02.04B(7). |
| COSMOMD-MDSAFE-008 | COMAR 09.22.02.06B(8)(b). COMAR 09.22.02.06B(8)(a). COMAR 09.22.02.05B(7)(b). |
| COSMOMD-MDSAFE-009 | COMAR 09.22.02.04B(20). |
| COSMOMD-MDSAFE-010 | COMAR 09.22.02.04B(12). COMAR 09.22.02.04B(11). |
| COSMOMD-ANA-001 | OpenStax Anatomy And Physiology 2E 5.1. California 16 CCR Article 12 (general standard), definition of epidermis. |
| COSMOMD-ANA-002, COSMOMD-ANA-003 | OpenStax Anatomy And Physiology 2E 5.1. |
| COSMOMD-ANA-004 | OpenStax Anatomy And Physiology 2E 5.2. |
| COSMOMD-ANA-005 | OpenStax Anatomy And Physiology 2E 5.4. OpenStax Anatomy And Physiology 2E 5.2. |
| COSMOMD-ANA-006, COSMOMD-ANA-007, COSMOMD-ANA-012 | OpenStax Anatomy And Physiology 2E 5.2. |
| COSMOMD-ANA-013 | OpenStax Anatomy And Physiology 2E 5.2. ERIC ED072245, Related Science of Cosmetology. |
| COSMOMD-CON-010, COSMOMD-CON-013 | ERIC ED072245, Related Science of Cosmetology. |
| COSMOMD-INF-019 | California 16 CCR Article 12 (general standard), section 984(c). MedlinePlus, Head lice. California 16 CCR Article 12 (general standard), section 984(b). |
| COSMOMD-SKN-003 | California Board Health and Safety Course. COMAR 09.22.02.03A. |
| COSMOMD-SKN-020 | OpenStax Anatomy And Physiology 2E 5.4. California 16 CCR Article 12 (general standard), Business and Professions Code section 7320. |
| COSMOMD-NAL-002 | ERIC ED072245, Related Science of Cosmetology. |
| COSMOMD-NAL-003 | OpenStax Microbiology 21.4. |
| COSMOMD-NAL-004 | MedlinePlus, Paronychia. ERIC ED072245, Related Science of Cosmetology. PSSCIVE Beauty Therapist Class XI. |
| COSMOMD-NAL-019 | NIDDK Diabetes and Foot Problems. |
| COSMOMD-MDCON-001 | COMAR 09.22.02.06B(11)(a). COMAR 09.22.02.03C. |
| COSMOMD-MDSTYLE-001 | COMAR 09.22.02.04B(24). COMAR 09.22.02.04B(23). |
| COSMOMD-MDSTYLE-002 | COMAR 09.22.02.04B(23). COMAR 09.22.02.04B(24). |
| COSMOMD-MDCUT-001 | COMAR 09.22.02.04B(33). |
| COSMOMD-MDCUT-002 | COMAR 09.22.02.04B(26). |
| COSMOMD-MDCUT-003 | COMAR 09.22.02.04B(27). COMAR 09.22.02.04B(10). |
| COSMOMD-COL-012 | Hair Cosmetics: An Overview (PMC4387693), Hair dyes. ERIC ED072245, Related Science of Cosmetology. |
| COSMOMD-CHM-005 | ERIC ED072245, Related Science of Cosmetology. |
| COSMOMD-MDCOL-001 | Hair Cosmetics: An Overview (PMC4387693), Hair dyes. ERIC ED072245, Related Science of Cosmetology. |
| COSMOMD-MDCOL-002 | 21 CFR 73.2190. 21 CFR 73.2550. |
| COSMOMD-MDCOL-003 | Hair Cosmetics: An Overview (PMC4387693), Hair dyes. |
| COSMOMD-MDCOL-004 | Hair Cosmetics: An Overview (PMC4387693), Hair dyes. Hair Cosmetics: An Overview (PMC4387693), Hair straighteners. |
| COSMOMD-MDCOL-005 | Hair Cosmetics: An Overview (PMC4387693), Hair dyes. |
| COSMOMD-MDCOL-006 | Hair Cosmetics: An Overview (PMC4387693), Hair straightening and hair dyes. |
| COSMOMD-MDCOL-007 | PPD case report (PMC10701577). Hair Cosmetics: An Overview (PMC4387693). PPD in henna study (PMC2872353). FDA bismuth citrate final rule, 75 FR 14491. FDA lead acetate final rule, Federal Register, October 8, 2021. |
| COSMOMD-MDCOL-008 | 21 CFR 73.2110(c). Hair dye review (PMC2700586). FDA lead acetate final rule, Federal Register, October 8, 2021. 21 CFR 73.2550. Hair Cosmetics: An Overview (PMC4387693). |
| COSMOMD-TEX-003 | ERIC ED072245, Related Science of Cosmetology. |
| COSMOMD-TEX-016 | Hair Cosmetics: An Overview (PMC4387693), Hair straightening section. |
| COSMOMD-TEX-019 | Hair Cosmetics: An Overview (PMC4387693), Hair straighteners section. |
| COSMOMD-TEX-020 | Hair Cosmetics: An Overview (PMC4387693), Hair straightening section. Hair Cosmetics: An Overview (PMC4387693), Hair straighteners. |
| COSMOMD-MDTEX-001, COSMOMD-MDTEX-002, COSMOMD-MDTEX-003, COSMOMD-MDTEX-004 | Hair Cosmetics: An Overview (PMC4387693), Hair straighteners. |
| COSMOMD-MDTEX-005 | Hair Cosmetics: An Overview (PMC4387693), Hair straighteners. Hair Cosmetics: An Overview (PMC4387693), Hair straightening and hair dyes. Hair Cosmetics: An Overview (PMC4387693), What is carbocysteine. |
| COSMOMD-MDTEX-006 | Hair Cosmetics: An Overview (PMC4387693), Hair straighteners. |
| COSMOMD-MDTEX-007 | California Board Health and Safety Course. Hair Cosmetics: An Overview (PMC4387693). |
| COSMOMD-MDTEX-008 | Hair Cosmetics: An Overview (PMC4387693), Hair straighteners. |
| COSMOMD-SKN-018 | FDA AHA labeling notice, 67 FR 71577. FDA AHA labeling notice, 70 FR 1721. |
| COSMOMD-MDSKIN-001 | COMAR 09.22.02.03J(1). COMAR 09.22.02.03J. COMAR 09.22.02.03J(3). COMAR 09.22.02.06B(11). |
| COSMOMD-MDSKIN-002 | COMAR 09.22.02.03I. COMAR 09.22.02.05B(6). COMAR 09.22.02.06B(13)-(14). |
| COSMOMD-MDSKIN-003 | COMAR 09.22.02.05B(2). COMAR 09.22.02.05B(4). |
| COSMOMD-MDLASH-001 | COMAR 09.22.02.07B(5). |
| COSMOMD-MDLASH-002 | COMAR 09.22.02.07B(9). COMAR 09.22.02.07B(8). |
| COSMOMD-MDLASH-003 | 21 CFR 73.2550. |
| COSMOMD-MDLASH-004 | 21 CFR 73.2550. |
| COSMOMD-SKN-004 | MedlinePlus, Isotretinoin. California Board Waxing Safety Tips. |
| COSMOMD-SKN-009 | AAD 6 ways to remove unwanted hair, Laser hair removal, fast facts. AAD 6 ways to remove unwanted hair, Laser hair removal. |
| COSMOMD-SKN-012 | AAD Hair removal: How to wax, Avoid retinoid creams before waxing. |
| COSMOMD-MDREMO-001 | AAD Hair removal: How to wax, Ensure optimal hair length. |
| COSMOMD-MDREMO-002 | AAD Hair removal: How to wax, Apply the wax. AAD Hair removal: How to wax, Remove the cloth strip. |
| COSMOMD-MDREMO-003 | AAD 6 ways to remove unwanted hair, Depilatories, how to test. |
| COSMOMD-MDREMO-004 | AAD 6 ways to remove unwanted hair, Threading, fast facts. AAD 6 ways to remove unwanted hair, Depilatories, fast facts. AAD 6 ways to remove unwanted hair, Shaving, fast facts. |
| COSMOMD-MDREMO-005 | AAD 6 ways to remove unwanted hair, Waxing, how to get the best results. AAD Hair removal: How to wax, Reduce discomfort. |
| COSMOMD-NAL-010 | EPA foot spa basin procedures. |
| COSMOMD-MDNAIL-001 | COMAR 09.22.02.06B(11)(c). COMAR 09.22.02.06B(11)(d). |
| COSMOMD-MDNAIL-002 | COMAR 09.22.02.06B(17). |
| COSMOMD-MDNAIL-003 | COMAR 09.22.02.06B(2). |
| COSMOMD-MDNAIL-004 | COMAR 09.22.02.06B(12). COMAR 09.22.02.06B(14). |
| COSMOMD-MDNAIL-005 | COMAR 09.22.02.06B(11)(b). COMAR 09.22.02.06B(11)(a). COMAR 09.22.02.06B(11)(c). |
| COSMOMD-MDNAIL-006 | Nail technician exposure study, South Africa (PMC10193029). The Safety of Nail Products (PMC12256712). New York Department of State nail chemicals page. |
| COSMOMD-MDNAIL-007 | Nail health in women (PMC7105659). Hair Cosmetics: An Overview (PMC4387693). The Safety of Nail Products (PMC12256712). 16 CFR 1700.14(a)(18). |

## Questions added from other state banks

`data/universal/cosmetology-md.json` lists 100 general questions of 40 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 100 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `COSMOMD-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.

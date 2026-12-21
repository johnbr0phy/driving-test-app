# FAA Fundamentals of Instructing (FOI) knowledge test sources

Every question in this bank is original, written by Tigertest from the public FAA standards and
handbook below. Nothing is copied or reworded from the FAA airman knowledge test bank (not public),
the FAA FOI sample question PDF, any prep company, app or commercial question bank.

## Outline (fetched 2026-12-04)
- Flight Instructor for Airplane Category Airman Certification Standards, FAA-S-ACS-25 (November 2023):
  https://www.faa.gov/training_testing/testing/acs/cfi_airplane_acs_25.pdf (fetched 2026-12-04).
  Area of Operation I, Fundamentals of Instructing, Tasks A to F: A Effects of Human Behavior and
  Communication on the Learning Process (K1 to K4), B Learning Process (K1 to K16), C Course
  Development, Lesson Plans, and Classroom Training Techniques (K1 to K10), D Student Evaluation,
  Assessment, and Testing (K1 to K7), E Elements of Effective Teaching in a Professional Environment
  (K1 to K5), F Elements of Effective Teaching that Include Risk Management and Accident Prevention
  (K1 to K6). Every task cites FAA-H-8083-2, FAA-H-8083-9 and FAA-H-8083-25 as references.
  The FAA publishes no question weights for the FOI test. The bank's categories follow Tasks A to F
  (B and C each split in two); per-test counts are the share of leaf knowledge elements in each
  part, scaled to 50 (see spec.json blueprintComment).

## Format (fetched 2026-12-04)
- FAA-S-ACS-25, Appendix 1, knowledge test table: test code FOI, Fundamentals of Instructing,
  50 questions, minimum age 16, 1.5 hours allotted, passing score 70. Footnote: the FOI test applies
  unless the applicant meets the criteria in 14 CFR 61.183(e).
- FAA FOI sample questions, dated 8/10/2021:
  https://www.faa.gov/sites/faa.gov/files/training_testing/testing/test_questions/foi_questions.pdf
  (fetched 2026-12-04). Confirms the full FOI test has 50 questions with three answer choices
  (A to C). Used only for the format and for the similarity check below, never as a source of items.
- ACS Knowledge Test Table, updated October 2024:
  https://www.faa.gov/training_testing/testing/acs/acs_knowledge_test_table.pdf (fetched 2026-12-04).
  Lists corrected times for other tests only; FOI is not listed, so the ACS-25 table stands.

## Handbook (fetched 2026-12-04)
- Aviation Instructor's Handbook, FAA-H-8083-9B (2020), the handbook the FOI tasks rest on:
  https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/aviation_instructors_handbook/aviation_instructors_handbook.pdf
  (fetched 2026-12-04). Tags in the q files read "AIH ch<n> <section>":
  - ch1 Risk Management and SRM: hazard and risk definitions, four principles of risk management,
    identify-assess-mitigate, PAVE, IMSAFE, external pressures and personal SOPs, likelihood and
    severity, FRATs, 3P model, situational awareness and complacency, SRM, 5P check points.
  - ch2 Human Behavior: motivation (positive, negative, tangible, intangible), drops in motivation,
    Maslow's hierarchy, Kahneman's two systems, defense mechanisms, anxiety, impatience, worry,
    airsickness, acute and chronic fatigue, apathy due to inadequate instruction, abnormal reactions
    to stress, seriously abnormal learners, adult learners (Knowles).
  - ch3 The Learning Process: learning theory (behaviorism, cognitive theory, operant conditioning,
    Bandura, Bruner, Bloom, constructivism, HOTS), perception factors, insight, phases of knowledge,
    schemas, laws of learning, teachable moments, domains and levels of learning, characteristics of
    learning, learning styles, stages of skill acquisition, knowledge of results, power law of practice,
    plateaus, types of practice, overlearning, distractions, interruptions, fixation, inattention,
    slips and mistakes, reducing error, hindsight, memory (STM, LTM), frequency and recency,
    forgetting theories, retention principles, mnemonics, transfer, spaced study, lecture retention.
  - ch4 Effective Communication: source, symbols, receiver; receiver abilities, attitudes,
    experiences; four barriers; negative feedback in private; role playing; listening; open and
    closed questions; paraphrasing and perception checking.
  - ch5 The Teaching Process: four teaching steps, essential teaching skills, course of training,
    syllabus, lesson plan, performance-based and decision-based objectives, content and criterion
    validity, lesson introduction, development patterns, conclusion, lecture types and delivery,
    discussion and guided discussion, PBL, case study, collaborative problem solving, e-learning and
    CAL, cooperative learning, demonstration-performance, drill and practice, application,
    instructional aids, models, mock-ups and cut-aways, test preparation material.
  - ch6 Assessment: traditional and authentic assessment, diagnostic, formative, summative,
    characteristics of effective assessment (halo error), test characteristics, learner-centered
    grading (replay, reconstruct, reflect, redirect), maneuver and risk management grades, choosing
    an assessment method, criterion-referenced tests, critiques, oral assessment, questions to avoid,
    answering learner questions.
  - ch7 Planning Instructional Activity: blocks of learning, syllabus use under part 61, lesson
    plans and their characteristics, records kept 3 years, SBT lesson plans, situated cognition,
    instructor as mentor.
  - ch8 Instructor Responsibilities and Professionalism: five responsibilities, slow and fast
    learners, ACS as a testing document, emphasizing the positive, minimizing frustration, safety by
    example, Aviator's Model Code of Conduct, professionalism (sincerity), demonstrated ability,
    Gold Seal (AC 61-65), FIRC (AC 61-83), part 147 instructors, FSDO contact.
  - ch9 Techniques of Flight Instruction: telling-and-doing, positive exchange of flight controls,
    sterile flight deck, use of distractions (stall/spin data), integrated flight instruction, see
    and avoid (midair study), pilot supervision.
  - ch10 Teaching Practical Risk Management: when to teach risk management, TEAM, FRAT cautions,
    managing risk during instruction, teaching takeoffs and landings.
  - Appendix B: true-false and multiple choice item guidance.

## Copyright and similarity check
Items were written from the handbook text without the FAA sample PDF in view. After writing, every
stem was compared with the stems of the FAA FOI sample PDF (difflib ratio over 0.5 and shared
content words). Result (2026-12-04): one stem asked the same thing as a sample item (the four steps of
the teaching process, ratio 0.86) and was rewritten as an applied item on which step follows
presentation. All other matches over 0.5 (highest 0.71) share only a generic frame such as "How
should an instructor ... a learner?" and ask about different content; no answer set was taken
from the sample PDF.

## Could not be confirmed
- The text of 14 CFR 61.183(e) itself: eCFR redirected to a bot check. The landing only repeats the
  ACS footnote ("unless the applicant meets the criteria in 14 CFR 61.183(e)") and names no criteria.
- Hazardous attitudes and their antidotes appear only in a figure of the handbook (Figure 1-12) that
  did not extract as text, so they are left out.

## Left out
- When a learner is ready for first solo: chapter 8 calls it a joint learner-instructor decision,
  chapter 9 says the instructor is the only person able to decide. Sources disagree, so no item.
- Fees, testing-center procedures, test validity periods and the FOI exemption criteria.
- FAA-H-8083-25 (Pilot's Handbook) and FAA-H-8083-2 technical content outside the FOI tasks.
- Maslow's hierarchy order as a strict rule: the 2020 handbook itself questions it, so items only ask
  which need a level describes.

## Question review, 2026-12-21

Rechecked the following items against the primary sources listed below.

https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/aviation_instructors_handbook/08_aih_chapter_6.pdf

https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/aviation_instructors_handbook/14_aih_appendix_b.pdf

https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/aviation_instructors_handbook/04_aih_chapter_2.pdf

https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/aviation_instructors_handbook/05_aih_chapter_3.pdf

https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/aviation_instructors_handbook/07_aih_chapter_5.pdf

https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/aviation_instructors_handbook/10_aih_chapter_8.pdf

https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/aviation_instructors_handbook/03_aih_chapter_1.pdf

https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/aviation_instructors_handbook/11_aih_chapter_9.pdf

- FAA Aviation Instructor’s Handbook, FAA-H-8083-9B, read 2026-12-21. https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/aviation_instructors_handbook/08_aih_chapter_6.pdf
  FAAFOI-ASM-018, FAAFOI-ASM-022

- FAA Aviation Instructor’s Handbook, FAA-H-8083-9B, read 2026-12-21. https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/aviation_instructors_handbook/14_aih_appendix_b.pdf
  FAAFOI-ASM-023, FAAFOI-ASM-024

- FAA Aviation Instructor’s Handbook, FAA-H-8083-9B, read 2026-12-21. https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/aviation_instructors_handbook/04_aih_chapter_2.pdf
  FAAFOI-BEH-008, FAAFOI-BEH-010, FAAFOI-BEH-018, FAAFOI-BEH-021

- FAA Aviation Instructor’s Handbook, FAA-H-8083-9B, read 2026-12-21. https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/aviation_instructors_handbook/05_aih_chapter_3.pdf
  FAAFOI-LTH-010, FAAFOI-LTH-013, FAAFOI-LTH-020, FAAFOI-LTH-024, FAAFOI-SKL-025, FAAFOI-SKL-026

- FAA Aviation Instructor’s Handbook, FAA-H-8083-9B, read 2026-12-21. https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/aviation_instructors_handbook/07_aih_chapter_5.pdf
  FAAFOI-MTH-001, FAAFOI-MTH-002, FAAFOI-MTH-004, FAAFOI-MTH-007, FAAFOI-MTH-008, FAAFOI-PLN-002, FAAFOI-PLN-008

- FAA Aviation Instructor’s Handbook, FAA-H-8083-9B, read 2026-12-21. https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/aviation_instructors_handbook/10_aih_chapter_8.pdf
  FAAFOI-PRO-006, FAAFOI-PRO-007, FAAFOI-PRO-017, FAAFOI-PRO-020

- FAA Aviation Instructor’s Handbook, FAA-H-8083-9B, read 2026-12-21. https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/aviation_instructors_handbook/03_aih_chapter_1.pdf
  FAAFOI-RSK-009

- FAA Aviation Instructor’s Handbook, FAA-H-8083-9B, read 2026-12-21. https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/aviation_instructors_handbook/11_aih_chapter_9.pdf
  FAAFOI-RSK-015

## Further checks, 2026-12-21

- FAA Aviation Instructor’s Handbook, FAA-H-8083-9B. https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/aviation_instructors_handbook/11_aih_chapter_9.pdf
  FAAFOI-MTH-023

# CRCST

Tigertest's sterile processing exam follows the HSPA Certified Registered Central Service Technician outline. The CBSPD CSPDT has its own exam, `cbspd`.

- Landing page `/crcst-practice-test`, app routes `/crcst/*`, state code `CRCST`.
- The bank in `data/crcst-questions.json` has 200 questions. Each of the four 50-question tests (IDs 401 to 404) includes 7 departmental, 11 decontamination, 10 preparation and packaging, 11 sterilization, 5 storage and inventory, 2 patient equipment and 4 professional development questions.
- Training Sets 1 to 3 and Practice Test 1 are free. Premium unlocks Training Sets 4 and 5 and Practice Tests 2 to 4. The five training sets use IDs 401 to 405. Tigertest's practice pass mark is 70%.
- Questions are built from `tools/next30/crcst/q_<segment>.py` with `python3 -I tools/next30/crcst/build.py`; edit those files, not the JSON. `tools/next30/crcst/sources.md` lists the sources behind each changed fact (giveaway rewrite of December 12, 2026).
- The certification exam allows three hours for 150 questions, including 125 scored and 25 unscored. HSPA reports pass or fail. Applicants can complete 400 hours of hands-on experience before the exam or submit documentation within six months after passing provisionally.

Official sources checked November 27, 2026; the 2026 handbook and the outline were read again on December 12, 2026

- [CRCST certification and eligibility](https://myhspa.org/certification/certification-overview/certified-registered-central-service-technician-crcst/)
- [2026 Certification Handbook, revised January 2026](https://myhspa.org/wp-content/uploads/2026/08/2026-Certification-Handbook.pdf)
- [CRCST Exam Content Outline, November 2023](https://myhspa.org/wp-content/uploads/2024/01/HSPA_CRCST_Content_Outline_2023.Revision.pdf)

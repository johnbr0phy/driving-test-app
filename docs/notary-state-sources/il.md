# Illinois Notary Public exam (notary-il): sources

State version `notary-il` of the Notary family (`/notary/il/*`). The bank mixes 60 questions on Illinois law (`tools/notary/states/il.json`, built by `tools/statefamily/build.py notary`) with general notary questions that agree with Illinois law.

All state questions are original, written for Tigertest from the official sources below. No official, sample, past or commercial prep question was read or used.

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Required course | Course of study on notarization, 3 hours of instruction with at least 180 minutes of instructional time, finished within 30 days; required before a first or renewed notary or electronic notary commission (from January 1, 2024 under the rule) | 14 Ill. Adm. Code 176.205, 176.225; 5 ILCS 312/2-101.5, https://ilga.gov/commission/jcar/admincode/014/014001760C02050R.html |
| Format | Examination at the end of the course of study; applicant must get a passing score | 5 ILCS 312/2-101.5; 14 Ill. Adm. Code 176.205(a), https://ilga.gov/legislation/ilcs/documents/000503120K2-101.5.htm |
| Exam provider | Course taught by providers or instructors certified by the Secretary of State; exam taken at the end of that course | 14 Ill. Adm. Code 176.205(b), (c), https://ilga.gov/commission/jcar/admincode/014/014001760C02050R.html |
| Study source | Course and exam content: the Illinois Notary Public Act, 14 Ill. Adm. Code 176 and other laws on notarial work | 14 Ill. Adm. Code 176.205(d), 176.225, https://ilga.gov/commission/jcar/admincode/014/014001760C02050R.html |

## Sources

1. 14 Ill. Adm. Code 176.205, Course of Study and Examination. https://ilga.gov/commission/jcar/admincode/014/014001760C02050R.html (fetched 2026-12-12). Gave: course and exam required from 2024; two years from exam to apply; renewal exemption for attorneys, judges and their employees; SOS-certified providers.
2. 14 Ill. Adm. Code 176.225, course requirements. https://ilga.gov/commission/jcar/admincode/014/014001760C02250R.html (fetched 2026-12-12). Gave: 3 hours / 180 minutes; 30-day completion limit; course content.
3. 5 ILCS 312/2-101.5, Course of study and examination. https://ilga.gov/legislation/ilcs/documents/000503120K2-101.5.htm (fetched 2026-12-12). Gave: course and exam for first-time and renewing applicants; SOS rulemaking.
4. 5 ILCS 312/2-101, Appointment. https://ilga.gov/legislation/ilcs/documents/000503120K2-101.htm (fetched 2026-12-12). Gave: 4-year term for residents; 1-year term for bordering-state residents; electronic commission term.
5. 5 ILCS 312/2-102, Application. https://ilga.gov/legislation/ilcs/documents/000503120K2-102.htm (fetched 2026-12-12). Gave: 14 application items, 30-day residency, citizenship or permanent residence, electronic commission for audio-video acts.
6. 5 ILCS 312/2-103, Fees. https://ilga.gov/legislation/ilcs/documents/000503120K2-103.htm (fetched 2026-12-12). Gave: $15 fee; added $25 for electronic notary.
7. 5 ILCS 312/2-104, Oath. https://ilga.gov/legislation/ilcs/documents/000503120K2-104.htm (fetched 2026-12-12). Gave: oath content; paper and online oath.
8. 5 ILCS 312/2-105, Bond. https://ilga.gov/legislation/ilcs/documents/000503120K2-105.htm (fetched 2026-12-12). Gave: $5,000 bond for 4 years; $25,000 remote/electronic bond; $30,000 combined.
9. 5 ILCS 312/3-101, Official seal. https://ilga.gov/legislation/ilcs/documents/000503120K3-101.htm (fetched 2026-12-12). Gave: seal shape, border, size, wording; electronic seal; device registration; next-business-day theft report; tamper-evident attachment.
10. 5 ILCS 312/3-103, Notice (foreign-language advertising). https://ilga.gov/legislation/ilcs/documents/000503120K3-103.htm (fetched 2026-12-12). Gave: disclaimer, notario ban, $1,500 fine, permanent revocation on second violation, written acknowledgment.
11. 5 ILCS 312/3-104, Maximum fee. https://ilga.gov/legislation/ilcs/documents/000503120K3-104.htm (fetched 2026-12-12). Gave: $5 per act; $25 electronic; immigration-form caps; Class A misdemeanor / Class 3 felony; itemized receipts.
12. 5 ILCS 312/3-105, Authority. https://ilga.gov/legislation/ilcs/documents/000503120K3-105.htm (fetched 2026-12-12). Gave: acts throughout the State; electronic notary physically in Illinois; remote signers in the U.S. and abroad.
13. 5 ILCS 312/3-107, Journal. https://ilga.gov/legislation/ilcs/documents/000503120K3-107.htm (fetched 2026-12-12). Gave: paper or electronic journal; employer may not keep journal; 10 business days to report loss; candidate petition exemption. Subsections (a) and (b) were not in the copy read.
14. 5 ILCS 312/6-101, Definitions. https://ilga.gov/legislation/ilcs/documents/000503120K6-101.htm (fetched 2026-12-12). Gave: notarial acts; acknowledgment; verification; representative capacity.
15. 5 ILCS 312/6-102, Notarial acts. https://ilga.gov/legislation/ilcs/documents/000503120K6-102.htm (fetched 2026-12-12). Gave: satisfactory evidence (personal knowledge, credible witness known to the notary, ID from state agency, federal agency or consulate with photo and signature, valid); right to decline.
16. 5 ILCS 312/6-103, Certificate. https://ilga.gov/legislation/ilcs/documents/000503120K6-103.htm (fetched 2026-12-12). Gave: certificate elements; sign and seal at time of act; black ink.
17. 5 ILCS 312/6-104, Acts prohibited. https://ilga.gov/legislation/ilcs/documents/000503120K6-104.htm (fetched 2026-12-12). Gave: prohibited acts (a) to (q).
18. 5 ILCS 312/6-105, Short forms. https://ilga.gov/legislation/ilcs/documents/000503120K6-105.htm (fetched 2026-12-12). Gave: four short-form certificates.
19. 5 ILCS 312/7-101, 7-102, 7-104, 7-105, 7-108. https://ilga.gov/legislation/ilcs/documents/000503120K7-101.htm, https://ilga.gov/legislation/ilcs/documents/000503120K7-102.htm, https://ilga.gov/legislation/ilcs/documents/000503120K7-104.htm, https://ilga.gov/legislation/ilcs/documents/000503120K7-105.htm, https://ilga.gov/legislation/ilcs/documents/000503120K7-108.htm (fetched 2026-12-12). Gave: notary and surety liability; employer liability; official misconduct and its classes; revocation, 5-year bar, resignation.
20. 14 Ill. Adm. Code 176.500, 176.520, 176.540. https://ilga.gov/commission/jcar/admincode/014/014001760F05000R.html, https://ilga.gov/commission/jcar/admincode/014/014001760F05200R.html, https://ilga.gov/commission/jcar/admincode/014/014001760F05400R.html (fetched 2026-12-12). Gave: seal use and placement; seal contents in order; fee disclosure before the act.
21. 14 Ill. Adm. Code 176.900, 176.910, 176.920. https://www.ilga.gov/commission/jcar/admincode/014/014001760J09000R.html, https://ilga.gov/commission/jcar/admincode/014/014001760J09100R.html, https://ilga.gov/commission/jcar/admincode/014/014001760J09200R.html (fetched 2026-12-12). Gave: every notary keeps a journal; entry contents; prohibited entries; binding; 7-year retention.
22. Public Act 104-0083 text. https://ilga.gov/ftp/Public%20Acts/104/104-0083.htm (fetched 2026-12-12). Gave: amendments to 3-104 and 6-104; used only to check that tested fee figures are unchanged.

## Not confirmed

- Exam length, number of questions, pass score and who administers the exam itself: not stated in the sources read.
- Minimum age: the statute's application list asks for date of birth but the copy read states no minimum age.
- Journal retention under 5 ILCS 312/3-107(a), (b): those subsections were not in the copy read; the 7-year rule comes from 14 Ill. Adm. Code 176.920(g).
- Effective date of Public Act 104-0083.
- Rules on name and address changes, and on signature by mark: no official text read.

## Left out

- Illinois Notary Public Handbook and Secretary of State notary pages (ilsos.gov): the site refused automated access.
- The $25 cap for acts "under Section 3-102": the text of 3-102 could not be read, so this figure is not tested.
- The no-fee rule for the homeless status certification form (Public Act 104-0083): effective date not confirmed.
- 6-104(q) (records kept 5 years after the commission ends): not tested, to avoid confusion with the 7-year journal rule.

## Official recheck for 2027

- 2027-01-01: https://ilga.gov/documents/legislation/ilcs/documents/000503120K2-101.5.htm fetched 2027-01-01. The Act and 14 Ill. Adm. Code 176.205 and 176.225 still require an exam with a passing score at the end of a certified course, and publish no count, time or pass percentage; our 70 percent is a declared practice target. Fees, bonds and terms used in the bank match the Act. Since January 1, 2027 (P.A. 104-486) a felony conviction no longer bars an applicant once 10 years have passed since all sentences were completed; no Illinois question in our bank states the old rule.

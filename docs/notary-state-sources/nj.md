# New Jersey Notary Public exam (notary-nj): sources

State version `notary-nj` of the Notary family (`/notary/nj/*`). The bank mixes 60 questions on New Jersey law (`tools/notary/states/nj.json`, built by `tools/statefamily/build.py notary`) with general notary questions that agree with New Jersey law.

All state questions are original, written for Tigertest from the official sources below. No official, sample, past or commercial prep question was read or used.

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | Exam prescribed by the State Treasurer; program run by the Division of Revenue and Enterprise Services | https://nj.gov/treasury/revenue/notary-education-testing.shtml ; https://www.nj.gov/treasury/revenue/pdf/2026NotaryPublicEdcuationProgramReport.pdf |
| Format | Online, open book (Manual allowed), 50 questions drawn from the NJ Notary Public Manual, 75 minutes (as described in the 2022 program report; exam updated Sept 24, 2026) | https://www.nj.gov/treasury/revenue/pdf/2022NotaryPublicEdcuationProgramReport.pdf |
| Pass score | 80% (40 correct), per the 2022 program report | https://www.nj.gov/treasury/revenue/pdf/2022NotaryPublicEdcuationProgramReport.pdf |
| Required course | Six-hour State Treasurer-approved course for non-attorney initial applicants; three-hour continuing education for renewals | https://nj.gov/treasury/revenue/notary-education-testing.shtml |
| Study source | New Jersey Notary Public Manual (Sept 14, 2026) and Division training videos | https://nj.gov/treasury/revenue/pdf/notarypublicmanual.pdf ; 2026 program report |

## Sources (all fetched 2026-12-12)

1. NJ Treasury, Notary Education and Testing. https://nj.gov/treasury/revenue/notary-education-testing.shtml - fetched 2026-12-12. Six-hour course and exam for non-attorney initial applicants; three-hour CE for renewals; Oct 22, 2021 cutoff.
2. P.L.2021, c.179 (enacted text). https://pub.njleg.gov/bills/2020/AL21/179_.HTM - fetched 2026-12-12. Five-year term, $25 fee, legislator endorsement, eligibility and nonresidents, oath within three months, definitions of notarial act, § 13 certificate, §§ 14-15 stamp and 10-day loss report, § 16 interest rule, § 17 ID (three-year expired rule, credible witness), § 19 remote (notice, certificate, 10-year recording), § 20 signature by another, § 21 short forms, § 23 out-of-state acts, § 24 tangible copies, § 27 journal, §§ 3, 8, 9 advertising and grounds, §§ 36-37 attorney exemption, § 32 fees set by regulation.
3. NJ Notary Public Manual (DORES, Sept 14, 2026). https://nj.gov/treasury/revenue/pdf/notarypublicmanual.pdf - fetched 2026-12-12. Oath at county clerk, void if late, stamp ownership, journal retention, fees, ID, refusal, electronic and remote rules (three-day paper return), hearing request within 20 calendar days.
4. NJ Notary Public Manual (Oct 22, 2021 edition, njbonds path). https://www.nj.gov/njbonds/treasury/revenue/pdf/NotaryPublicManual.pdf - fetched 2026-12-12. Cross-check of the same rules.
5. N.J.A.C. 17:50-1.18, Fees for notarial services (copy on Cornell LII). https://www.law.cornell.edu/regulations/new-jersey/N-J-A-C-17-50-1-18 - fetched 2026-12-12. $2.50 per act; $15 per grantor transaction; $25 per mortgagor transaction. Matches the State manual.
6. DORES Notary Public Education Program Report 2022. https://www.nj.gov/treasury/revenue/pdf/2022NotaryPublicEdcuationProgramReport.pdf - fetched 2026-12-12. Exam format at launch. Questions not read.
7. DORES Notary Public Education Program Report 2025. https://www.nj.gov/treasury/revenue/pdf/2025NotaryPublicEdcuationProgramReport.pdf - fetched 2026-12-12. Plans to change exam questions and format.
8. DORES Notary Public Education Program Report 2026. https://www.nj.gov/treasury/revenue/pdf/2026NotaryPublicEdcuationProgramReport.pdf - fetched 2026-12-12. Manual updated Sept 14, 2026; exam updated Sept 24, 2026.
9. NJ Treasury press release, June 13, 2022. https://www.nj.gov/njbonds/treasury/news/2022/06132022.shtml - fetched 2026-12-12. Six-hour and three-hour course lengths.
10. DORES Notary Public Law page. https://www.nj.gov/njbonds/treasury/revenue/notary-public-law.shtml - fetched 2026-12-12. Program summary and links.

## Source check on 2026-12-14

NJNOT-ID-024 and NJNOT-REC-020 follow the [New Jersey Notary Public Manual](https://nj.gov/treasury/revenue/pdf/notarypublicmanual.pdf), pp. 15-17. One credible witness may establish identity. The journal must record the identifying witness's name and signature, plus applicable ID details.

## Not confirmed

- Current exam length, time and pass mark after the Sept 2026 update (only the 2022 figures are published).
- Whether NJ notaries may certify copies of vital records or court records: not stated in the sources read.
- Journal inspection and copy rules, and any journal PII limits: N.J.A.C. 17:50-1.11 could not be read (fetch budget ran out).
- Any bond requirement: none mentioned in the statute summary or manual read; no bond item written.
- Address-change deadline for resident notaries.

## Left out

- NJ Notary FAQ PDF (https://www.nj.gov/treasury/revenue/pdf/NotaryFAQ.pdf): out of date (says journal not required; 90-day oath wording; $15 clerk fee); not used for items.
- Test fee and retake rules (exam admin).
- Wills and codicils exclusion from electronic notarization: wording too complex to test without the full text.
- Second-degree crime and dishonesty-offense commissioning bar: kept out to avoid an item on criminal-record details.

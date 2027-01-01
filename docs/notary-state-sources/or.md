# Oregon Notary Public exam (notary-or): sources

State version `notary-or` of the Notary family (`/notary/or/*`). The bank mixes 60 questions on Oregon law (`tools/notary/states/or.json`, built by `tools/statefamily/build.py notary`) with general notary questions that agree with Oregon law.

All state questions are original, written for Tigertest from the official sources below. No official, sample, past or commercial prep question was read or used.

## Official exam facts

From the official pages below, read 2026-12-12. These rows feed the state landing through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam provider | Oregon Secretary of State (Corporation Division); exam given by SOS or an approved entity | ORS 194.325; SOS Notary Qualifications page, https://sos.oregon.gov/business/Pages/notary-qualification.aspx |
| Format | Online, open book; yes/no, true/false and multiple choice; retakes unlimited | Oregon Notary Public Guide Ch. 1, https://sos.oregon.gov/business/notary/Documents/notary-guide.pdf |
| Pass score | Miss no more than 4 of 20 (stated on the SOS exam form; may be an older version) | SOS notary-commission-app-exam.pdf, https://sos.oregon.gov/business/Documents/notary-forms/notary-commission-app-exam.pdf |
| Required course | Notary Basics, completed within 6 months before applying; required before every new commission from Jan 1, 2025 | SOS Notary Training page; Guide FAQ 4-5, https://sos.oregon.gov/business/notary/Pages/notary-training.aspx |
| Study source | Oregon Notary Public Guide, ORS chapter 194, OAR chapter 160 division 100 | SOS exam form; Guide, https://sos.oregon.gov/business/Documents/notary-forms/notary-commission-app-exam.pdf |

## Sources

1. Oregon SOS, Notary Public Qualifications. https://sos.oregon.gov/business/Pages/notary-qualification.aspx (fetched 2026-12-12). Eligibility list; training within 6 months; must pass SOS exam; background check.
2. Oregon SOS, Notary Training. https://sos.oregon.gov/business/notary/Pages/notary-training.aspx (fetched 2026-12-12). Notary Basics required with application and exam; course formats; approved providers; SOS training free.
3. Oregon SOS, Oregon Notary Public Guide (PDF). https://sos.oregon.gov/business/notary/Documents/notary-guide.pdf (fetched 2026-12-12). Term, oath deadline, bond optional, fees, ID rules, credible witnesses, journal, stamp, certificates, corrections, misconduct, RON location, advertising.
4. Oregon SOS, Notary commission application and exam form (PDF). https://sos.oregon.gov/business/Documents/notary-forms/notary-commission-app-exam.pdf (fetched 2026-12-12). Exam instructions only (count, open book, pass rule); exam questions were not read or used.
5. Oregon Revised Statutes chapter 194. https://www.oregonlegislature.gov/bills_laws/ors/ors194.html (fetched 2026-12-12). ORS 194.215-194.990: acts, ID, refusal, signing for another, remote acts, certificates, stamp, journal, commission, prohibited acts, fees, penalties.
6. Oregon Administrative Rules 160-100 (official OARD). https://secure.sos.state.or.us/oard/displayDivisionRules.action?selectedDivision=497 (fetched 2026-12-12). Stamp imprint, embosser, lost stamp, change notices, journal form, records disposition, fees, sanctions, ID rules, KBA, RON recording retention.

## Not confirmed

- Current online exam question count and pass mark (only the older paper form states 20 questions / 16 to pass).
- Stamp shape and dimensions (not given in the pages read).
- Whether a U.S. passport card is acceptable ID (Guide and OAR 160-100-0700 differ).

## Left out

- Passport card question (conflict above).
- Exam booking, retakes and other exam admin.
- Credible witness oath fee, journal destruction method, suspension handling (covered enough elsewhere; kept to 60 items).

## Official recheck for 2027

- 2027-01-01: https://sos.oregon.gov/business/notary/Documents/notary-commission-app-exam.pdf fetched 2027-01-01. The current application and exam form (8/25) still says to miss no more than four of the twenty questions, open book, with unlimited retakes; the Notary Guide confirms online, open book and the question types, and the course within 6 months still applies. All figures match. The form moved: the two source links on our page that use the old address are now 404.

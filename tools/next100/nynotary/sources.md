# New York Notary Public exam (nynotary): sources

All 200 questions are original, written for Tigertest from the documents below. No official,
sample, past or commercial prep question was read or used, reworded or otherwise. Every key
traces to the Department of State's "Notary Public License Law" booklet (September 2026): a
statute or rule it reprints, or its own notes and definitions. The tag on each question in the
`q_*.py` files names the booklet section.

## Official exam facts

From the official pages below, read 2026-12-02. These rows feed the state landing (`/notary-practice-test/new-york`) through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Exam owner | New York Department of State, Division of Licensing Services | DOS exam information sheet, https://dos.ny.gov/system/files/documents/2026/11/updated-july-dec-2026-notary-written-exam-info-and-schedule_0.pdf |
| Format | Multiple choice, one hour | DOS exam information sheet |
| Content | License law, general terms and the duties of a notary, as in the Notary Public License Law booklet | DOS exam information sheet |
| Results | Pass or fail only, no numerical score, sent by mail | DOS exam information sheet |
| Retakes | A failed candidate may retake on another date | DOS exam information sheet |
| Result validity | Two years | DOS exam information sheet; DOS Notary FAQ, https://dos.ny.gov/notary-public-frequently-asked-questions |
| Registration | Walk-in outside New York City; New York City candidates pre-register | DOS exam information sheets |
| Languages | Spanish, Haitian-Creole, Italian, Korean, Russian and Chinese on request | DOS exam information sheet |
| Exempt | New York attorneys and certain Unified Court System court clerks | DOS Notary FAQ |

## Outline (what the exam covers)

- New York Department of State, Division of Licensing Services, "July - December 2026 Notary
  Public Walk-In Written Examination Information and Schedule" (updated 11/24/26),
  https://dos.ny.gov/system/files/documents/2026/11/updated-july-dec-2026-notary-written-exam-info-and-schedule_0.pdf ,
  fetched 2026-12-02. Gave the only official statement of content: "Exam topics include:
  License law, general terms and information related to the duties and functions of a notary
  public, as outlined in the Notary Public License Law booklet". The Department publishes no
  weights, so the booklet is the outline.
- New York Department of State, "Become a Notary Public", https://dos.ny.gov/become-notary-public ,
  fetched 2026-12-02. Checked as the owner's page for a newer outline or booklet: it links the
  July to December 2026 exam sheet above and the New York City sheet; no separate content outline.
- New York Department of State, "Notary Public" hub, https://dos.ny.gov/notary-public , and
  "Important updates" for licensing, https://dos.ny.gov/important-updates-licensing , fetched
  2026-12-02. No notice of a newer booklet than September 2026.

Category split (Tigertest's, by how much of the booklet each part takes; not an official
weighting): Appointment and Qualifications 9, Powers, Duties and Certificates 10, Oaths,
Affidavits and Acknowledgments 9, Restrictions, Violations and Fees 9, Identification, Records
and Electronic Notarization 7, Legal Terms 6 (per 50).

## Format (facts, landing and FAQ only, never in questions)

- Same exam information sheet: the exam is multiple choice; 1 hour, starting at the end of the
  instructions; results are reported only as passed or failed, with no numerical score, by mail;
  a failed candidate may retake on another date; results are valid for two years; walk-in with
  no pre-registration outside New York City; offered in Spanish, Haitian-Creole, Italian,
  Korean, Russian and Chinese on request.
- New York Department of State, "New York City November - December 2026 Notary Public
  Examination Instructions and Schedule",
  https://dos.ny.gov/system/files/documents/2026/09/november-december-2026-notary-written-exam-info-nyc.pdf ,
  fetched 2026-12-02. New York City candidates must pre-register; same "multiple choice" line.
- New York Department of State, "Notary Public - Frequently Asked Questions",
  https://dos.ny.gov/notary-public-frequently-asked-questions , fetched 2026-12-02. Who is exempt
  from the exam (New York attorneys and certain Unified Court System court clerks), the county
  clerk's role, results valid two years, electronic notary registration.

## Law and standards (the source of every question)

- New York Department of State, Division of Licensing Services, "Notary Public License Law"
  (September 2026), https://dos.ny.gov/system/files/documents/2026/09/notary-public-license-law_09.2026.pdf
  (linked from https://dos.ny.gov/notary-public-license-law-0 ), fetched 2026-12-02 and read in
  full. Tags in the question files name its parts:
  - "Intro": the introduction (commissioning, county clerk records, out-of-state residents).
  - "Professional Conduct": the opening notes on appearance, oaths and the practice of law.
  - "Exec Law 130" to "Exec Law 142-a", including 135-a, 135-b, 135-c, 136, 137, 138, 140.
  - "Election Law", "Public Officers Law 3 / 10 / 15 / 67 / 69", "County Law 534", "Miscellaneous"
    (member of legislature, sheriffs, disqualification by interest).
  - "RPL 290 / 298 / 303 / 304 / 306 / 309-a / 333", "Special Note", "Banking Law 335",
    "CPLR 3113", "DRL 11".
  - "Judiciary Law 484 / 485 / 750", the notes on illegal practice of law, wills, misconduct,
    "Penal Law 70.00 / 70.15 / 170.10 / 175.40 / 195.00", "Notary must officiate", "Perjury".
  - "19 NYCRR 182.1" to "182.11" (advertising, definitions, requirements, electronic notaries,
    evidence of identity, credential analysis, identity proofing, communication technology,
    recordkeeping, renewals, fees).
  - "Definitions": the Definitions and General Terms glossary and the Schedule of Fees.

## What could not be confirmed

- The number of questions and the pass mark. The backlog note says 40 questions and 70% to
  pass, but no Department of State document fetched on 2026-12-02 states either figure, and a
  search limited to dos.ny.gov and ny.gov found none. The exam sheet says only that results are
  "passed or failed" with no numerical score. Copy therefore says the Department does not
  publish them, and the practice tests use 70% as a plain target (`passPct`).
- Category weights: none are published.

## What was left out

- Application, renewal, change, duplicate-card, examination and registration fees, the county
  clerk's fees for certificates and the civil penalty amount in Executive Law 135-b: fees and
  fines change. The fees a notary may charge for notarial acts (Executive Law 136, the protest
  fee in section 135 and the electronic fee in 19 NYCRR 182.11) are kept in a handful of
  questions because they are duties of the office set out in the booklet itself.
- Office-holders, exam sites and schedules, online application steps.
- The veteran reappointment detail beyond the one-year window, Judiciary Law 484's law-student
  exceptions, the certificate wording for acknowledgments taken outside the state, the technical
  credential-analysis and public key infrastructure standards, and the translated disclaimers.
- Anything from other states' notary law: journals, bonds and thumbprints are not New York
  requirements and appear only as wrong options.

## Official recheck for 2027

- 2027-01-01: https://dos.ny.gov/jan-march-2027-notary-written-exam-info-and-schedule fetched 2027-01-01. The January to March 2027 notice states a one-hour multiple-choice exam, pass or fail results by mail valid for two years, a $15 fee and six translated languages; attorneys and court clerks stay exempt. The License Law booklet is still the September 2026 edition our bank uses. All match.

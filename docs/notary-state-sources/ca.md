# California Notary Public exam (notary-ca): sources

State version `notary-ca` of the Notary family (`/notary/ca/*`). This is a copy of `tools/next100/canotary/sources.md`, which sits beside the question files and is the working copy: record any dated source read or question change there first, then copy it here.

All 200 questions are original, written for Tigertest from the documents below. No official,
sample, past or commercial prep question was read or used, reworded or otherwise. Every key
traces to the 2026 Notary Public Handbook (its General Information chapter or a statute it
reprints) or to a Secretary of State page listed here; the tag on each question in the
`q_*.py` files names the handbook section or code section.

## Official exam facts

From the official pages below, original source date 2026-12-02. These rows feed the state landing (`/notary-practice-test/california`) through `tools/build_state_exam_facts.py`.

| Fact | Value | Source |
|---|---|---|
| Notary fees | Fee limits change on January 1, 2027. The 2027 practice questions use the maximum fees on page 54 of the state workbook. | https://notary.cdn.sos.ca.gov/forms/notary-education-sample-workbook-2027.pdf#page=54 (fetched 2026-12-27) |
| Exam provider | CPS HR Consulting, the only organization contracted by the Secretary of State | CPS HR "Notary Exam Information", https://cpshr.us/services/california-notary-exam-2/notary-exam-information/ |
| Format | 45 multiple-choice items (40 scored, 5 not scored), one hour, closed book, proctored | CPS HR "Notary Exam Information" and FAQ |
| Content areas | Misconduct and fees 15, notarial acts and documentation 12, administrative procedures 5, identification and subscribing witnesses 4, immigration and foreign language 4 (scored items) | CPS HR "Notary Exam Information" |
| Pass score | Scaled score of 70 or more out of 100 (a scaled score, not a percent) | CPS HR "Notary Exam Information"; Secretary of State "Take the Exam", https://www.sos.ca.gov/notary/checklist/take-exam |
| Retakes | Once per calendar month | Secretary of State "Take the Exam" |
| Results | About 15 to 20 business days | CPS HR "Notary Exam Information" |
| Required course | Six-hour approved course (three-hour refresher for renewals); proof of completion valid two years | Secretary of State "Complete Approved Education", https://www.sos.ca.gov/notary/checklist/complete-approved-education |
| Study source | All questions are based on the Notary Public Handbook (Government Code 8201(a)(4)) | Secretary of State "Notary Public Handbook 2026", https://www.sos.ca.gov/notary/handbook |

## January 1, 2027 fee schedule

- California Secretary of State, *Functions and Duties of a California Notary Public*, 2027
  [workbook](https://notary.cdn.sos.ca.gov/forms/notary-education-sample-workbook-2027.pdf#page=54),
  fetched 2026-12-27. Page 54, Part C, section 1 sets the maximums for CANOT-FEE-001
  through 007 and 029 through 030. Each question specifies when the new fees apply.
  Pages 51 and 52 retain the separate $15 per person per set of immigration forms.
- California Legislature, [AB 1597, chapter 39, section 2](https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1597),
  fetched 2026-12-27. The amendment to Government Code 8211(a), (b), (c) and (e) sets
  $20 per signature acknowledged, $20 per person for the oath and jurat together,
  $35 per deposition plus $12 each for the witness oath and certificate, and $20
  for certifying a power of attorney copy.
- Secretary of State, [November 2026 Notary Newsletter](https://notary.cdn.sos.ca.gov/forms/notary-newsletter-november-2026.pdf#page=1),
  fetched 2026-12-27. Page 1 confirms the change date and both schedules. Its separate
  oath and jurat rows do not authorize two charges for one jurat.
- California Legislature, [Government Code 8211](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?sectionNum=8211.&lawCode=GOV)
  and [8223](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=8223.),
  fetched 2026-12-27. The earlier fee schedule in the 2026 handbook applies through
  December 31, 2026. Section 8223(b) still permits separate charges for notarial acts
  related to the forms.

## Outline (content areas and weights)

- CPS HR Consulting, "Notary Exam Information",
  https://cpshr.us/services/california-notary-exam-2/notary-exam-information/ , fetched 2026-12-02.
  CPS HR Consulting is the only organization contracted by the Secretary of State to give the
  exam. Gave the content areas and scored item counts: Administrative Procedures 5, Notarial
  Acts/Documentation 12, Identification/Subscribing Witness Notarizations 4,
  Immigration/Foreign Language 4, Misconduct/Fees 15 (40 scored items) plus 5 non-scored items;
  "All of the material in the California Notary Public Handbook (including updates, if any) is
  subject to examination". No revision date is printed on the page.
- CPS HR Consulting, "California Notary Exam" home page, https://notary.cpshr.us/ (redirects to
  https://cpshr.us/services/california-notary-exam-2/ ), fetched 2026-12-02. Checked as the
  owner's news page: it shows the November 2026 to February 2027 schedule and no notice of a
  new outline.

## Format (facts, landing and FAQ only, never in questions)

- Same CPS HR "Notary Exam Information" page: 45 multiple-choice items, one hour, closed book,
  proctored; scaled score 0 to 100 with at least 70 to pass (a scaled score is not a percent);
  one sitting per calendar month; results in about 15 to 20 business days.
- CPS HR Consulting, "Frequently Asked Questions",
  https://cpshr.us/services/california-notary-exam-2/ca-notary-exam-faq/ , fetched 2026-12-02.
  Confirmed 45 items in 60 minutes, the five content areas and the scaled score of 70.
- California Secretary of State, "Take the Exam", https://www.sos.ca.gov/notary/checklist/take-exam ,
  fetched 2026-12-02. What to bring, a score of 70 or more to pass, once per calendar month.
- California Secretary of State, "Complete Approved Education",
  https://www.sos.ca.gov/notary/checklist/complete-approved-education , fetched 2026-12-02.
  Six-hour course, three-hour refresher, Proof of Completion valid two years.
- California Secretary of State, "Notary Public Check List", https://www.sos.ca.gov/notary/checklist ,
  and "Notary FAQs", https://www.sos.ca.gov/notary/faqs , fetched 2026-12-02. The steps to a
  commission and the late oath-and-bond answer.

## Law and standards

- California Secretary of State, "Notary Public Handbook 2026" (dated January 2026, 60 pages),
  https://notary.cdn.sos.ca.gov/forms/notary-handbook-current.pdf , linked from
  https://www.sos.ca.gov/notary/handbook , fetched 2026-12-02 and read in full. The handbook
  calls itself "the official source of laws related to notaries in California" and Government
  Code section 8201(a)(4) says all exam questions are based on it. Tags used in the q files:
  - "HB General Information: <heading>" for the plain-language chapter (pages 7 to 27):
    Appointment and Qualifications, Convictions, Notary Public Education, Requirements and Time
    Limit for Qualifying, Notary Public Bond, Geographic Jurisdiction, Acts Constituting the
    Practice of Law, Notary Public Seal, Identification, Notary Public Journal, Conflict of
    Interest, Acknowledgment, Jurat, Proof of Execution by a Subscribing Witness, Signature by
    Mark, Powers of Attorney, Tangible Copy Certification, Notarization of Incomplete Documents,
    Correcting a Notarial Act, Illegal Advertising, Immigration Documents, Confidential Marriage
    Licenses, Grounds for Denial, Disciplinary Guidelines, Fees, Change of Address, Foreign
    Language, Electronic Notarizations, Common Questions and Answers.
  - "Gov Code 82xx" for the Government Code sections reprinted on pages 28 to 45 (8200 to
    8231, 6100 to 6203, 27201.1, 27287, 66436), "Civ Code" for Civil Code 14, 1181 to 1197 and
    1633.11, "CCP" for Code of Civil Procedure 1935 and 2093, "Elec Code 8080", "Prob Code
    4307", "Penal Code" for 17, 115.5, 118, 126, 470, 473 and 830.3, and "B&P 22449".

## Could not be confirmed

- The outline page gives item counts per content area but no list of which handbook headings
  sit in which area. The split used here: appointment, education, oath and bond, address and
  name changes, resignation and military or public-employee notaries under Administrative
  Procedures; certificates, journal and seal under Notarial Acts/Documentation.
- The outline gives one count (15) for Misconduct/Fees. The practice bank splits it into
  "Misconduct & Penalties" and "Fees & Conflicts of Interest" so no training set is oversized;
  the two together keep the official share.
- Whether the five non-scored items follow the same content split.

## Left out

- The exam itself (item count, time, score, registration, exam and application fees, result
  dates, how long results last): format facts only.
- Remote online notarization duties under the Online Notarization Act (Gov Code 8231 onward):
  not yet operative; the handbook reprints only section 8231 and says California notaries may
  not perform it under current law. Only that present-day rule is tested.
- Live Scan and county recording fees, processing times, office addresses and phone numbers,
  office-holders: they change. The statutory maximum notary fees and civil penalty ceilings
  are a named exam area. The dated fee questions use the 2027 workbook.
- The long reprint of Code of Civil Procedure 2093 on retired judges and shorthand reporters,
  Gov Code 8216 (release of surety) and 8222 (injunctions): outside a notary's own duties.
- Details in the Disciplinary Guidelines booklet (not reprinted in the handbook).

```source-review
[
  {
    "kind": "exam",
    "topic": "California Notary Public examination, misconduct and fees",
    "authority": "https://cpshr.us/services/california-notary-exam-2/notary-exam-information/",
    "crossCheck": "https://www.sos.ca.gov/notary/checklist/take-exam",
    "edition": "CPS HR candidate information and Secretary of State exam checklist, December 2026",
    "checked": "2026-12-27",
    "effective": null,
    "outcome": "confirmed",
    "finding": "CPS HR includes handbook updates and 15 scored items on misconduct and fees. The Secretary of State confirms the handbook and passing score of 70. Neither page specifies a new outline start date."
  },
  {
    "kind": "law",
    "topic": "California notarial fee transition",
    "authority": "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?sectionNum=8211.&lawCode=GOV",
    "crossCheck": "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1597",
    "edition": "Government Code 8211, AB 2217 and scheduled replacement under AB 1597",
    "checked": "2026-12-27",
    "effective": "2017-01-01",
    "until": "2027-01-01",
    "outcome": "confirmed",
    "finding": "The earlier limits still apply in December 2026. Only questions set on or after January 1, 2027 use the enacted replacement rates in AB 1597."
  },
  {
    "kind": "guidance",
    "topic": "Published schedule for California notarial services from January 1, 2027",
    "authority": "https://notary.cdn.sos.ca.gov/forms/notary-education-sample-workbook-2027.pdf#page=54",
    "crossCheck": "https://notary.cdn.sos.ca.gov/forms/notary-newsletter-november-2026.pdf#page=1",
    "edition": "2027 Secretary of State workbook and November 2026 Notary Newsletter",
    "checked": "2026-12-27",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Both publications announce the January 1, 2027 fee schedule. The workbook and amended statute specify a single combined fee for administering the oath and executing the jurat."
  }
]
```

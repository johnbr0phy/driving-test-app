# Alabama Home Builder Business and Law (accessed 2026-12-22)

This is the Alabama row of `contractorlaw`. It follows the Business and Law exam for the Alabama home builder license, given by Prov. It is not the exam of the Alabama Licensing Board for General Contractors, which is a different form. Practice has one item per question of the real exam.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Alabama Home Builders Licensure Board | https://provexam.com/CIBs/alabama-home-builders-licensure-board |
| Vendor | Prov, Inc. | https://provexam.com/CIBs/alabama-home-builders-licensure-board |
| Bulletin | Candidate Information Bulletin AL CIB 2027.01.02, version 1.23, effective October 31, 2026, last revised January 2, 2027 (read 2027-01-02) | https://provexam.com/CIBs/alabama-home-builders-licensure-board |
| Exam name | Alabama HBLB Business and Law | https://provexam.com/CIBs/alabama-home-builders-licensure-board |
| Questions | 40 | https://provexam.com/CIBs/alabama-home-builders-licensure-board |
| Time | 120 minutes | https://provexam.com/CIBs/alabama-home-builders-licensure-board |
| Passing score | 70% (28 correct) | https://provexam.com/CIBs/alabama-home-builders-licensure-board |
| Materials | Open book | https://provexam.com/CIBs/alabama-home-builders-licensure-board |
| Fee | $80.00 | https://provexam.com/CIBs/alabama-home-builders-licensure-board |
| Retest | 30 days after a failed attempt | https://provexam.com/CIBs/alabama-home-builders-licensure-board |
| Result validity | 3 years. Rule 465-X-3-.09 also gives three years to file for a license | https://provexam.com/CIBs/alabama-home-builders-licensure-board and https://hblb.alabama.gov/wp-content/uploads/2026/12/HBLB-LAW-REGS-COMBINED.pdf |

The Board's [licensing page](https://hblb.alabama.gov/how-to-get-licensed/) still links an [older bulletin](https://hblb.alabama.gov/wp-content/uploads/2025/09/AHBLB_CIB-2025.09.11.pdf) of September 11, 2025. Its outline, count, time and pass mark are the same, but it gives no wait before a retest. The newer bulletin is followed here. Versions 1.20 to 1.23 changed only test sites, the separate Skill exam, layout and standard wording. The bulletin still lists the Board's [2025 law and rules file](https://hblb.alabama.gov/wp-content/uploads/2025/10/HBLB-Law-Effective-October-1-2025-Reg-Effective-March-17-2025-Full-2025-Legislative-Changes.pdf) as its reference. Where that file differs from current law, current law controls: no witness for an insured builder's disclosure provision, and a $1,000 limit on collection accounts instead of $500. No figure is published for the share of Alabama law.

## Exam outline

| Content area | Practice items |
|---|---:|
| Business Organization | 2 |
| Contract Management | 5 |
| Estimating & Bidding | 8 |
| Financial Management | 5 |
| Labor Laws | 2 |
| Licensing Laws | 4 |
| Lien Laws | 1 |
| Project Management | 5 |
| Risk Management | 2 |
| Safety (Reporting) | 2 |
| Board Rules | 2 |
| Tax Laws | 2 |
| Total | 40 |

Licensing Laws and Board Rules are Alabama law. Practice also uses Alabama law for the qualifying representative of a corporation, the subcontractor list for a permit, the liability insurance disclosure and the roofers license bond. The Labor Laws items use federal rules. The Lien Laws item is on payment bond claims for federal work, because no official copy of the Alabama lien statute could be opened.

## Sources and state mapping

The [item references](../../tools/contractorlaw/states/contractorlaw-al/sources.md) document the first 40 questions, of which 15 adapt national questions and 25 are new. The [second source list](../../tools/contractorlaw/states/contractorlaw-al/round2/sources.md) documents 30 more questions on Alabama law, read 2027-01-02, and the rewritten CBLAL-LAB-041, now on travel time under the FLSA. The [editable rows](../../tools/contractorlaw/states/al.json) identify the national items. Rebuild with `python3 -I tools/statefamily/build.py contractorlaw`.

Main Alabama source: the Board's [combined law and rules](https://hblb.alabama.gov/wp-content/uploads/2026/12/HBLB-LAW-REGS-COMBINED.pdf), Code of Alabama Title 34, Chapter 14A and Administrative Code 465-X, December 2026.

## Recheck

- An official open copy of the Alabama mechanic's lien statute, for a lien question on state law.
- The technical provisions of the Alabama Residential Building Code that apply from January 1, 2027, if the bulletin adds them to this exam. Practice asks only which code the Board applies in an investigation.
- Any new Prov bulletin, and the Board's next law and rules file.

## Questions added from other banks

`data/universal/contractorlaw-al.json` lists 50 general questions of other contractor state banks and 80 of the
national bank by ID, which with the 30 further Alabama questions bring the practice bank to 200. The full-length
practice exam keeps its 40 questions: the added ones (IDs `CBLAL-X...`) are in the training sets and in the three
short tests, which split all 200. Each keeps the evidence and difficulty record of the bank it comes from. License,
lien, bid, workers' compensation and payment rules of other states are never shared. The independent state-fit
review of the list is recorded in its `review` field.

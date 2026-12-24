# Ohio Manicure Theory practice (accessed 2026-12-22)

This is the Ohio row of `nailtech`. Use the 100 questions to practice the board's five published subject areas at their official shares. Ohio rules are tested inside Infection Control, as the board's packet lists them. The separate Manicuring Practical is not modelled. No numeric pass mark is published, so practice shows raw scores.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator and exam owner | Ohio State Cosmetology and Barber Board, which writes and gives its own exam | https://codes.ohio.gov/ohio-revised-code/chapter-4713 |
| Exam name | Manicure Theory | https://dam.assets.ohio.gov/image/upload/cos.ohio.gov/exams/Manicure%20Theory%20Testing%20Information%20Packet.pdf |
| Questions | 100 multiple choice, no unscored questions mentioned | https://dam.assets.ohio.gov/image/upload/cos.ohio.gov/exams/Manicure%20Theory%20Testing%20Information%20Packet.pdf |
| Time | 90 minutes | https://dam.assets.ohio.gov/image/upload/cos.ohio.gov/exams/Manicure%20Theory%20Testing%20Information%20Packet.pdf |
| Passing score | Not stated in the packet | https://dam.assets.ohio.gov/image/upload/cos.ohio.gov/exams/Manicure%20Theory%20Testing%20Information%20Packet.pdf |
| References named | Ohio Revised Code and Ohio Administrative Rules, with standard nail textbooks | https://dam.assets.ohio.gov/image/upload/cos.ohio.gov/exams/Manicure%20Theory%20Testing%20Information%20Packet.pdf |

## Written exam outline

[Testing Information Packet (TIP), Manicure Theory, 9/2025 Revision](https://dam.assets.ohio.gov/image/upload/cos.ohio.gov/exams/Manicure%20Theory%20Testing%20Information%20Packet.pdf)

| TIP subject | Share | Practice items | Practice category |
|---|---:|---:|---|
| Infection Control (microbiology, levels of infection control, safety procedures, state regulations) | 35% | 35 | `ohNailInfection` |
| Anatomy and Physiology (structure and function of skin and nails, bones, muscles, disorders) | 20% | 20 | `ohNailAnatomy` |
| Product Knowledge and Chemistry | 10% | 10 | `ohNailChemistry` |
| Implements, Tools and Equipment | 5% | 5 | `ohNailTools` |
| Nail Care and Services | 30% | 30 | `ohNailServices` |

The percentages apply to 100 questions, so each share is also the item count.

## Sources and state mapping

The [item references](../../tools/nailtech/states/nailtech-oh/sources.md) document the original material. Of 100 practice questions, 44 use national sources with Ohio overrides and 56 are new, 22 of them written from ORC Chapter 4713 and OAC 4713. The [editable rows](../../tools/nailtech/states/oh.json) identify the source of each inherited item. The nail product facts come from published reviews, the EPA nail salon guide, a Consumer Product Safety Commission rule and state rules. Rebuild with `python3 -I tools/statefamily/build.py nailtech`.

## Ohio rules in the bank

- Disinfection: bleach solution of one part to nine parts for at least ten minutes, active bleach at 5.25 percent, fresh disinfectant daily, stations and chairs disinfected daily (OAC 4713-1-01, 4713-15-03).
- Porous items, blood spills, styptics, laundry, floors and bare feet (OAC 4713-15-03, 4713-15-07, 4713-15-10, 4713-15-11).
- Client conditions that need a physician's written permission (OAC 4713-15-13) and equipment manuals (OAC 4713-15-15).
- Scope of manicuring, non-invasive limit and out-of-scope services (ORC 4713.01, OAC 4713-1-01, 4713-1-07).
- MMA monomer ban, posting of the infection control standards, license and photo identification, license expiry (ORC 4713.14, 4713.081, 4713.56, 4713.57).

## Not modelled

- The Manicuring Practical exam.
- A pass or fail verdict, because the board publishes no numeric pass mark.
- Fees, hours and application steps, which the theory outline does not list.

## Questions added from other state banks

`data/universal/nailtech-oh.json` lists 100 general questions of 38 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 100 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `NAILOH-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.

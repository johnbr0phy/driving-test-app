# Ohio Cosmetology Theory practice (accessed 2026-12-22)

Use the 100 questions to practice the board's seven published subject areas at their official shares. Ohio rules are tested inside those areas, as the board's packet lists them. The practical exam is not modelled. No numeric pass mark is published, so practice shows raw scores.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator and exam owner | Ohio State Cosmetology and Barber Board, which writes and gives its own exam | https://codes.ohio.gov/ohio-revised-code/chapter-4713 |
| Exam name | Cosmetology Theory | https://dam.assets.ohio.gov/image/upload/cos.ohio.gov/exams/Cosmetology%20Theory%20Testing%20Information%20Packet.pdf |
| Questions | 100 multiple choice, no unscored questions mentioned | https://dam.assets.ohio.gov/image/upload/cos.ohio.gov/exams/Cosmetology%20Theory%20Testing%20Information%20Packet.pdf |
| Time | 90 minutes | https://dam.assets.ohio.gov/image/upload/cos.ohio.gov/exams/Cosmetology%20Theory%20Testing%20Information%20Packet.pdf |
| Passing score | Not stated in the packet or in OAC Chapter 4713-7 | https://codes.ohio.gov/ohio-administrative-code/chapter-4713-7 |

## Written exam outline

[Testing Information Packet (TIP), Cosmetology Theory, 9/2025 Revision](https://dam.assets.ohio.gov/image/upload/cos.ohio.gov/exams/Cosmetology%20Theory%20Testing%20Information%20Packet.pdf)

| Subject | Share | Practice items |
|---|---:|---:|
| Infection Control and Safety | 24% | 24 |
| Product Knowledge and Chemistry | 5% | 5 |
| Implements, Tools and Equipment | 8% | 8 |
| Anatomy and Physiology | 27% | 27 |
| Nail Care and Services | 7% | 7 |
| Skin Care and Services | 7% | 7 |
| Hair Care and Services | 22% | 22 |

## Sources and state mapping

The [item references](../../tools/cosmetology/states/cosmetology-oh/sources.md) document the source of each question. Of 100 practice questions, 37 reuse national questions that hold under Ohio rules (10 of them reworded for this form) and 63 are new, 20 of them from the Ohio Revised Code Chapter 4713 and Ohio Administrative Code 4713. The [editable rows](../../tools/cosmetology/states/oh.json) identify the original items. The item on an FDA position (the alpha hydroxy acid sunburn alert in COSMOOH-SKN-001) cites Federal Register notices. Rebuild with `python3 -I tools/statefamily/build.py cosmetology`.

## Questions added from other state banks

`data/universal/cosmetology-oh.json` lists 100 general questions of 40 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 100 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `COSMOOH-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.

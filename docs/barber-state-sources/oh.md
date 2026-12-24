# Ohio Barber Theory practice (accessed 2026-12-22)

This practice covers the written Barber Theory examination. The separate practical examination is not modelled.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Ohio State Cosmetology and Barber Board | https://codes.ohio.gov/ohio-revised-code/chapter-4709 |
| Exam name | Barber Theory | https://dam.assets.ohio.gov/image/upload/cos.ohio.gov/exams/Barber%20Theory%20Testing%20Information%20Packet.pdf |
| Questions | 100 multiple choice questions | https://dam.assets.ohio.gov/image/upload/cos.ohio.gov/exams/Barber%20Theory%20Testing%20Information%20Packet.pdf |
| Time | 90 minutes | https://dam.assets.ohio.gov/image/upload/cos.ohio.gov/exams/Barber%20Theory%20Testing%20Information%20Packet.pdf |
| Passing score | Not stated in the packet; the law leaves it to board rule and no current figure was found | https://codes.ohio.gov/ohio-revised-code/chapter-4709 |
| Vendor | None named; the board conducts the exam or has it conducted | https://codes.ohio.gov/ohio-revised-code/chapter-4709 |

Practice shows raw scores and no pass mark.

## Written exam outline

[Testing Information Packet, Barber Theory, 9/2025 Revision](https://dam.assets.ohio.gov/image/upload/cos.ohio.gov/exams/Barber%20Theory%20Testing%20Information%20Packet.pdf)

| Subject | Weight | Practice items |
|---|---:|---:|
| Infection Control & Safety | 25% | 25 |
| Anatomy & Physiology | 10% | 10 |
| Hair Care Services | 30% | 30 |
| Product Knowledge & Chemistry | 5% | 5 |
| Implements, Tools & Equipment | 15% | 15 |
| Skin Care Services | 5% | 5 |
| Rules and Regulations | 10% | 10 |

The packet cites Ohio Administrative Code Chapter 4709, whose addresses no longer open. The current barber rules are in [Chapter 4713](https://codes.ohio.gov/ohio-administrative-code/4713), and the statute is [Ohio Revised Code Chapter 4709](https://codes.ohio.gov/ohio-revised-code/chapter-4709).

## Sources and state mapping

The [item references](../../tools/barber/states/barber-oh/sources.md) document the source of each question. Of 100 practice questions, 20 use national sources with state-specific overrides and 80 are new. The [editable rows](../../tools/barber/states/oh.json) identify the original items. Rebuild with `python3 -I tools/statefamily/build.py barber`.

## Questions added from other state banks

`data/universal/barber-oh.json` lists 100 general questions of 33 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 100 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `BARBEROH-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.

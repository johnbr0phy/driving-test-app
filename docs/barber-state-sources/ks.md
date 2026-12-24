# Kansas Barber written exam (accessed 2026-12-22)

This is the Kansas row of `barber`. It follows the two written tests for a Kansas barber license: the Barber Styling theory exam and the board's 25-question rules and regulations test. The separate practical exam is outside this bank.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Kansas Board of Barbering | https://kbob.kansas.gov/license-exam/ |
| Exam names | Barber Styling theory exam, and the Kansas rules and regulations test | https://kbob.kansas.gov/wp-content/uploads/2021/03/Barber-Examinations-Information-1.pdf |
| Questions | 110 multiple-choice on theory (100 scored, 10 unscored), and 25 multiple-choice and true or false on Kansas rules | https://provexam.com/test-information/kansas-board-of-barbering/bulletin.pdf and https://kbob.kansas.gov/wp-content/uploads/2021/03/Barber-Examinations-Information-1.pdf |
| Scored questions | 125 modeled here: 100 theory and 25 Kansas rules | https://provexam.com/test-information/kansas-board-of-barbering/bulletin.pdf and https://kbob.kansas.gov/wp-content/uploads/2021/03/Barber-Examinations-Information-1.pdf |
| Time | 90 minutes for theory and 30 minutes for the rules test | https://provexam.com/test-information/kansas-board-of-barbering/bulletin.pdf and https://kbob.kansas.gov/wp-content/uploads/2021/03/Barber-Examinations-Information-1.pdf |
| Passing score | At least 80 percent on each test | https://kbob.kansas.gov/license-exam/ |
| Order | The theory exam is passed first. The rules test is given on the day of the practical exam | https://kbob.kansas.gov/license-exam/ |
| Languages | Theory exam in English or Spanish | https://provexam.com/test-information/kansas-board-of-barbering/bulletin.pdf |

The bulletin was revised on December 17, 2026 and took effect on October 31, 2026. The practical exam needs at least 80 percent too. The board's page gave no date for the next practical exam when it was read.

## Written exam outline

[Kansas Board of Barbering Candidate Information Bulletin, v1.10](https://provexam.com/test-information/kansas-board-of-barbering/bulletin.pdf). The percentages apply to the 100 scored theory items. They match the [NIC Barber Styling Theory bulletin](https://nictesting.org/wp-content/uploads/formidable/3/NIC_Barber-Styling_Theory_CIB_Eff.-6.1.2018-v.3.1.20.f.pdf), which lists the topics inside each domain.

| Subject | Official weight | Practice items |
|---|---|---|
| Kansas rules and regulations | Separate 25-question test | 25 |
| Scientific Concepts | 35% of the theory exam | 35 |
| Implements and Equipment | 10% of the theory exam | 10 |
| Hair Care Services | 40% of the theory exam | 40 |
| Facial Hair and Skin Care Services | 15% of the theory exam | 15 |

The board publishes no topic counts inside its 25 rules questions. They come from the [barbering statutes](https://kbob.kansas.gov/wp-content/uploads/2017/04/20170324_Statute_Request.pdf) (K.S.A. 65-1808 and following, 74-1805a and following), the [board's regulations](https://kbob.kansas.gov/wp-content/uploads/2025/04/Agency-61-Kansas-Board-of-Barbering-Regulations.pdf) (K.A.R. Agency 61) and the [sanitary regulations for barbers](https://kbob.kansas.gov/wp-content/uploads/2016/01/Article-25-Sanitary-Regulations-for-Barbers.pdf) (K.A.R. 28-25).

Points left out because Kansas texts disagree: the school term in K.A.R. 61-3-2 against the statute, the criminal penalties in K.S.A. 65-1822 and 65-1828, and how long a temporary permit lasts for a new graduate.

## Sources and state mapping

The [item references](../../tools/barber/states/barber-ks/sources.md) document the source material. Of 125 practice questions, 7 use national sources with state-specific overrides and 118 are new. The [editable rows](../../tools/barber/states/ks.json) identify the original items. Rebuild with `python3 -I tools/statefamily/build.py barber`.

## Questions added from other state banks

`data/universal/barber-ks.json` lists 75 general questions of 30 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 125 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `BARBERKS-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.

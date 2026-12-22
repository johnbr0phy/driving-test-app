# BC Class 4

The Canadian commercial driver exam uses the shared v1 routes under `/bc-class-4`. The public landing page is `/bc-class-4-practice-test`. Its exam ID is `cabc4`, its state code is `CABC4` and question IDs start with `CABC4-`.

## Practice design

The [source notes](../../tools/next100/cabc4/sources.md) identify the chapters in the ICBC Class 4 study chart. Each of the four 35-question practice tests uses the following editorial split. Show the raw score because the chart gives no percentage threshold.

| Topic | Bank | Per test |
| --- | ---: | ---: |
| Passengers and licences | 32 | 8 |
| Driving and braking | 36 | 9 |
| Vehicle checks and air brakes | 40 | 10 |
| Hours and records | 16 | 4 |
| Signs and road markings | 16 | 4 |
| Total | 140 | 35 |

Tests and training sets use IDs 3223001 through 3223004. Training combines the final two topics in set 4. Both paths use the same original items from `data/bc-class-4-questions.json`.

The Canada driving tests group links the exam to the BC learner and the Alberta and Saskatchewan Class 4 tests. Theme `cabc4` uses hue 143 and the driving mascot.

## Rebuilding

Run `python3 -I tools/fastbuild/build_bank.py tools/next100/cabc4` after editing the source questions. Regenerate and review the affected evidence and difficulty records before submitting a change.

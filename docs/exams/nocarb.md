# Norway Category B driving theory

Statens vegvesen's car and van theory test gives candidates 90 minutes for 45 questions and requires 38 correct. The August 2020 Bokmål topic list gives seven topics without weights. Tigertest has four 50-question practice tests with 43 correct to pass. Sign, marking and signal questions show an original drawing (December 2026). The site does not reproduce the official exam's photographs or clock.

The v1 exam uses the ID and slug `nocarb`, state code `NOCARB`, question prefix `NOB-` and ID base 55000. Its four training sets have IDs 55001 through 55004, with 60, 56, 48 and 36 questions. Each practice test takes 10 speed and position questions, 5 on other road users, 7 on driver and owner duties, 7 on the vehicle, 6 on rules, 6 on signs and markings and 9 on giving way. The source pools contain four times each count.

The landing is `/no/teoriprove-klasse-b`. The country homepage is `/no`, the language is Bokmål (`nb-NO`), and the catalog group is European driving theory tests. The slate-blue theme uses the shared driving tiger. Rebuild with `python3 -I tools/practice/nocarb/build.py data/nocarb-questions.json`. The official references are in `tools/practice/nocarb/sources.md`.

The exam is also in British English as `translations.en` (locale `en-NO`, December 2026), because Statens vegvesen offers the class B test in English. The bank is `data/nocarb-questions_en.json`, with the same IDs, categories and keys. Its copy is in `lib/examTranslations/nocarb.en.json` and its landing is `/en/norway-driving-theory-test`, from `lib/landings/nocarb.en.json`. Rebuild with `python3 -I tools/practice/nocarb/en/build.py`; the terms are in `glossary.md` in that folder. Fix a key in both banks. The Bokmål landing stays x-default.

Pictures (December 2026): sign, marking and signal questions show an original drawing from `public/signs/no/`, drawn by `tools/practice/nopics/road.py` after the official sources in `road.json` there. `wire.py` in that folder writes the question map and alt texts into `lib/signImages.ts`. Their stems point at the picture ("dette skiltet"), so never remove a mapping without rewording the stem.

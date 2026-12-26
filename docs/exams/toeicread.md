# TOEIC Reading

V2 Reading-section practice for the standard TOEIC Listening & Reading test.
Route `/toeic-reading`, landing `/toeic-reading-practice-test`, bank
`data/v2/toeicread/questions.json`, source and build command
`python3 -I tools/toeicread/build.py`. Question prefix `TOEICR-`, test numbers
1 and 2; no V1 numeric IDs or state code. Each form contains 100 original
four-choice questions in a single authored `read` module:
30 Part 5, 16 Part 6 on four texts, 29 Part 7 single-passage items on ten texts,
and 25 multiple-passage items on two pairs and three triples. Test 2 alone is
held out. Six drills use all Test 1 questions: grammar 15, vocabulary 15,
completion 16, short texts 14, longer texts 15, multiple texts 25. These six
teaching groups are editorial subdivisions, not official TOEIC subweights.
Six drills and two tests give eight completable dashboard steps without Basics.
Each test step counts as complete after a finished attempt, regardless of score.
The dashboard banner's shared line makes no pass or readiness claim, so it needs no exam-specific copy.

Scoring uses the identity 0 to 100 table, band 0: practice percent correct,
equal to raw correct out of 100 on a full form. The result card separately
shows actual correct/total. New attempts default to four consecutive sittings
of 25 questions. Each sitting keeps whole passages together, lasts 18 minutes
45 seconds and has its own score. The next clock starts when the learner starts
that sitting. The full mock covers all 100 in one 75-minute sitting. Either
format can be taken untimed. There is no official score conversion, pass standard,
readiness claim or combined Listening and Reading score. Only standard
Reading Parts 5 to 7 are covered, not Listening, Speaking, Writing, adaptive
institutional testing or the official paper answer sheet interface.

Official format: IIBC Test Format and Content and ETS test overview, checked
2026-11-29; provenance and source-watch URLs in `tools/toeicread/sources.md`.
All text, questions and directions are original. TOEIC is a registered
trademark of ETS, which does not sponsor or endorse Tigertest.

International (`GLOBAL`) English language tests catalog group. Premium uses
existing local pricing: first three drills and Test 1 free, last three drills,
Test 2 and full stats through the existing Premium rules. Theme slate teal
`183 10% 24%` (white-text contrast 10.29:1); borrows the existing IELTS Reading
tiger through `lib/tigerAssets.ts`. No images or logos are generated. Landing
uses the standard template and playable bank question. Sitemap and llms.txt
are generated from the registries and catalog. Regenerate bank sizes only
after the completed bank; regenerate landing/launch dates after committing.

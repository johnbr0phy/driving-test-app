# Sources for `nzclass4` (NZ heavy vehicle learner licence theory, Class 4 and 5)

Every question in this bank is original. No NZTA sample, past or commercial question is used or reworded.

## Owner and format
- NZTA Waka Kotahi, "Learner licence" (heavy vehicles),
  https://www.nzta.govt.nz/driver-licences/getting-a-licence/licences-by-vehicle-type/heavy-vehicles/learner-licence,
  fetched 2026-12-12 (stored copy). Gave: one learner licence theory test for heavy classes, computer
  based, 35 multi-choice questions, 33 correct to pass. Class 3L and 4L need a class 2 full licence
  (6 months under 25; 3 months at 25+, or the approved over-25 course). Class 5L needs a class 4 full
  licence on the same terms. No retirement or change notice.
- NZTA, Heavy vehicle Road Code, "Stage 1 learner licence",
  https://nzta.govt.nz/roadcode/heavy-vehicle-road-code/licence-and-study-guide/about-driver-licences/how-to-get-your-heavy-vehicle-driver-licence/stage-1-learner-licence,
  fetched 2026-12-12 (stored copy). Gave: applicants "sit any applicable theory tests"; questions relate
  to the class applied for; 35 questions (multi-choice and true/false), 33 to pass, two failed
  attempts in a day means a 10 working day wait; study text is the official Road Code for heavy
  vehicle drivers. Learner application fee: Class 4 $27.10, Classes 2, 3 and 5 $77.50 (fee used only
  as evidence, never in questions).
- NZTA, "Licence fees", https://nzta.govt.nz/driver-licences/licensing-fees/licence-fees, fetched
  2026-12-12 (stored copy). Gave: rows "Class 2, 3 or 5 learner" $77.50 and "Class 4 learner" $27.10.
  The Class 4 row is the only heavy learner row priced apart, consistent with no new theory test
  for Class 4.
- Wikipedia, "Driver licence in New Zealand", https://en.wikipedia.org/wiki/Driver_licence_in_New_Zealand,
  fetched 2026-12-12 (stored copy dated 2026-11-30). Secondary. Gave: "There is a heavy vehicle test
  for classes 2, 3 and 5" and "the class 4 learner licence test is the same as the class 2 test".

## Could not be fetched
- nzta.govt.nz "Theory tests" page, the 2019 Driver Licensing amendment draft rule and the 2008
  amendment Q and A: bot wall (empty noindex page), 2026-12-12.
- legislation.govt.nz, Land Transport (Driver Licensing) Rule 1999 (2026-08-06 PDF and 2014-12-01
  HTML): client error, 2026-12-12.
- NZ Gazette 2023-au885: read, but it is an electric bus class exemption and says nothing on tests.

## Duplicate check
- lib/exams.ts already has `nzheavy` (NZ Class 2 learner theory, docs/exams/nzheavy.md).
- Finding: Class 4 has no theory paper of its own. The Class 4 learner test is the Class 2 test
  (Wikipedia, matched by NZTA's fee schedule, which prices Class 4 learner apart from 2, 3 and 5).
  So the Class 4 part of this entry is the same paper as `nzheavy`. Build stopped per the brief.
- Class 5 (heavy combination) does have its own heavy vehicle learner theory test (Wikipedia; NZTA
  groups the Class 5 learner fee with Classes 2 and 3). Whether its question set differs from the
  Class 2 and Class 3 sets is not stated on any page read.

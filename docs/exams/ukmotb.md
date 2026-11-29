# MOT tester annual assessment, Group B (2026/27)

V1 exam `ukmotb`, route `/mot-tester-group-b`, landing `/mot-tester-group-b-practice-test`, English (`en-GB`). Scope is the DVSA annual assessment for Group B cars and passenger vehicles in Great Britain, from 1 April 2026 to 31 March 2027. It excludes Group A motorcycles and Northern Ireland's separate arrangements.

`data/ukmotb-questions.json` is the 120-question bank, with authoring files and provenance under `tools/serial20261128/ukmotb/`. State code `UKMOTB`, question prefix `MOTB-`, ID base 57000; test and training IDs 57001-57004. Four non-overlapping 30-question tests follow the published allocation exactly. The 120-row `KNOWN_BANKS` entry records this four-times-real-length design; it does not lower a quality threshold.

| Category | Pool | Per test |
| --- | ---: | ---: |
| `motbLighting` Lighting and Electrical Equipment | 16 | 4 |
| `motbGuide` Tester Duties and Procedures | 20 | 5 |
| `motbBraking` Braking Requirements | 20 | 5 |
| `motbInspection` Tyres, Suspension and Emissions | 48 | 12 |
| `motbPriorTopics` Previous Training Topics | 16 | 4 |

Training sets are Lighting and Previous Topics (32), Tester Duties and Procedures (20), Braking Requirements (20), and Tyres, Suspension and Emissions (48). Each stays below the split threshold. These four training sets and four tests give eight dashboard steps, starting at 0/8 for a new visitor. Training and tests reuse the same 120 questions, with no held-out bank. The shared v1 Premium rule locks training sets 3 and 4 and Practice Tests 3 and 4. The first 52 training questions and two practice tests are free; Premium adds the other 68 training questions, two tests, full statistics and Super Amazing Mode. The existing UK price is a one-time GBP 7.99.

The [GOV.UK assessment format page](https://www.gov.uk/mot-tester-training-assessments/taking-your-assessment), checked 29 November 2026, specifies 30 online multiple-choice questions, usually taking around one hour. Training notes and the MOT inspection manual are permitted. The pass mark from 1 April 2026 to 31 March 2027 is 80%, or 24/30. Practice is untimed; the usual real-assessment duration is not implemented as a fixed countdown.

DVSA's published 2026/27 Group B training allocation is four questions on lamps, reflectors and electrical equipment; five on the MOT testing guide; five on braking; twelve on the MOT inspection manual; and four on previous training topics. The public category names above describe the selected annual topics. The official publication retains a 2025/26 URL slug despite its updated 2026/27 title; source provenance records the current title and coverage-only extraction. Do not extract or use the sample questions that share that publication. Use the current MOT testing guide and MOT inspection manual for substantive rules. This is independent original study practice, not an approved assessment provider or a substitute for annual training and assessment.

A freshness event dated 1 April 2027 requires checking the next year's Group B allocation and assessment format, then updating annual scope, topic coverage and pass information. Recheck the live guide and manual at that review; do not carry the 2026/27 outline into the next year by assumption.

Region key `UK` maps to country `GB`; catalog membership is UK workplace and trade certificates. Search aliases identify MOT tester annual assessment, Group B, DVSA, the testing guide and inspection manual. Related tests are UK car theory, Red Seal automotive service technician and ASE, without treating their requirements as MOT annual assessment rules. Teacher metadata supports MOT tester Group B annual training.

The `ukmotb` theme uses HSL 249/10/46, with generated dark overrides, a matching share-card palette and 5.23:1 white-text contrast. It was checked against main, open and parked refs and local worktree themes. It reuses all eight existing `caauto` mechanic tiger poses and the existing car icon, with no new artwork or logo changes. The landing retains the shared template and registered exam facts, sample-question and related-test components.

Five thin wrappers provide layout, root redirect, dashboard, drill and stats. Practice, test and result pages use the shared dynamic routes. Sitemap and llms entries derive from the registry/catalog. Bank size, training parts, exam sources and landing dates are generated after the complete bank is built. Release verification includes the full repository checks and normal guest-route desktop/mobile light/dark captures; static wiring checks alone do not establish bank or release validation.

# Fast build spec (`tools/next100/<id>/spec.json`)

One JSON file describes a v1 exam. `build_bank.py` turns it plus the `q_<segment>.py` files into
the bank, `check_bank.py` runs every bank check, and `scaffold.ts` wires the exam into the app.
Full worked example: `tools/fastbuild/example.spec.json` (Red Seal Truck and Transport, `carstruck`;
the scaffolder reproduces its hand-wired commit).

| Field | Notes |
|---|---|
| `id` | lowercase, 3 to 16 chars, unused in `lib/exams.ts` |
| `stateCode` | upper case, unused in `QuestionType` (`types/index.ts`) |
| `idBase` | `"auto"` (next free hundred) or a number the coordinator assigned |
| `slug`, `landingPath` | `"/red-seal-truck-transport"`, `"/...-practice-test"` |
| `bankFile` | `data/<name>-questions.json` |
| `sourcesDir` | `tools/next100/<id>` (holds `sources.md`, `spec.json`, `q_*.py`) |
| `name`, `shortName`, `examLabel`, `fullName` | as on other ExamConfigs; `name` ends "Practice Test" |
| `questionIdPrefix` | `"CATTM-"` |
| `icon` | one already in the ExamConfig `icon` union (`truck`, `heart`, `hardhat`, `shield`, `book`, ...) |
| `passPct` | the real exam's, from the owner |
| `blueprintComment` | which outline and revision, raw weights, how they scale to 50 |
| `categories[]` | `{key, label, perTest, segment}`; keys camelCase with an exam prefix; `perTest` sums to 50, pool = 4 x perTest; `segment` 3 upper-case letters, also the q file name (`q_eng.py`) |
| `trainingSets[]` | `{name, categories}`; 4 to 6 sets (4 is the minimum: sets plus the 4 tests must make at least 8 dashboard steps) of 35 to 60 questions in outline order, small set last; every category in exactly one |
| `copy` | `guestPrompt`, `trainingSub`, `testsHeading`, 5 `heroSubs` (0 none done, 1 under 40%, 2 40 to 70%, 3 70% up, 4 all done; line 0 names the first set), `sourceLine`; optional `trainingHeading` |
| `region`, `nonDriving` | region code from `lib/region.ts`; `true` unless a driving test |
| `theme` | `{hue, saturation?, lightness?, comment}`; the scaffolder rejects hue clashes and weak white-text contrast |
| `mascot` | optional exam id whose tiger to borrow (`lib/tigerAssets.ts`) |
| `catalog` | `blurb`, `org`, `group` (an existing `GROUPS` title in `lib/testCatalog.ts`), `aliases`, `searchCases` `[[query, region], ...]` |
| `teacherLed` | optional: "a ... program" for the class FAQ; also adds the teach nudge |
| `facts` | `answer`, `rows[]`, `basedOn`, `source{name,url}` for `lib/examFacts.ts` |
| `landing` | `title` ("Free <Name> Practice Test <year> - ..."), `metaDescription`, `description`, `keywords`, `currency`, `subtitle` (ends "Free to start, no account needed."), `featureList[5]`, `howTrain`, `howTest`, `blueprintHeading`, `blueprintIntro`, `contentAreas[] {name, weight}` (official weights), `studyHeading`, 4 `studyTips {title, body}`, `faqHeading`, 5+ `faqs {q, a}`, `ctaHeading`, `ctaText`; optional `teachClass`, `teachWhat` |
| `buildCommand` | optional; defaults to the fast-build commands |

Plain text everywhere (no `{ } < >`, no em dashes, plain apostrophes). The scaffolder escapes JSX
itself, writes the FAQ once into both the JSON-LD and the page, and validates the whole spec
before touching a file.

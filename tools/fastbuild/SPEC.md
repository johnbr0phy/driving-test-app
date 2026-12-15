# Fast build spec (`tools/next100/<id>/spec.json`)

One JSON file describes a v1 exam. `build_bank.py` turns it plus the `q_<segment>.py` files into
the bank, `check_bank.py` runs every bank check, and `scaffold.ts` wires the exam into the app.
Full worked example: `tools/fastbuild/example.spec.json` (Red Seal Truck and Transport, `carstruck`;
the scaffolder reproduces its hand-wired commit).

| Field | Notes |
|---|---|
| `id` | lowercase, 3 to 16 chars, unused in `lib/exams.ts` |
| `stateCode` | upper case, unused in `QuestionType` (`types/index.ts`) |
| `idBase` | `"auto"` (a block of 100 from a hash of `id`, `lib/idBlocks.ts`) or a number from `npx tsx scripts/next-id.ts <id>` |
| `slug`, `landingPath` | `"/red-seal-truck-transport"`, `"/...-practice-test"` |
| `bankFile` | `data/<name>-questions.json` |
| `sourcesDir` | `tools/next100/<id>` (holds `sources.md`, `spec.json`, `q_*.py`) |
| `name`, `shortName`, `examLabel`, `fullName` | as on other ExamConfigs; `name` ends "Practice Test" |
| `questionIdPrefix` | `"CATTM-"` |
| `icon` | one already in the ExamConfig `icon` union (`truck`, `heart`, `hardhat`, `shield`, `book`, ...) |
| `passPct` | the real exam's, from the owner. Use `null` for raw scores if there is no published numeric threshold. |
| `testCount`, `questionsPerTest` | optional, default 4 and 50. Set both only when the real paper's length is the point (`dejagd`: 2 tests of 100). `perTest` then sums to `questionsPerTest`, each pool is `perTest` x `testCount` (or the category's own `pool`), and sets plus tests must still make 8 dashboard steps |
| `blueprintComment` | which outline and revision, raw weights, how they scale to 50 |
| `categories[]` | `{key, label, perTest, segment}`; keys camelCase with an exam prefix; `perTest` sums to 50, pool = 4 x perTest; `segment` 3 upper-case letters, also the q file name (`q_eng.py`) |
| `trainingSets[]` | `{name, categories}`; 4 to 6 sets (4 is the minimum: sets plus the 4 tests must make at least 8 dashboard steps) of 35 to 60 questions in outline order, small set last; every category in exactly one |
| `copy` | `guestPrompt`, `trainingSub`, `testsHeading`, 5 `heroSubs` (0 none done, 1 under 40%, 2 40 to 70%, 3 70% up, 4 all done; line 0 names the first set), `sourceLine`; optional `trainingHeading` |
| `region`, `nonDriving` | region code from `lib/region.ts`; `true` unless a driving test |
| `theme` | `{hue, saturation?, lightness?, comment}`; the scaffolder rejects hue clashes and weak white-text contrast |
| `mascot` | optional exam id whose tiger to borrow (`lib/tigerAssets.ts`) |
| `catalog` | `blurb`, `org`, `group` (an existing `GROUPS` title in `lib/testCatalog.ts`), `aliases`, `searchCases` `[[query, region], ...]`; optional `related` (exam ids for `RELATED_OVERRIDES`) |
| `shareCard` | optional `{title?, description}` in English for `lib/shareCardCopy.ts` |
| `teacherLed` | optional: "a ... program" for the class FAQ; also adds the teach nudge |
| `facts` | `answer`, `rows[]`, `basedOn`, `source{name,url}` for `lib/examFacts.ts` |
| `landing` | `title` ("Free <Name> Practice Test <year> - ..."), `metaDescription`, `description`, `keywords`, `currency`, `subtitle` (ends "Free to start, no account needed."), `featureList[5]`, `howTrain`, `howTest`, `blueprintHeading`, `blueprintIntro`, `contentAreas[] {name, weight}` (official weights), `studyHeading`, 4 `studyTips {title, body}`, `faqHeading`, 5+ `faqs {q, a}`, `ctaHeading`, `ctaText`; optional `teachClass`, `teachWhat` |
| `buildCommand` | optional; defaults to the fast-build commands |

Plain text everywhere (no `{ } < >`, no em dashes, plain apostrophes). The scaffolder escapes JSX
itself, writes the FAQ once into both the JSON-LD and the page, and validates the whole spec
before touching a file.

## Native-language exams

An exam whose own language is not English (the German Jägerprüfung, `dejagd`) is the same spec
with the fields below. Leave `language` out and none of this applies: an English spec is wired
exactly as before. The engine side is in `docs/claude/v1-engine.md` ("Native-language exams").

| Field | Notes |
|---|---|
| `language` | an existing `Language` value other than `en` (`de`, `fr`, `it`, `pl`, `nl`, `pt`, `es`, `sv`, `da`, `nb`, `fi`, `hu`, `ro`, `el`). The scaffolder rejects a language that is missing from `EXAM_UI`, `TEST_SET_NAMES`, the validator's `LANG_RULES` or `i18n/`: a new language is added by hand first |
| `locale` | BCP 47 tag for hreflang, og:locale and JSON-LD: `"de-DE"` |
| `english` | `{name, shortName, fullName}`: the English names for the catalog, `/tests`, the All tests menu, llms.txt, admin and emails. `fullName` ends "..., in German" |
| `review` | optional: `"model"` (default, a bank written natively by a model), `"machine"` or `"native"` |
| `name`, `shortName`, `examLabel`, `fullName` | in the exam's language, as the exam is called there (`"Jägerprüfung"`); `name` need not end "Practice Test" |
| `landingPath` | `/<country>/<slug in the exam's language>` (`"/de/jaegerpruefung-test"`); `app/<country>/layout.tsx` must exist |
| `categories[]` | `label` in the exam's language, plus `english` (the English label for the five `i18n` dictionaries) |
| `trainingSets[]` | `name` in the exam's language |
| `copy` | every line in the exam's language. `trainingHeading` is required, and so is `weightLabel`, the set weight line with `{n}` and `{total}` (`"{n} von {total} Fragen je Probeprüfung"`) |
| `catalog`, `facts`, `shareCard`, `teacherLed`, `theme.comment`, `blueprintComment` | English, as for every exam (`aliases` holds both the native and the English search words) |
| `landing` | not the English template: the content of `lib/landings/<id>.<lang>.json` in the exam's language, rendered by `TranslatedExamLanding`. `metaTitle` (with the year), `metaDescription`, `keywords`, `breadcrumb {home, allTests, current}`, `h1`, `subtitle` (ends with that language's "free to start, no account needed"), `facts {h2, answer, tigertest, rows[], footnote, source? {name, url}}`, `howItWorks {h2, cards[2] {h3, p}}`, `topics {h2, p, items[]}`, `howToPass {h2, steps[] {h3, p}}`, `faqTitle`, 5+ `faqs {q, a}`, `finalCta {h2, p}` |

For a native exam the scaffolder writes the ExamConfig with `language`, `locale`, `english` and
`review`, the landing JSON, the three-line landing page and its line in `lib/landingContent.ts`.
hreflang, og:locale, the sitemap, llms.txt and the page language all follow from the config.
The Premium rules hold in every language: the landing says free to start, never that everything
is free, and its "what is free" lines must match the 50% lock.
Full worked example: `tools/fastbuild/example.native.spec.json` (`dejagd`).
Verified on 2026-12-03 against `dejagd`: on the commit before its wiring the scaffolder wrote the
same config fields, landing JSON and landing page as the hand-wired commit.

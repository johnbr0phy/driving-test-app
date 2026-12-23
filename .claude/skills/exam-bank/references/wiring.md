# Wiring a new exam into the app

Everything below is keyed off one `ExamConfig`. Use the most recently added v1 exam (VTNE,
`app/vtne/` and `app/vtne-practice-test/`, as of October 2026) as the template and diff the
latest "Add ... exams" commit (`git log --oneline --grep "exams"`) if anything here is stale.
Placeholders: `<id>` exam id (e.g. `forklift`), `<CODE>` stateCode, `<slug>` route folder
(e.g. `forklift` or `osha-10`), `<landing>` landing folder (e.g. `forklift-certification-practice-test`).

Sectioned, timed exams (SAT-style modules, NGN item formats, adaptive) are v2 exams: follow
"To add a v2 exam" in `docs/claude/v2-engine.md` instead, copying the newest v2 exam (`lib/v2/exams/ged.ts`).
With two or more practice tests, hold out only the last one (`heldOut: true` on Test 2, never on
Test 1): drills train on Test 1 plus the drill-only items. Three exams in Nov 2026 held out every
test, so their drills had 12 to 20 questions against tests of 60 to 100
(`tests/v2-held-out.test.cjs` now fails that).

Every exam and state version must offer at least eight steps in its progress counter. On v1 count training parts and tests. On v2 count drills, their available Basics lessons (one step per group), and full tests. Check both registries with `node --test tests/dashboard-minimum-steps.test.cjs`.

## 0. Inherit the site, never fork it
A new exam looks and behaves like every other exam because its pages are the shared
`app/[slug]` routes around shared components. Never copy a shared component into an exam folder to change it; change the
shared one (and check the other exams) or add a field to `ExamConfig`. The shared pieces:
- Dashboard, practice sets, tests, results, drill, stats: `components/exam/*` (`ExamDashboard`,
  `ExamTrainingPage`, `ExamTestPage`, `ExamResultsPage`, `ExamDrillPage`, `ExamStatsPage`) and
  `components/dashboard/ProgressCard.tsx`.
- Header logo, header and footer: `components/BrandLockup.tsx`, `HeaderSwitch`, `Footer.tsx`
  (they pick the exam by path; nothing to add per exam).
- Landing hero, facts, class FAQ, related tests: `ExamLandingHero`, `ExamFacts`,
  `ExamClassFaq`, `ExamRelatedTests`. No breadcrumb above the hero (removed in #488).
- Copy says "Tigertest", never "TigerTest" or "tigertest" (URLs and storage keys excepted).

## 1. `lib/exams.ts`
- Add `"<id>"` to the `ExamId` union.
- Add the icon key to the `icon` union if it is new (then see step 7).
- Add a `const <id>: ExamConfig = { ... }` block before `const htl` with: id, stateCode, idBase,
  slug, landingPath, name, shortName, examLabel, fullName, questionIdPrefix, icon, testCount 4,
  questionsPerTest 50, passPct, a comment naming the outline the blueprint follows, `blueprint`
  (per-test counts summing to 50), `trainingSets` (setNumber, id = idBase + setNumber, name,
  categories, size = sum of pools, weightLabel "13 of 50 test questions"), `categoryLabels`, and `copy`
  (guestPrompt, trainingHeading, trainingSub, testsHeading, five heroSubs, sourceLine,
  analyticsKey = id).
  Training sets are named by topic, never "Training Set 1": group the categories into sets of 35 to
  60 questions (usually four sets, so the dashboard is 8 steps), in the official outline's order with
  a small set last (the last training step is Premium), each named in the outline's own words in
  about 35 characters or fewer ("Safety & Compliance", "Special Collections & Processing"). Every
  category belongs to exactly one set. A single topic over 60 questions splits into parts and needs
  hand-written `partNames`. Do not use `testSets()`.
  Training asks a set's fresh questions in a mixed order (`examTrainingAskOrder()` in
  `lib/examTestGenerator.ts`, from `lib/trainingOrder.ts`), never in ID order, so nothing to wire for
  it. The set and part contents themselves stay in ID order: parts are contiguous ID runs cut by
  `scripts/build-training-parts.ts`, so keep a split set's categories in contiguous ID blocks and
  never sort `getExamTrainingSetQuestions()` any other way. Code that needs the order a student
  meets questions in (a server tool picking the next question, a test that asserts the first one)
  goes through `examTrainingAskOrder()`.
  The five heroSubs are the line under the dashboard hero title, by progress: 0 nothing done, 1 under
  40%, 2 from 40 to 70%, 3 from 70% up, 4 all done. Write them for someone who has never seen the
  outline: name only what is on the dashboard (line 0: "Four training sets, four practice tests. Start
  with Safety & Compliance.", naming the first set), never count topics the dashboard does not show, say "has the most questions"
  not "weighs most", and never say "halfway" in line 2 (the title above already says it). Copy lines
  1 to 3 from a recent exam with the same layout.
  Each visit shows either that line or one of four shared encouraging lines for the stage
  (`lib/heroCopy.ts`, every interface language, picked by `hooks/useHeroVariant.ts`), so the exam's
  own lines carry the facts (where to start, the pass mark, what to book) and need no cheerleading.
- Append `<id>` to the `EXAMS` array before `htl`.

## 2. Bank module `lib/banks/<id>.ts`
- Copy `lib/banks/vtne.ts`: import `@/data/<file>.json` and call `registerExamBanks({ <id>: ... })`.
  Each exam page imports it for that side effect, so a page bundles only its own bank.
- Add `import "./<id>";` to `lib/banks/all.ts` (server code and the MCP tools load every bank there).

## 3. `types/index.ts`
- Add `"<CODE>"` to `QuestionType`.
- Add each category key to the `QuestionCategory` union under a comment naming the exam.

## 4. `i18n/en.ts`, `es.ts`, `ko.ts`, `vi.ts`, `zh.ts`
- Add each category key with its English label to the category label map in all five files
  (the other languages keep English labels for exam categories). The newer dictionaries
  (`de`, `fr`, `it`, `pl`, `nl`, `pt`) carry no category names: `createT` falls back to English,
  and results and stats read the exam's own `categoryLabels` first.

## 5. `app/globals.css`
- Add a `[data-theme="<id>"]` block after the last exam theme with the ten `--brand*` variables.
  Pick an unused hue; keep `--brand` lightness 30 to 48% so white text passes contrast.

## 6. `lib/testCatalog.ts`
- `EXAM_BLURBS[<id>]`: one or two sentences, name the real exam and the big topics.
- `EXAM_ORG[<id>]`: the issuing body or exam family in a few words.
- Add `<id>` to a hub group in `GROUPS` (or create a group when three or more exams fit).
- `SEARCH_ALIASES[<id>]`: the words people type that are not in the name.
- `RELATED_OVERRIDES[<id>]` if its hub group has fewer than three other members.

## 7. Icons (only for a new icon key)
- `components/CDLHeader.tsx` and `components/TestIcon.tsx`: import the lucide icon and add the
  `if (icon === "<key>")` line. Check the icon exists: `node -e "console.log(typeof require('lucide-react').<Name>)"`.

## 8. No `app/<slug>/` folder
Do **not** create `app/<slug>/` at all. Every v1 and v2 exam's app pages are shared routes that
find the exam by its `slug` (`lib/examAppRoute.ts`): `/<slug>` (a 308 to the dashboard, from
`app/[slug]/page.tsx`), `/<slug>/dashboard`, `/<slug>/stats` and `/<slug>/drill`
(`app/[slug]/dashboard|stats|drill`), and the test, results and practice pages
(`app/[slug]/test/[id]`, `app/[slug]/test/[id]/results`, `app/[slug]/practice/[n]`). Their layouts
give each page the exam's metadata (`examAppMetadata`, noindex) and theme (`data-theme` for v1,
`V2Shell` for v2), and the pages load `lib/banks/<id>.ts` on demand when they need it, so the
bank file name must be the exam id.

Why: per-exam test and practice copies were about 650 dynamic routes and broke production deploys
on Vercel's 2,048-route limit (Nov 2026), and about 1,800 per-exam dashboard, stats and drill
wrappers took the production build past 13 GB of memory (Dec 2026: Next writes a client manifest
for every page). A static `app/<slug>/` folder would win over the shared routes and bring that
cost back; `tests/route-budget.test.cjs` fails if one exists. The only exception is a family with
state versions (real estate, insurance, notary), whose `app/<slug>/[state]/` routes need the
family's own folder.

Then run `npx tsx scripts/build-training-parts.ts` (it writes the exam's practice-set split to
`lib/trainingParts.json`).

## 9. `app/<landing>/page.tsx`
Copy `app/vtne-practice-test/page.tsx` (v1) or `app/isc2-cc-practice-test/page.tsx` (v2) and change
only the content: same sections, same classes, same order. Do not write a shorter layout of your own
(a batch of ten did in Nov 2026: left-aligned hero copy, no How It Works cards, plain sections).
`tests/landing-template.test.cjs` fails a landing without the centred hero, `id="how-it-works"`,
facts, sample questions, related tests and the final gradient CTA. Keep the structure: the `<h1>` reads "Free <Name> Practice
Test {YEAR}" (`const YEAR = examYear("<id>")` from `lib/siteYear.ts`, never a typed year) and the metadata title says Free too (`tests/landing-free-to-start.test.cjs`), metadata (title with the
year, description, keywords, canonical, OG image `/og/<id>`), `WebApplication` + `Organization`
+ `FAQPage` JSON-LD, `<ExamLandingHero>` with `shots` at
`/landing/<id>-mobile.png` and `/landing/<id>-desktop.png` (it shows the dark twins and turns the
button into Go to Dashboard once the test is started), `<ExamFacts examId>` right under it, How It
Works, blueprint list with weights (per-test count x 2), `getTigerAsset("<id>", 3) (plain happy tiger, no crown or confetti)`, We Just
Launched, four study tips, five FAQs whose JSX text matches the JSON-LD text exactly,
`<ExamClassFaq examId>` (and `classFaqJsonLd`) for a teacher-led exam, `<ExamRelatedTests examId>`,
`<ExamLandingCTA>`.

**"Free" wording (legal, Nov 2026).** The title and `h1` keep "Free ... Practice Test". On an exam
with Premium steps (every v1 exam, and a v2 exam in `PREMIUM_V2_IDS`) the hero `subtitle` must end
"Free to start, no account needed." and nothing on the page, in `EXAM_FACTS` or in a landing JSON
may say that everything, all questions or every test is free. In another language the subtitle
ends with that language's form ("Empieza gratis, sin cuenta.", "Kostenlos starten, ohne
Anmeldung.", "Gratuit pour commencer, sans compte."). Only a free v2 exam (school, college
entrance and children's tests) may say "Everything is free". `tests/landing-free-to-start.test.cjs`
checks this.

Alongside the landing:
- `lib/examFacts.ts`: an entry for `<id>` (plain answer, facts table, official source, dated).
- `lib/seoDates.ts`: bump `EXAM_LANDINGS_UPDATED_AT` with a comment naming the new exam.
- `tools/<batch>/<id>/sources.md`: official URLs, the pages to watch first. Then run
  `python3 -I tools/build_exam_sources.py`, which generates `lib/examSources.json`. Never edit that
  file by hand: the "Question banks" check fails if it is stale.
- Teacher-led exams (taught in a program or class: healthcare, school, military): add `<id>` to
  `TEACHER_LED` in `components/TeachNudge.tsx` and a line to `TEACHES` in
  `components/exam/ExamClassFaq.tsx`.
Plain apostrophes in metadata and JSON-LD; `&apos;` only inside JSX text. No em-dashes.

## 10. `docs/exams/<id>.md`
Write the exam's notes file (one paragraph, the shape of its neighbours in `docs/exams/`): route,
landing, data file with per-category pools, test and set IDs, state code, pass percentage,
per-test counts, source outline, build command, hub group, theme and mascot. Never add exam
details to CLAUDE.md.

## 11. Screenshots (only for a landing with no try card)
Skip this step for a normal exam (John, 2026-12-04). A landing that imports its bank shows the
playable "Try one now" card, and `ExamLandingHeroClient` hides the screenshots whenever that card
shows. Take them only for a landing with `tryQuestion={false}` or no bank import:
```bash
npm run build && PORT=3123 npm start &
node .claude/skills/exam-bank/scripts/shoot_landing.js http://localhost:3123 public/landing <id>:<slug>:<idBase+1>
```
This writes four files: `<id>-desktop.png`, `<id>-mobile.png` and their `-dark.png` twins, which
`ThemedScreenshot` (used by `ExamLandingHero`) shows when the site is dark. Never ship a light shot
without its dark twin. v2 exams use `<id>:<slug>:v2:<drillKey>`.
(`playwright` must be resolvable by node; install it in a scratch folder if it is not in
node_modules. Chromium is preinstalled in cloud sessions.)

## 12. Mascots (optional, later)
`lib/tigerAssets.ts` lists exams with finished art under `public/tigers/<id>/`. New exams fall
back to the DMV tiger automatically; add the id only once all eight expressions pass visual review.
Follow `docs/TIGER_ASSET_PROMPTS.md`. A crown replaces all other headwear and sits directly
on the tiger's fur. Visually reject any crown layered over a hat, cap, helmet or hood.

## Native-language exam (a bank written in German, Italian, Polish...)
A native exam is a normal v1 exam whose base bank and base copy are in its own language
(LANGUAGES.md in `tools/next100/` is the plan). Everything above applies, plus:
- `ExamConfig`: `language: "de"`, `locale: "de-DE"`, `english: { name, shortName, fullName }`
  (the English names every English surface uses: catalog, `/tests`, All tests menu, llms.txt,
  admin), `review: { de: "model" }` (`"machine"` for a machine translation, `"native"` once a paid
  native reviewer is done). `name`, `shortName`, `examLabel`, `fullName`, `categoryLabels`, `copy`
  and set names are in the base language (topic names, like every exam's sets).
- Its pages run in its language whatever the person chose (`lib/pageLanguage.ts`); an English
  version later is `translations.en` with its own landing, never a second exam id.
- Landing: `landingPath` under the country path (`/de/fuehrerschein-theorie-test`), the
  three-line `TranslatedExamLanding` wrapper with `lang` set to the base language and content in
  `lib/landings/<id>.<lang>.json` (`facts.source` gives the source link in that language); pass
  `samples` (and import `@/lib/banks/<id>` at the top of the page) and `related`. Register the
  landing JSON in `lib/landingContent.ts` so the country homepage can quote its facts answer.
- Region: `TEST_REGIONS[<id>]` in `lib/region.ts`; a new country also needs a `REGIONS` entry with
  `lang` and `locale`, `regionFromCountry`, `REGION_HOME` written in that language, `AUTHORITY`
  in `components/home/HomePage.tsx`, `FLAGS` in `components/CountryPills.tsx`, strings in
  `components/home/homeCopy.ts` for a language with no country page yet, `app/<cc>/page.tsx` and
  `app/<cc>/layout.tsx` with `lang="<lang>"`.
- Per-language tables: `EXAM_UI` (`lib/examUi.ts`), `COPY` (`ExamLandingHero`), `SAMPLE_COPY`
  (`ExamSampleQuestions`), `RELATED_COPY` (`ExamRelatedTests`), `CARD_FOOTERS` (`lib/shareCards.ts`),
  the shuffle guard (`lib/shuffleOptions.ts`) and `LANG_RULES` in `validate_bank.py`. All six EU
  languages are in place; a new language needs a line in each and an `i18n/<lang>.ts`.
- Validate with `validate_bank.py --lang <lang>` (length limits scale per language); a
  translation of an existing bank with `validate_translation.py <base> <translation> --lang <lang>`.
- `EXAM_FACTS[<id>]` stays English (the English landing and llms.txt read it).

## 10b. Question quality hooks
- `sources.md` lists the official sources first: the source watch (`/api/cron/source-watch`)
  reads the first three https URLs of every `tools/**/sources.md` each week. Then run
  `python3 -I tools/build_exam_sources.py` so `lib/examSources.json` includes the exam (CI fails
  when it is stale).
- If the real exam has a known dated change (new outline, law, format, sunset), add an event to
  `lib/examFreshness.json` (`python3 -I tools/check_freshness.py`).
- `python3 -I tools/check_banks.py` must PASS (answer keys, duplicate options, translations
  against the base bank, globally unique v1 ids). CI runs it on every PR.

## 13. Verify before committing
```bash
python3 -I tools/check_banks.py
npx tsc --noEmit -p .
npm run lint          # zero errors
npm run build
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3123/<landing>
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3123/og/<id>
curl -s http://localhost:3123/sitemaps/exams | grep -c "<landing>"
```

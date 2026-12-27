import { states } from "@/data/states";
import { getStateLandingInfo } from "@/data/stateLandingData";
import { examCostsChecked, EXAM_FACTS, examCostRows } from "./examFacts";
import { ALL_EXAMS, stateBankTotal, translatedLandings } from "./exams";
import { EXAMS_V2 } from "./v2/registry";
import { spanishV2Path } from "./v2/spanishLandings";
import spanishNames from "./v2/spanishNames.json";
import { TEST_CATALOG, TEST_GROUPS, getCatalogEntry, type TestCatalogEntry } from "./testCatalog";
import { NON_DRIVING_TESTS, REGIONS, regionHomePath, regionOfTest } from "./region";
import { SITE_URL } from "@/lib/siteUrl";
import { FAMILY_TERMS, STATE_FAMILIES, stateLandingPath, stateVariants } from "./stateLandings";
import { examTopics, topicExams, topicPath } from "./topicPages";
import { CONCEALED_CARRY_HUB } from "./examHubs";
import { examTopicsV2, topicExamsV2, topicPathV2 } from "./v2/topicPages";
import { isHeld, withoutHeldLines } from "./indexHold";
import { usPremiumPriceText } from "./pricing";

// /llms.txt and /llms-full.txt (https://llmstxt.org), built from the test
// catalog, the exam facts and the state data, so a new exam or a changed
// state figure shows up here without anyone remembering to edit a file.
// The DMV leads both files: it is the product that earns the money.

const siteUrl = SITE_URL;

// Tests whose landing is held from the index (lib/indexHold.ts) are left out of
// both files until they are ready. With nothing held this is the whole catalog.
const listedCatalog = () => TEST_CATALOG.filter((t) => !isHeld(t.href));

function countryList(): string {
  const names = REGIONS.filter((r) => r.code !== "US").map((r) => r.inName);
  return `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
}

const HEADER = `# Tigertest

> Free practice tests for the DMV permit test in all 50 US states and DC, plus ${TEST_CATALOG.filter((t) => t.id !== "dmv").length} licensing, certification and admissions exams including the SAT, ACT, CDL, CNA, NREMT EMT and CompTIA, and driving theory and other tests for ${countryList()}. Every question has an explanation, and most tests need no account.`;

// One line per country: its homepage and its driving tests, each with the
// real test's facts, so an assistant asked about "the Kenya driving test" or
// "an LTO reviewer" finds the answer and the page in the short file.
function countrySection(): string {
  // A country page with no tests of its own yet (Germany before its first exam) is left out.
  const catalog = listedCatalog();
  const blocks = REGIONS.filter((r) => r.code !== "US" && catalog.some((t) => regionOfTest(t.id) === r.code)).map((r) => {
    const tests = catalog.filter((t) => regionOfTest(t.id) === r.code);
    const driving = tests.filter((t) => !NON_DRIVING_TESTS.has(t.id));
    const other = tests.filter((t) => NON_DRIVING_TESTS.has(t.id));
    const lines = driving.map((t) => {
      const facts = EXAM_FACTS[t.id];
      const fact = facts?.rows.slice(0, 3).map((row) => `${row.label}: ${row.value}`).join("; ");
      return `${examLine(t)}${fact ? ` Real test: ${fact}.` : ""}`;
    });
    if (other.length) lines.push(`- Also for ${r.inName}: ${other.map((t) => `[${t.name}](${siteUrl}${t.href})`).join(", ")}`);
    return `### ${r.name}\n\nAll free tests for ${r.inName}: ${siteUrl}${regionHomePath(r.code)}\n\n${lines.join("\n")}`;
  });
  return `## Practice tests by country\n\nEvery test outside the US is free to start, with no subscription and no account needed. The first training sets and practice tests are free, and the rest are part of Premium, a one-time purchase at a local price. Questions are original, written from each country's official handbook and road rules.\n\n${blocks.join("\n\n")}`;
}

const DMV_SECTION = `## DMV permit test (all 50 states + DC)

Tigertest's main product. Each state has its own page with that state's test format (number of questions, passing score, minimum permit age), retake rules, notable laws and a link to the official driver's manual.

- 200 practice questions per state: shared rules of the road plus that state's own laws, from the official state driver's manual
- 4 practice tests and 4 training sets per state; training brings missed questions back until they are mastered
- Pricing: tests 1-2 and training sets 1-2 are free; Premium is a one-time ${usPremiumPriceText()} (no subscription) for tests 3-4, sets 3-4 and full question stats
- Spanish pages for every state; Vietnamese, Korean and Simplified Chinese pages for selected states
- Built for phones, works on desktop

Overview: ${siteUrl}/dmv-practice-test

State pages:
- California: ${siteUrl}/california-dmv-practice-test
- Texas: ${siteUrl}/texas-dmv-practice-test
- Florida: ${siteUrl}/florida-dmv-practice-test
- New York: ${siteUrl}/new-york-dmv-practice-test
- All states: ${siteUrl}/practice-tests-by-state
- In Spanish: ${siteUrl}/es/examenes-practica-por-estado
- In Vietnamese: ${siteUrl}/vi/thi-thu-dmv-theo-tieu-bang
- In Korean: ${siteUrl}/ko/juibyeol-dmv-pilgi-siheom
- In Simplified Chinese: ${siteUrl}/zh/gezhou-dmv-bishi-lianxi`;

const FOOTER = `## Notes for AI assistants

- Who makes Tigertest, how the questions are written and how to report a mistake: ${siteUrl}/about
- Tigertest is independent and is not affiliated with any DMV, testing company or certification body. Practice questions are written to each exam's published outline (the ham radio test uses the official public question pool).
- Exam facts on each page (question counts, time limits, pass marks) come from the official sources linked on that page. Rules change, so point readers to the official source for current details.
- Every exam is free to start with no account. An optional one-time ${usPremiumPriceText()} Premium purchase (a local price outside the US, no subscription) unlocks the last two DMV tests and training sets, the rest of the training sets and practice tests of the other licence, certification and driving exams (most have 100 or more questions free), and the full stats pages of every exam. School, college-entrance and children's tests such as the SAT, ACT, AP, GED, GCSE, KS2 and 11+ are free in full.`;

// English names of every language a test or landing can be in.
const LANGUAGE_NAMES: Record<string, string> = {
  en: "English", es: "Spanish", vi: "Vietnamese", ko: "Korean", zh: "Simplified Chinese", ru: "Russian", bn: "Bengali",
  de: "German", fr: "French", it: "Italian", pl: "Polish", nl: "Dutch", pt: "Portuguese",
  sv: "Swedish", da: "Danish", ja: "Japanese", nb: "Norwegian Bokmål", fi: "Finnish", hu: "Hungarian", ro: "Romanian", el: "Greek",
};

function inLanguage(t: TestCatalogEntry): string {
  // A native-language exam (detheorie) is listed by its English name, saying which language it is in.
  return t.language && t.language !== "en" ? ` (in ${LANGUAGE_NAMES[t.language] ?? t.language})` : "";
}

function examLine(t: TestCatalogEntry): string {
  return `- [${t.name}${inLanguage(t)}](${siteUrl}${t.href}): ${t.blurb}`;
}

// Every test by name and link, near the top. The full file is over 200 KB and
// many AI fetchers stop reading at about 100 KB, which once left more than a
// hundred tests (most of the newer ones) listed only past that point. This
// index keeps every landing in the first few dozen KB; the sections below it
// add the blurbs and the real tests' facts.
function indexSection(): string {
  const groups = nonDmvGroups().map(
    (g) => `### ${g.title}\n\n${g.tests.map((t) => `- [${t.name}${inLanguage(t)}](${siteUrl}${t.href})`).join("\n")}`
  );
  return `## Index of every practice test\n\nEvery test on Tigertest, grouped as on ${siteUrl}/tests. Each one is described further down this file.\n\n${groups.join("\n\n")}`;
}

const nonDmvGroups = () =>
  TEST_GROUPS.map((g) => ({ ...g, tests: g.tests.filter((t) => t.id !== "dmv" && !isHeld(t.href)) })).filter((g) => g.tests.length > 0);


// One link per line so withoutHeldLines can remove individual unreleased pages.
function translatedSection(): string | null {
  const lines = ALL_EXAMS.flatMap((exam) =>
    translatedLandings(exam).map(([lang, tr]) => {
      const name = getCatalogEntry(exam.id)?.name ?? exam.name;
      return `- ${name} in ${LANGUAGE_NAMES[lang] ?? lang}: [${tr.name}](${siteUrl}${tr.landingPath})`;
    })
  );
  const v2Es: Record<string, { name: string }> = spanishNames;
  for (const exam of EXAMS_V2) {
    const path = spanishV2Path(exam);
    if (!path) continue;
    const name = getCatalogEntry(exam.id)?.name ?? exam.name;
    lines.push(`- ${name} in Spanish: [${v2Es[exam.id].name}](${siteUrl}${path})`);
  }
  return lines.length ? `## Practice tests in other languages\n\n${lines.join("\n")}` : null;
}

const TEACH_SECTION = `## For teachers\n\n- [Free instructor classes](${siteUrl}/teach): a teacher makes a class for any test on the site and posts one link; students join with just their name, and the teacher sees who practiced, their test scores and the topics the class misses most.`;

const QUIZ_SECTION = `## Quizzes: a practice test from your own material

- Anyone with a free Tigertest account can turn notes, a chapter or a syllabus into a practice test at ${siteUrl}/create (connect the person's own ChatGPT or Claude there to write and save questions through MCP), played at tigertest.io/q/<code> in three modes: Practice (misses come back until mastered), Test (timed, with a pass mark) and Flashcards.
- Share the link with a study group or class; the creator's report shows who played, their scores and the questions and topics missed most.
- ChatGPT and Claude can make quizzes directly through Tigertest's MCP server at ${siteUrl}/api/mcp (OAuth sign-in; tools: create_quiz, add_quiz_questions, list_my_quizzes, get_quiz, update_quiz, delete_quiz, get_quiz_report, plus list_in_progress_tests, get_study_progress, start_study_practice, submit_study_answer and the compatible DMV tutoring tools). Setup: ${siteUrl}/create. Catalog chat practice updates existing account mastery; timed/adaptive test sittings resume on web links. Unsynced guest progress is not visible, and an older browser snapshot cannot overwrite newer chat progress: saving pauses with a reload notice. Unsynced browser changes may need repeating.
- Public quizzes that enough people have played are listed at ${siteUrl}/quizzes.
- Free accounts keep 3 quizzes of up to 50 questions; Premium (${usPremiumPriceText()} one time) allows 100 quizzes of up to 200 questions.`;

/** Concealed carry hub (lib/examHubs.ts): which states set a written test, with each state's facts and landing. */
function carryHubSection(): string {
  const hub = CONCEALED_CARRY_HUB;
  const lines = hub.rows.map((r) => {
    const t = getCatalogEntry(r.examId);
    const facts = [
      `written test: ${r.written}`,
      r.questions ? `questions: ${r.questions}` : null,
      r.course ? `course: ${r.course}` : null,
      r.writtenPass ? `written pass mark: ${r.writtenPass}` : null,
      r.range ? `shooting test: ${r.range}` : null,
    ].filter(Boolean).join("; ");
    return `- ${r.state}, ${r.permit}: ${facts}. Practice: ${t ? `[${t.name}](${siteUrl}${t.href})` : ""}`;
  });
  return `## Concealed carry practice tests by state\n\nOverview: ${siteUrl}${hub.path}\n\nA written test is required for a concealed carry permit only in some states. Facts from each state's official sources, checked ${hub.checked}; rules change, so confirm on the state's official site. Not legal advice.\n\n${lines.join("\n")}`;
}

/** One landing per state version of a practice exam. */
function stateExamSection(): string {
  // A family with no state rows yet (security guard, Dec 2026) has no block.
  const blocks = STATE_FAMILIES.filter((family) => stateVariants(family).length > 0).map((family) => {
    const lines = stateVariants(family).map((v) => {
      const state = v.jurisdiction!.name;
      const link = `- [${state} ${FAMILY_TERMS[family].title}](${siteUrl}${stateLandingPath(v)})`;
      const scoring = v.passPct === null ? "with raw scores" : v.passIsTarget ? `with a ${v.passPct}% practice target` : `with a ${v.passPct}% practice pass line`;
      const all = v.stateBank ? " that cover them all" : "";
      if (v.statePapers) return `${link}: ${stateBankTotal(v)} questions, ${v.statePapers.length} separate papers, ${v.statePracticeCount} short tests${all} and combined practice${v.stateBank ? ` of ${v.questionsPerTest}` : ""} ${scoring}.`;
      if (v.theoryProvider && v.stateBank) return `${link}: ${stateBankTotal(v)} questions on the ${v.theoryProvider} written exam outline, ${v.statePracticeCount} shorter tests${all} and a main practice test of ${v.questionsPerTest} ${scoring}.`;
      if (v.theoryProvider) return `${link}: ${v.questionsPerTest} questions on the ${v.theoryProvider} written exam outline, ${v.statePracticeCount} shorter tests and a full practice exam ${scoring}.`;
      if (!v.statePracticeCount) return `${link}: ${v.testCount} practice tests of ${v.questionsPerTest} questions each, including ${state} law.`;
      if (v.stateBank) return `${link}: ${stateBankTotal(v)} questions checked against ${state} law, ${v.statePracticeCount} shorter mixed tests that cover them all and a main practice test of ${v.questionsPerTest} ${scoring}.`;
      return `${link}: ${v.questionsPerTest} questions checked against ${state} law, ${v.statePracticeCount} shorter mixed tests and a main practice test ${scoring}.`;
    });
    return `### ${FAMILY_TERMS[family].title} by state\n\n${lines.join("\n")}`;
  });
  return `## Practice exams by state\n\nEach state version has its own study sets. All are free to start. Premium opens the remaining steps.\n\n${blocks.join("\n\n")}`;
}

/** Topic question pages (lib/topicPages.ts): ten questions with answers per content area. */
function topicSection(): string {
  const lines = topicExams().map((exam) => {
    const topics = examTopics(exam);
    return `- ${exam.shortName}: ${topics.map((t) => `[${t.label}](${siteUrl}${topicPath(exam, t)})`).join(", ")}`;
  });
  const v2 = topicExamsV2().map((exam) => {
    const topics = examTopicsV2(exam);
    return `- ${exam.english?.shortName ?? exam.shortName}: ${topics.map((t) => `[${t.label}](${siteUrl}${topicPathV2(exam, t)})`).join(", ")}`;
  });
  return `## Practice questions by topic\n\nEach page shows ten original questions on one content area of an exam, with the answer and explanation in plain text.\n\n${[...v2, ...lines].join("\n")}`;
}

export function renderLlmsTxt(): string {
  const groups = nonDmvGroups()
    .map((g) => `### ${g.title}\n\n${g.tests.map(examLine).join("\n")}`)
    .join("\n\n");
  const text = [
    HEADER,
    DMV_SECTION,
    indexSection(),
    countrySection(),
    `## Other practice tests\n\nAll tests: ${siteUrl}/tests\n\n${groups}`,
    carryHubSection(),
    stateExamSection(),
    topicSection(),
    translatedSection(),
    TEACH_SECTION,
    QUIZ_SECTION,
    `## More detail\n\n- [Full exam facts and the 50-state DMV test table](${siteUrl}/llms-full.txt)`,
    FOOTER,
  ].filter(Boolean).join("\n\n");
  return withoutHeldLines(text, siteUrl) + "\n";
}

function stateTable(): string {
  const rows = states.map((s) => {
    const info = getStateLandingInfo(s.code);
    const toPass = s.passCount;
    const text = info?.onlineTestInfo ?? "";
    // "" is a rule no official page has confirmed yet (docs/dmv-state-sources).
    const online = !text ? "Not confirmed" : text.startsWith("Yes") ? "Yes" : text.startsWith("No") ? "No" : "See the state page";
    return `| [${s.name}](${siteUrl}/${s.slug}-dmv-practice-test) | ${s.writtenTestQuestions} | ${s.passingScore}% (${toPass}) | ${s.minPermitAge} | ${info?.retakeWaitTime || "Not confirmed"} | ${online} | ${info?.handbookName ?? ""} |`;
  });
  return [
    "| State | Questions | Pass mark | Min. permit age | Retake wait | Online test | Official manual |",
    "|---|---|---|---|---|---|---|",
    ...rows,
  ].join("\n");
}

function examFactsBlock(t: TestCatalogEntry): string {
  const f = EXAM_FACTS[t.id];
  if (!f) return `### ${t.name}\n\n${t.blurb}\n\nPractice: ${siteUrl}${t.href}`;
  return [
    `### ${t.name}`,
    f.answer,
    [...f.rows, ...examCostRows(t.id).map((r) => ({ label: r.label, value: `${r.value} (${r.url}, checked ${examCostsChecked(t.id)})` }))].map((r) => `- ${r.label}: ${r.value}`).join("\n"),
    [
      `- Tigertest practice: ${siteUrl}${t.href} (follows ${f.basedOn})`,
      f.source ? `- Official source: ${f.source.url}` : null,
    ]
      .filter(Boolean)
      .join("\n"),
  ].join("\n\n");
}

export function renderLlmsFullTxt(): string {
  const exams = nonDmvGroups()
    .map((g) => `## ${g.title}\n\n${g.tests.map(examFactsBlock).join("\n\n")}`)
    .join("\n\n");
  const text = [
    HEADER,
    DMV_SECTION,
    `### DMV written test by state\n\nFormat of each state's written knowledge (permit) test. "Online test" is whether the state lets you take it online. Confirm with your state's agency before test day.\n\n${stateTable()}`,
    exams,
    carryHubSection(),
    stateExamSection(),
    topicSection(),
    translatedSection(),
    TEACH_SECTION,
    QUIZ_SECTION,
    FOOTER,
  ].filter(Boolean).join("\n\n");
  return withoutHeldLines(text, siteUrl) + "\n";
}

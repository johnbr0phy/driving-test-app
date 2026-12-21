require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

// Every v2 landing shows a playable "Try one now" question in place of the
// screenshots. Exams with no plain-text question (SAT math, CogAT, the AP
// reading exams) take one with markup, KaTeX or a short passage, drawn as
// rich text on the server (lib/landingTryQuestion.ts, ExamLandingHero.tsx).
const root = path.join(__dirname, "..");
for (const f of fs.readdirSync(path.join(root, "lib/v2/banks"))) require(path.join(root, "lib/v2/banks", f));
const { pickLandingTryQuestion } = require("../lib/landingTryQuestion.ts");
const { getExamV2ByPath, v2Routes } = require("../lib/v2/registry.ts");
const { isDrillLocked, isTestLocked } = require("../lib/v2/premium.ts");
const { landingPracticePlan } = require("../lib/landingPracticePlan.ts");

function v2Landings() {
  const out = [];
  for (const dir of fs.readdirSync(path.join(root, "app"))) {
    const file = path.join(root, "app", dir, "page.tsx");
    if (!fs.existsSync(file)) continue;
    const src = fs.readFileSync(file, "utf8");
    if (!src.includes("ExamLandingHero") || src.includes("tryQuestion={false}")) continue;
    const href = src.match(/dashboardHref="([^"]+)"/)?.[1];
    if (href && getExamV2ByPath(href)) out.push({ dir, href });
  }
  return out;
}

test("every v2 landing has a try question", () => {
  const landings = v2Landings();
  assert.ok(landings.length > 100);
  const missing = landings.filter((l) => !pickLandingTryQuestion(l.href)).map((l) => l.dir);
  assert.deepEqual(missing, []);
});

test("C follows the original v2 drill and links only to free drills and tests", () => {
  for (const { href } of v2Landings()) {
    const q = pickLandingTryQuestion(href);
    const exam = getExamV2ByPath(href);
    const plan = landingPracticePlan(q);
    const routes = v2Routes(exam);
    const drills = exam.drills.filter(d => !isDrillLocked(exam, d.key, false)).map(d => routes.drillQuestions(d.key));
    const tests = exam.tests.filter(t => !isTestLocked(exam, t.number, false)).map(t => routes.test(t.number));
    assert.equal(plan.current.href, q.practiceHref);
    assert.equal(plan.dashboard, routes.dashboard);
    assert.ok(plan.current.size > 0 && drills.includes(q.practiceHref), href);
    assert.ok(plan.more.every(s => s.href !== q.practiceHref && (drills.includes(s.href) || tests.includes(s.href))), href);
    assert.ok(plan.more.some(s => tests.includes(s.href)), href);
  }
});

test("the opener prefers fewer buttons and wrapped lines without cutting any options", () => {
  const { getBank, registerBank } = require("../lib/v2/bank.ts");
  const href = "/praxis-core/dashboard";
  const exam = getExamV2ByPath(href);
  const original = getBank(exam.id);
  const drill = exam.drills[0];
  const item = {
    section: drill.section, domain: drill.domains[0], test: 0, module: 1, format: "single", difficulty: 1,
    correct: [0], explanation: "The records directly document the event.",
  };
  const five = { ...item, id: "five", stem: "Which is a primary source?", options: ["Diary", "Novel", "Essay", "Guide", "Review"] };
  const four = { ...item, id: "four", stem: "Which source gives a firsthand account?", options: ["Diary", "Novel", "Essay", "Review"] };
  const long = { ...item, id: "long", stem: "Which is a primary source?", options: ["Original records in the city archive", "Novel", "Essay", "Review"] };
  try {
    registerBank(exam.id, { questions: [five, long, four], stimuli: {} });
    const q = pickLandingTryQuestion(href);
    assert.equal(q.questionId, four.id);
    assert.deepEqual(q.options, q.v2.order.map(i => four.options[i]));
    assert.equal(q.options[q.correctIndex], "Diary");
    const onlyFive = pickLandingTryQuestion(href, "en", { topic: { ids: new Set(["five"]) } });
    assert.equal(onlyFive.options.length, 5);
  } finally {
    registerBank(exam.id, original);
  }
});

test("plain questions stay plain; rich ones are flagged", () => {
  const cogat = pickLandingTryQuestion("/cogat/dashboard");
  assert.equal(cogat.rich, true, "CogAT stems carry bold and line breaks");
  for (const { href } of v2Landings()) {
    const q = pickLandingTryQuestion(href);
    if (q.rich) continue;
    for (const t of [q.stem, q.explanation, ...q.options]) assert.ok(!/\$|\*\*|__|\n/.test(t), `${q.questionId} is plain`);
  }
});

test("the key stays the right answer after reordering", () => {
  const { getBank } = require("../lib/v2/bank.ts");
  for (const { href } of v2Landings()) {
    const q = pickLandingTryQuestion(href);
    const bq = getBank(q.examId).questions.find((x) => x.id === q.questionId);
    assert.equal(q.options[q.correctIndex], bq.options[bq.correct[0]], q.questionId);
  }
});

test("an English v2 landing opens on a question in Latin script", () => {
  // REET, UPTET and the Hindi police exams carry a Hindi section whose short
  // grammar items used to win the card on the English landing.
  const { mostlyLatin } = require("../lib/landingTryQuestion.ts");
  for (const href of ["/reet/dashboard", "/uptet/dashboard", "/up-police-constable/dashboard", "/bihar-police-constable/dashboard"]) {
    const q = pickLandingTryQuestion(href);
    assert.ok(q, href);
    assert.ok(mostlyLatin([q.stem, ...q.options].join(" ")), `${href}: ${q.stem}`);
  }
});

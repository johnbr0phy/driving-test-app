require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

// The "Try one now" card on v1 landings takes the shortest suitable question
// (lib/landingTryQuestion.ts): set 1 when it has one that fits a phone, else
// the shortest across the free sets, never a reading passage while anything
// else exists and never a Premium-locked set, so the options sit above the
// fold in the question-first layout.
const root = path.join(__dirname, "..");
for (const f of fs.readdirSync(path.join(root, "lib/banks"))) if (f.endsWith(".ts")) require(path.join(root, "lib/banks", f));
const { pickLandingTryQuestion, TRY_FITS_CHARS } = require("../lib/landingTryQuestion.ts");
const { getExamByPath, examTrainingParts } = require("../lib/exams.ts");
const { getExamRoutes } = require("../lib/examRoutes.ts");
const { lockedTrainingParts, lockedTestIds } = require("../lib/examLocks.ts");
const { landingPracticePlan } = require("../lib/landingPracticePlan.ts");

function v1Landings() {
  const out = [];
  for (const dir of fs.readdirSync(path.join(root, "app"))) {
    const file = path.join(root, "app", dir, "page.tsx");
    if (!fs.existsSync(file)) continue;
    const src = fs.readFileSync(file, "utf8");
    if (!src.includes("ExamLandingHero") || src.includes("tryQuestion={false}")) continue;
    const href = src.match(/dashboardHref="([^"]+)"/)?.[1];
    if (href && getExamByPath(href)) out.push({ dir, href });
  }
  return out;
}

const size = (q) => q.stem.length + q.options.join("").length;

test("C resumes the actual v1 part and offers only distinct free steps, including a free test", () => {
  for (const { href } of v1Landings()) {
    const q = pickLandingTryQuestion(href);
    if (!q) continue;
    const exam = getExamByPath(href);
    const routes = getExamRoutes(exam.id);
    const plan = landingPracticePlan(q);
    assert.equal(plan.dashboard, routes.dashboard);
    assert.equal(plan.current.href, q.practiceHref);
    const free = examTrainingParts(exam).filter(p =>
      !lockedTrainingParts(exam).some(l => p.set.id === l.set.id && p.part === l.part));
    const parts = new Map(free.map(p => [routes.training(p.set.setNumber, p.partCount > 1 ? p.part : undefined), p.size]));
    assert.equal(parts.get(plan.current.href), plan.current.size, href);
    const tests = routes.testIds.filter(id => !lockedTestIds(exam).includes(id)).map(routes.test);
    const links = plan.more.map(s => s.href);
    assert.equal(new Set([...links, q.practiceHref]).size, links.length + 1);
    assert.ok(links.length <= 3 && links.every(h => parts.has(h) || tests.includes(h)), href);
    assert.ok(links.some(h => tests.includes(h)), href);
    assert.doesNotMatch(JSON.stringify(plan), /"options"|"correctIndex"|"questionId"/);
  }
});

test("every v1 landing card fits a phone", () => {
  const landings = v1Landings();
  assert.ok(landings.length > 100, `found ${landings.length} v1 landings`);
  const long = [];
  for (const { dir, href } of landings) {
    const q = pickLandingTryQuestion(href);
    if (q && size(q) > TRY_FITS_CHARS) long.push(`${dir} (${size(q)})`);
  }
  assert.deepEqual(long, []);
});

test("an all-passage set 1 falls through to a short question in a free set", () => {
  const q = pickLandingTryQuestion("/police-exam/dashboard");
  assert.ok(q, "police exam has a card");
  assert.ok(!/^\s*read the passage/i.test(q.stem), q.stem);
  assert.ok(size(q) <= TRY_FITS_CHARS);
  const set = Number(q.practiceHref.match(/practice\/(\d+)/)[1]);
  const exam = getExamByPath("/police-exam/dashboard");
  assert.ok(!lockedTrainingParts(exam).some((p) => p.set.setNumber === set), `set ${set} is free`);
});

test("a long first set can yield to a compact card from a later free part", () => {
  const { getExamTrainingSetQuestions } = require("../lib/examTestGenerator.ts");
  const { examSetId } = require("../lib/exams.ts");
  const href = "/cdl/dashboard";
  const exam = getExamByPath(href);
  const q = pickLandingTryQuestion(href);
  assert.ok(size(q) <= 120);
  const [, set, part] = q.practiceHref.match(/practice\/(\d+)(?:\?part=(\d+))?/);
  assert.equal(q.setId, examSetId(exam, Number(set)));
  assert.ok(!lockedTrainingParts(exam).some(p => p.set.setNumber === Number(set) && p.part === Number(part || 1)));
  const pool = getExamTrainingSetQuestions(exam, Number(set), part ? Number(part) : undefined, "en");
  const original = pool.find(x => x.questionId === q.questionId);
  assert.equal(q.stem, original.question);
  assert.equal(q.options[q.correctIndex], original["option" + original.correctAnswer]);
});

require("tsx/cjs");
require("tsx/esm/api").register();
const assert = require("node:assert/strict");
const { test } = require("node:test");
const { loadPremiumOfferSample } = require("../lib/premiumOfferSample.ts");
const { getExamById } = require("../lib/exams.ts");
const { examTestQuestions } = require("../lib/examTestGenerator.ts");
const { getBank } = require("../lib/v2/bank.ts");
const { getExamV2 } = require("../lib/v2/registry.ts");

test("RBT mock preview uses a question from free Test 1 with its correct answer and explanation", async () => {
  require("../lib/banks/rbt.ts");
  const sample = await loadPremiumOfferSample("rbt", "en");
  const original = examTestQuestions(getExamById("rbt"), 1).find(q => q.questionId === sample.id);
  assert.ok(original);
  assert.equal(sample.options[sample.correctIndex], original["option" + original.correctAnswer]);
  assert.equal(sample.explanation, original.explanation);
});

test("a locked CCAT drill can preview its topic using an open test, without exposing a held-out item", async () => {
  const sample = await loadPremiumOfferSample("ccat", "en", "word");
  const original = getBank("ccat").questions.find(q => q.id === sample.id);
  const exam = getExamV2("ccat");
  assert.equal(original.domain, "ccatWord");
  assert.equal(exam.tests.find(t => t.number === original.test).heldOut ?? false, false);
  assert.equal(exam.premium.lockedTests.includes(original.test), false);
  assert.equal(sample.options[sample.correctIndex], original.options[original.correct[0]]);
});

test("DMV samples only use universal questions from free Test 1", async () => {
  const { generateTest } = require("../lib/testGenerator.ts");
  const sample = await loadPremiumOfferSample("dmv", "en");
  const q = generateTest(1, "").find(q => q.questionId === sample.id);
  assert.equal(q.type, "Universal");
  assert.equal(sample.options[sample.correctIndex], q["option" + q.correctAnswer]);
  assert.equal(await loadPremiumOfferSample("unknown-exam", "en"), null);
});

test("a state exam opened from outside its dashboard previews the state's real free test", async () => {
  const sample = await loadPremiumOfferSample("realestate-ca", "en");
  const free = examTestQuestions(getExamById("realestate-ca"), 1, "en");
  assert.ok(free.some(question => question.questionId === sample.id));
});

test("PSAT previews an accessible drill item without revealing its held-out test", async () => {
  const sample = await loadPremiumOfferSample("psat", "en", "writing");
  const exam = getExamV2("psat");
  const { drillQuestions } = require("../lib/v2/training.ts");
  const { isDrillLocked } = require("../lib/v2/premium.ts");
  const bank = getBank("psat").questions;
  const writing = exam.drills.find(d => d.key === "writing");
  assert.equal(isDrillLocked(exam, writing.key, false), false);
  const q = drillQuestions(bank, writing, exam).find(q => q.id === sample.id);
  assert.equal(q.test, 0);
  assert.equal(sample.options[sample.correctIndex], q.options[q.correct[0]]);
});

test("IELTS Reading shows the complete passage from a free question without changing public print samples", async () => {
  const { getStimulus } = require("../lib/v2/bank.ts");
  const { isPrintable } = require("../lib/v2/printable.ts");
  const sample = await loadPremiumOfferSample("ieltsread", "en", "headings");
  const q = getBank("ieltsread").questions.find(q => q.id === sample.id);
  assert.equal(q.test, 1);
  assert.equal(q.domain, "ieltsHeadings");
  assert.ok(sample.passage.includes(getStimulus("ieltsread", q).text));
  assert.equal(sample.options[sample.correctIndex], q.options[q.correct[0]]);
  assert.equal(isPrintable("ieltsread", q, "any"), false);
});

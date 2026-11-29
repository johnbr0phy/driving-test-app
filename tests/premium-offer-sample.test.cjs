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

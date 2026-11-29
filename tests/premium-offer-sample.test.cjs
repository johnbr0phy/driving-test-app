require("tsx/cjs");
require("../lib/v2/banks/ccat");
require("../lib/v2/banks/psat");
require("../lib/v2/banks/ieltsread");
const assert = require("node:assert/strict");
const { test } = require("node:test");
const { readFileSync } = require("node:fs");
const { getBank, getStimulus } = require("../lib/v2/bank.ts");
const { isPrintable, topicPoolV2 } = require("../lib/v2/printable.ts");
const { getExamV2 } = require("../lib/v2/registry.ts");

test("neither paywall loads an exam bank or asks a learner to try another question", () => {
  for (const name of ["PaywallModal", "SupportPaywallModal"]) {
    const modal = readFileSync(`components/${name}.tsx`, "utf8");
    assert.doesNotMatch(modal, /premiumOfferSample|loadPremiumOfferSample|ContextualPremiumOffer|Try a free question|lib\/v2\/bank/);
  }
});

test("public topic samples still exclude held-out exam items", () => {
  for (const examId of ["ccat", "psat"]) {
    const exam = getExamV2(examId);
    const questions = topicPoolV2(examId, exam.drills[0]);
    assert.ok(questions.length > 0);
    const heldOut = exam.tests.filter(test => test.heldOut).map(test => test.number);
    assert.ok(questions.every(question => !heldOut.includes(question.test)));
  }
});

test("printable question samples keep the existing IELTS passage length limit", () => {
  const examId = "ieltsread";
  const longPassage = getBank(examId).questions.find(question => getStimulus(examId, question)?.text.length > 1600);
  assert.ok(longPassage);
  assert.equal(isPrintable(examId, longPassage, "any"), false);
});

require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { regionOfTest, NON_DRIVING_TESTS } = require("../lib/region.ts");
const { urlLanguage } = require("../lib/urlLanguage.ts");
const { getExamById, examBaseLanguage } = require("../lib/exams.ts");
const { lockedTestIds } = require("../lib/examLocks.ts");
const { pickLandingTryQuestion } = require("../lib/landingTryQuestion.ts");
const { examTestQuestions } = require("../lib/examTestGenerator.ts");
require("../lib/banks/krdrive.ts");

test("Korean Class 2 has a Korean sample and reports raw accuracy only", () => {
  const exam = getExamById("krdrive");
  assert.equal(regionOfTest(exam.id), "KR");
  assert.equal(NON_DRIVING_TESTS.has(exam.id), false);
  assert.equal(examBaseLanguage(exam), "ko");
  assert.equal(urlLanguage(exam.landingPath), "ko");
  const sample = pickLandingTryQuestion(exam.slug, "ko");
  assert.match(sample.questionId, /^KRDRIVE-/);
  assert.match(sample.explanation, /[가-힣]/);
  assert.equal(exam.passPct, null);
  assert.ok(!exam.mockExams);
  const locked = lockedTestIds(exam);
  assert.ok(!locked.includes(exam.idBase + 1));
  assert.ok(locked.includes(exam.idBase + 5));
});

test("five Korean sets cover 200 distinct situations with two vehicle checks each", () => {
  const exam = getExamById("krdrive");
  const seen = new Set();
  for (let form = 1; form <= 5; form++) {
    const rows = examTestQuestions(exam, form, "ko");
    assert.equal(rows.length, 40);
    assert.equal(rows.filter(q => q.category === "krdChk").length, 2);
    for (const row of rows) {
      assert.match(row.question, /[가-힣]/);
      assert.match(row.explanation, /[가-힣]/);
      assert.equal(row.correctAnswer, "ABCD"[row.correctIndex]);
      seen.add(row.questionId);
    }
  }
  assert.equal(seen.size, 200);
});

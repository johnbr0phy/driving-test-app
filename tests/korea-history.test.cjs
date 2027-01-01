require("tsx/cjs");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { regionOfTest, REGION_HOME } = require("../lib/region.ts");
const { urlLanguage } = require("../lib/urlLanguage.ts");
const { getExamById, examBaseLanguage } = require("../lib/exams.ts");
const { lockedTestIds } = require("../lib/examLocks.ts");
const { examUi } = require("../lib/examUi.ts");
const { pickLandingTryQuestion } = require("../lib/landingTryQuestion.ts");
require("../lib/banks/krhist.ts");

test("Korean Basic history is discoverable with a free Korean sample", () => {
  const exam = getExamById("krhist");
  assert.equal(regionOfTest(exam.id), "KR");
  assert.equal(examBaseLanguage(exam), "ko");
  assert.equal(REGION_HOME.KR.cta.href, exam.landingPath);
  assert.equal(urlLanguage(exam.landingPath), "ko");
  const sample = pickLandingTryQuestion(exam.slug, "ko");
  assert.match(sample.questionId, /^KRHIST-/);
  assert.match(sample.explanation, /[가-힣]/);
});

test("Korean Basic practice reports raw scores and keeps the timed mock in Premium", () => {
  const exam = getExamById("krhist");
  assert.equal(exam.passPct, null);
  assert.equal(exam.testCount, 4);
  assert.equal(exam.mockExams.minutes, 70);
  assert.equal(Object.values(exam.mockExams.blueprint).reduce((a,b) => a+b), 50);
  assert.match(examUi("ko").mockStartBody(50, 70), /50문항.*70분/);
  const locks = lockedTestIds(exam);
  assert.ok(!locks.includes(exam.idBase + 1));
  assert.ok(locks.includes(exam.idBase + 5));
});

test("four Korean forms cover every item once and the mock draws from the same bank", () => {
  const { examTestQuestions } = require("../lib/examTestGenerator.ts");
  const exam = getExamById("krhist");
  const seen = new Set();
  for (let form = 1; form <= 5; form++) {
    const rows = examTestQuestions(exam, form, "ko");
    assert.equal(rows.length, 50);
    assert.equal(new Set(rows.map(q => q.questionId)).size, 50);
    for (const [category, count] of Object.entries(exam.blueprint)) {
      assert.equal(rows.filter(q => q.category === category).length, count);
    }
    for (const q of rows) {
      assert.equal(seen.has(q.questionId), form === 5);
      assert.match(q.question, /[가-힣]/);
      assert.match(q.explanation, /[가-힣]/);
      seen.add(q.questionId);
    }
  }
  assert.equal(seen.size, 200);
});

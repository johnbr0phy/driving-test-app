const test = require("node:test");
const assert = require("node:assert/strict");
require("tsx/cjs");
require("../lib/banks/all.ts");
const { EXAMS, EXAM_VARIANTS, examTestLength, examTestTotal, getExamById } = require("../lib/exams.ts");
const { examTestQuestions } = require("../lib/examTestGenerator.ts");
const { getExamQuestions } = require("../lib/examData.ts");

test("each generated test contains the promised number of distinct questions", () => {
  for (const exam of [...EXAMS, ...EXAM_VARIANTS]) {
    for (let n = 1; n <= examTestTotal(exam); n++) {
      const questions = examTestQuestions(exam, n);
      const label = exam.id + " test " + n;
      assert.equal(questions.length, examTestLength(exam, n), label);
      assert.equal(new Set(questions.map(q => q.questionId)).size, questions.length, label);
    }
    for (const [category, groups] of Object.entries(exam.cyclicTestPools ?? {})) {
      const size = getExamQuestions(exam.id).filter(q => q.category === category).length;
      assert.equal(groups.reduce((n, [pool]) => n + pool, 0), size, category);
      assert.equal(groups.reduce((n, [, count]) => n + count, 0), exam.blueprint[category], category);
      for (const [pool, count] of groups) assert.ok(count > 0 && count <= pool, category);
    }
  }
});

test("each ECS form includes six general safety and three accident-reporting questions", () => {
  const exam = getExamById("ukecs");
  for (let n = 1; n <= 4; n++) {
    const questions = examTestQuestions(exam, n);
    const combined = questions.filter(q => q.category === "ecsGeneral");
    assert.equal(combined.length, 9);
    assert.equal(combined.filter(q => Number(q.questionId.slice(-3)) >= 13).length, 3);
    assert.equal(questions.filter(q => q.category === "ecsFire").length, 9);
    assert.equal(questions.filter(q => q.category === "ecsElectro").length, 6);
  }
});

test("the four NCCER forms cover the entire bank once", () => {
  const exam = getExamById("nccercore");
  const ids = qs => qs.map(q => q.questionId).sort();
  assert.deepEqual(ids([1, 2, 3, 4].flatMap(n => examTestQuestions(exam, n))), ids(getExamQuestions(exam.id)));
});

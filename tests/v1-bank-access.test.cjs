require('tsx/cjs');
const assert = require('node:assert/strict');
const { test } = require('node:test');
require('../lib/banks/all.ts');
const { EXAMS, EXAM_VARIANTS, examTrainingParts, examTestIds } = require('../lib/exams.ts');
const { getExamQuestions, installExamBank } = require('../lib/examData.ts');
const { lockedTrainingParts, lockedTestIds } = require('../lib/examLocks.ts');
const { getExamTrainingSetQuestions, examTestQuestions } = require('../lib/examTestGenerator.ts');
const { v1BankForAccess } = require('../lib/server/v1BankAccess.ts');

test('every free v1 test, part and translation keeps its original questions and order, including state versions', () => {
  for (const exam of [...EXAMS, ...EXAM_VARIANTS]) {
    const paid = v1BankForAccess(exam, true);
    const guest = v1BankForAccess(exam, false);
    const tests = examTestIds(exam).filter(id => !lockedTestIds(exam).includes(id));
    const locked = lockedTrainingParts(exam);
    const parts = examTrainingParts(exam).filter(p => !locked.some(l => l.set.id === p.set.id && l.part === p.part));
    const steps = () => [undefined, ...Object.keys(paid.translations)].flatMap(lang => [
      ...tests.flatMap(id => examTestQuestions(exam, id - exam.idBase, lang)),
      ...parts.flatMap(p => getExamTrainingSetQuestions(exam, p.set.setNumber, p.part, lang)),
    ]);
    const expected = steps();
    const visible = new Set(expected.map(q => q.questionId));
    for (const rows of [guest.questions, ...Object.values(guest.translations)]) {
      for (const q of rows) {
        if (visible.has(q.questionId)) assert.ok(q.question, exam.id);
        else assert.ok(Object.keys(q).every(k => ['questionId','category','type','state','sourceQuestionId'].includes(k)), exam.id);
      }
    }
    installExamBank(exam.id, guest, false);
    assert.deepEqual(steps(), expected, exam.id);
    installExamBank(exam.id, paid, true);
    assert.deepEqual(getExamQuestions(exam.id), paid.questions, exam.id);
  }
});

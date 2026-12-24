// State versions topped up with questions from the family's national bank (lib/stateUniversal.ts).
const test = require('node:test');
const assert = require('node:assert/strict');
const { existsSync, readdirSync, readFileSync } = require('node:fs');
const { join } = require('node:path');
require('tsx/cjs');
require('../lib/banks/all.ts');

const { EXAM_VARIANTS, examDashboardTestIds, examQuestionTotal, examTestLength, examTestTotal, getExamById, stateVariantFromSpec, universalTestAt } = require('../lib/exams.ts');
const { getExamQuestions } = require('../lib/examData.ts');
const { examTestQuestions, getExamTrainingSetQuestions } = require('../lib/examTestGenerator.ts');
const { examSteps, lockedTestIds } = require('../lib/examLocks.ts');
const { routesForExam } = require('../lib/examRoutes.ts');
const { isUniversalQuestion, nationalQuestionId, withUniversal } = require('../lib/stateUniversal.ts');

const root = join(__dirname, '..');
const json = (path) => JSON.parse(readFileSync(join(root, path), 'utf8'));
const ids = (questions) => questions.map((q) => q.questionId).sort();
const topped = EXAM_VARIANTS.filter((e) => e.universal);
const listOf = (exam) => json(`data/universal/${exam.id}.json`);

test('every universal list belongs to a state version that uses it, and brings it to 200', () => {
  assert.ok(topped.length > 0);
  assert.deepEqual(readdirSync(join(root, 'data/universal')).sort(), topped.map((e) => `${e.id}.json`).sort());
  for (const exam of topped) {
    assert.equal(examQuestionTotal(exam), 200, exam.id);
    assert.equal(getExamQuestions(exam.id).length, 200, exam.id);
    assert.equal(new Set(ids(getExamQuestions(exam.id))).size, 200, exam.id);
    assert.ok(existsSync(join(root, listOf(exam).bank)), exam.id);
  }
});

test('universal questions show the national text and never repeat one the state bank adapted', () => {
  for (const exam of topped) {
    const list = listOf(exam);
    const national = new Map(json(list.bank).map((q) => [q.questionId, q]));
    const bank = getExamQuestions(exam.id);
    const added = bank.filter((q) => isUniversalQuestion(q, exam.questionIdPrefix));
    assert.equal(added.length, exam.universal.questions, exam.id);
    const prefixes = { state: exam.questionIdPrefix, national: getExamById(exam.variantOf).questionIdPrefix };
    for (const q of added) {
      const source = national.get(q.sourceQuestionId);
      for (const field of ['question', 'optionA', 'optionB', 'optionC', 'optionD', 'correctAnswer', 'explanation']) assert.equal(q[field], source[field], q.questionId);
      assert.equal(q.state, exam.jurisdiction.code);
      assert.ok(exam.categoryLabels[q.category], q.questionId);
      assert.equal(nationalQuestionId(q.questionId, prefixes), q.sourceQuestionId);
    }
    assert.equal(new Set(bank.map((q) => q.sourceQuestionId)).size, bank.length, `${exam.id}: a national question is used twice`);
  }
});

test('the state tests people already took keep their questions, and the extra tests deal out the rest once', () => {
  for (const exam of topped) {
    const bank = getExamQuestions(exam.id);
    const own = bank.filter((q) => !isUniversalQuestion(q, exam.questionIdPrefix));
    assert.deepEqual(ids(examTestQuestions(exam, 1)), ids(own), `${exam.id}: full-length form`);
    assert.equal(examTestLength(exam, 1), exam.questionsPerTest);
    const total = examTestTotal(exam);
    const extra = [];
    for (let n = 1; n <= total; n++) {
      const questions = examTestQuestions(exam, n);
      assert.equal(questions.length, examTestLength(exam, n), `${exam.id} test ${n}`);
      if (universalTestAt(exam, n)) extra.push(...questions);
      else assert.ok(questions.every((q) => !isUniversalQuestion(q, exam.questionIdPrefix)), `${exam.id} test ${n}`);
    }
    assert.deepEqual(ids([...own, ...extra]), ids(bank));
    assert.equal(examDashboardTestIds(exam).at(-1), exam.idBase + 1, `${exam.id}: the full-length exam stays last`);
    const label = routesForExam(exam).stateTestLabel;
    assert.equal(new Set(examDashboardTestIds(exam).map(label)).size, total, `${exam.id}: test names`);
  }
});

test('every question is in one training set of the promised size, and steps free before stay free', () => {
  for (const exam of topped) {
    const sets = exam.trainingSets.map((set) => getExamTrainingSetQuestions(exam, set.setNumber));
    sets.forEach((questions, i) => assert.equal(questions.length, exam.trainingSets[i].size, `${exam.id} set ${i + 1}`));
    assert.deepEqual(ids(sets.flat()), ids(getExamQuestions(exam.id)));
    assert.ok(examSteps(exam).length >= 8, exam.id);
    const { universal, ...before } = exam;
    const lockedBefore = lockedTestIds(before);
    for (const id of lockedTestIds(exam)) {
      if (!universalTestAt(exam, id - exam.idBase)) assert.ok(lockedBefore.includes(id), `${exam.id}: test ${id} was free`);
    }
  }
});

test('a bad list or row is refused', () => {
  const q = (questionId, sourceQuestionId) => ({ questionId, sourceQuestionId, category: 'a', question: 'x' });
  const add = (categories, own = []) => withUniversal(own, [q('NAT-A-001'), q('NAT-A-002')], { exam: 't', bank: 'b', categories, review: null }, 'PA', { state: 'TPA-', national: 'NAT-' });
  assert.deepEqual(add({ a: ['NAT-A-002'] }).map((r) => r.questionId), ['TPA-UNI-A-002']);
  assert.throws(() => add({ a: ['NAT-A-009'] }), /is not in/);
  assert.throws(() => add({ a: ['NAT-A-001', 'NAT-A-001'] }), /listed twice/);
  assert.throws(() => add({ a: ['NAT-A-001'] }, [q('TPA-A-001', 'NAT-A-001')]), /already in the state bank/);
  const row = json('lib/stateVariantSpecs.json').pesticide.find((r) => r.code === 'PA');
  assert.throws(() => stateVariantFromSpec('pesticide', { ...row, universal: { nope: 3 } }), /not in the blueprint/);
});

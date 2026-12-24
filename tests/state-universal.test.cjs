// State banks filled from the family's national bank by ID (lib/stateUniversal.ts). What every
// larger state bank owes its short tests and full-length form is in state-practice-forms.test.cjs.
const test = require('node:test');
const assert = require('node:assert/strict');
const { readdirSync, readFileSync } = require('node:fs');
const { join } = require('node:path');
require('tsx/cjs');
require('../lib/banks/all.ts');

const { EXAM_VARIANTS, examDashboardTestIds, examTestLength, examTestTotal, getExamById, stateBankTotal, stateVariantFromSpec } = require('../lib/exams.ts');
const { getExamQuestions } = require('../lib/examData.ts');
const { examTestQuestions, getExamTrainingSetQuestions } = require('../lib/examTestGenerator.ts');
const { examSteps, lockedTestIds } = require('../lib/examLocks.ts');
const { routesForExam } = require('../lib/examRoutes.ts');
const { STATE_FAMILY_REGISTRY } = require('../lib/stateFamilies.ts');
const { nationalQuestionId, withUniversal } = require('../lib/stateUniversal.ts');

const root = join(__dirname, '..');
const json = (path) => JSON.parse(readFileSync(join(root, path), 'utf8'));
const ids = (questions) => questions.map((q) => q.questionId).sort();
const lists = readdirSync(join(root, 'data/universal')).map((name) => name.replace('.json', ''));
const filled = EXAM_VARIANTS.filter((e) => lists.includes(e.id));
const listOf = (exam) => json(`data/universal/${exam.id}.json`);
const prefixesOf = (exam) => ({ state: exam.questionIdPrefix, national: getExamById(exam.variantOf).questionIdPrefix });
const isListed = (exam) => (q) => nationalQuestionId(q.questionId, prefixesOf(exam)) !== null;
const ownRows = (exam) => json(`data/${STATE_FAMILY_REGISTRY.find((f) => f.id === exam.variantOf).bankStem}-${exam.jurisdiction.code.toLowerCase()}-questions.json`);

test('every list belongs to a state version with a larger bank, and brings it to 200', () => {
  assert.ok(filled.length > 0);
  assert.deepEqual(lists.sort(), filled.map((e) => e.id).sort());
  for (const exam of filled) {
    assert.equal(stateBankTotal(exam), 200, exam.id);
    assert.equal(new Set(ids(getExamQuestions(exam.id))).size, 200, exam.id);
    const listed = getExamQuestions(exam.id).filter(isListed(exam));
    for (const [category, n] of Object.entries(exam.stateBank)) {
      const added = listOf(exam).categories[category]?.length ?? 0;
      assert.equal(n, exam.blueprint[category] + added, `${exam.id}: ${category}`);
      assert.equal(listed.filter((q) => q.category === category).length, added, `${exam.id}: ${category}`);
    }
  }
});

test('listed questions show the national text and never repeat one the state bank adapted', () => {
  for (const exam of filled) {
    const national = new Map(json(listOf(exam).bank).map((q) => [q.questionId, q]));
    const bank = getExamQuestions(exam.id);
    for (const q of bank.filter(isListed(exam))) {
      const source = national.get(q.sourceQuestionId);
      for (const field of ['question', 'optionA', 'optionB', 'optionC', 'optionD', 'correctAnswer', 'explanation']) assert.equal(q[field], source[field], q.questionId);
      assert.equal(q.state, exam.jurisdiction.code);
      assert.ok(exam.categoryLabels[q.category], q.questionId);
      assert.equal(nationalQuestionId(q.questionId, prefixesOf(exam)), q.sourceQuestionId);
    }
    assert.equal(new Set(bank.map((q) => q.sourceQuestionId)).size, bank.length, `${exam.id}: a national question is used twice`);
  }
});

test('listed IDs sort after every original ID, so the full-length exam people took keeps its questions', () => {
  for (const exam of filled) {
    const own = ownRows(exam);
    assert.equal(own.length, exam.questionsPerTest, exam.id);
    assert.ok(!own.some(isListed(exam)), exam.id);
    const listed = getExamQuestions(exam.id).filter(isListed(exam));
    for (const q of listed) {
      for (const o of own) if (o.category === q.category) assert.ok(o.questionId.localeCompare(q.questionId) < 0, `${q.questionId} sorts before ${o.questionId}`);
    }
    // The form exactly as the state's own file alone makes it: same questions, same order.
    const form = Object.keys(exam.blueprint).flatMap((category) =>
      own.filter((q) => q.category === category).map((q) => q.questionId).sort((a, b) => a.localeCompare(b)));
    assert.deepEqual(examTestQuestions(exam, 1).map((q) => q.questionId), form, exam.id);
    assert.equal(examTestLength(exam, 1), exam.questionsPerTest);
    // No test was added: the full-length exam and three short tests keep their store IDs and names.
    assert.equal(examTestTotal(exam), 4, exam.id);
    assert.deepEqual(examDashboardTestIds(exam), [2, 3, 4, 1].map((n) => exam.idBase + n), exam.id);
    assert.equal(new Set(examDashboardTestIds(exam).map(routesForExam(exam).stateTestLabel)).size, 4, exam.id);
  }
});

test('every question is in one training set of the promised size, and the free tests stay free', () => {
  for (const exam of filled) {
    const sets = exam.trainingSets.map((set) => getExamTrainingSetQuestions(exam, set.setNumber));
    sets.forEach((questions, i) => assert.equal(questions.length, exam.trainingSets[i].size, `${exam.id} set ${i + 1}`));
    assert.deepEqual(ids(sets.flat()), ids(getExamQuestions(exam.id)));
    assert.ok(examSteps(exam).length >= 8, exam.id);
    assert.deepEqual(lockedTestIds(exam), [exam.idBase + 3, exam.idBase + 4], exam.id);
  }
});

test('a bad list or row is refused', () => {
  const q = (questionId, sourceQuestionId) => ({ questionId, sourceQuestionId, category: 'a', question: 'x' });
  const add = (categories, own = []) => withUniversal(own, [q('NAT-A-001'), q('NAT-A-002')], { exam: 't', bank: 'b', categories, review: null }, 'PA', { state: 'TPA-', national: 'NAT-' });
  assert.deepEqual(add({ a: ['NAT-A-002'] }).map((r) => r.questionId), ['TPA-XA-002']);
  assert.throws(() => add({ a: ['NAT-A-009'] }), /is not in/);
  assert.throws(() => add({ a: ['NAT-A-001', 'NAT-A-001'] }), /listed twice/);
  assert.throws(() => add({ a: ['NAT-A-001'] }, [q('TPA-A-001', 'NAT-A-001')]), /already in the state bank/);
  assert.throws(() => add({ a: ['NAT-A-001'] }, [q('TPA-ZON-001', 'TPA-ZON-001')]), /must sort after TPA-ZON-001/);
  const row = json('lib/stateVariantSpecs.json').pesticide.find((r) => r.code === 'PA');
  assert.throws(() => stateVariantFromSpec('pesticide', { ...row, bank: { ...row.bank, nope: 3 } }), /bank must hold/);
});

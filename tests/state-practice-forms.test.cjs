const test = require('node:test');
const assert = require('node:assert/strict');
require('tsx/cjs');

const { STATE_FAMILY_REGISTRY } = require('../lib/stateFamilies.ts');
for (const family of STATE_FAMILY_REGISTRY) require(`../lib/banks/${family.bankModule}.ts`);
const { EXAM_VARIANTS, examTestLength, statePaperAt, stateBankTotal } = require('../lib/exams.ts');
const { getExamQuestions } = require('../lib/examData.ts');
const { examTestQuestions } = require('../lib/examTestGenerator.ts');

const ids = (questions) => questions.map((q) => q.questionId);
const spread = (counts) => Math.max(...counts) - Math.min(...counts);

// CA and NJ real estate use the reviewed handoff's RE-CA-/RE-NJ- IDs for local
// content. Other state forms retain the built question's ID as its local source.
function stateItem(q, state) {
  return q.sourceQuestionId === q.questionId || q.sourceQuestionId.startsWith(`RE-${state}-`);
}

test('short state tests cover the state bank exactly once, with a mix of general and local questions', () => {
  for (const exam of EXAM_VARIANTS) {
    if (STATE_FAMILY_REGISTRY.find((f) => f.id === exam.variantOf).stateOnly) continue;
    assert.equal(exam.statePracticeCount, 3, exam.id);
    const bank = getExamQuestions(exam.id);
    const full = examTestQuestions(exam, 1);
    if (exam.stateBank) {
      // A bank larger than its form: the form keeps the exam's own length and category counts,
      // and is made of the first questions of each category by ID, so saved attempts still match.
      assert.ok(bank.length > full.length, `${exam.id}: larger bank`);
      for (const [category, n] of Object.entries(exam.stateBank)) {
        const pool = ids(bank.filter((q) => q.category === category)).sort((a, b) => a.localeCompare(b));
        assert.equal(pool.length, n, `${exam.id}: ${category} bank count`);
        assert.deepEqual(ids(full.filter((q) => q.category === category)), pool.slice(0, exam.blueprint[category]), `${exam.id}: ${category} form`);
      }
    } else {
      assert.deepEqual(ids(full).sort(), ids(bank).sort(), `${exam.id}: full-length test 1`);
    }
    assert.equal(examTestLength(exam, 1), full.length, exam.id);
    // Separate papers split the full-length form, never the questions a larger bank adds.
    if (exam.statePapers) {
      const papers = exam.statePapers.map((_, i) => 5 + i);
      assert.ok(papers.every((n) => statePaperAt(exam, n) && examTestQuestions(exam, n).length === examTestLength(exam, n)), exam.id);
      assert.deepEqual(ids(papers.flatMap((n) => examTestQuestions(exam, n))).sort(), ids(full).sort(), `${exam.id}: papers`);
    }

    const forms = [2, 3, 4].map((n) => {
      const questions = examTestQuestions(exam, n);
      assert.equal(questions.length, examTestLength(exam, n), `${exam.id} test ${n} length`);
      assert.deepEqual(ids(questions), ids(examTestQuestions(exam, n)), `${exam.id} test ${n} fixed membership`);
      return questions;
    });
    assert.deepEqual(ids(forms.flat()).sort(), ids(bank).sort(), `${exam.id}: short tests partition the bank`);
    assert.ok(spread(forms.map((form) => form.length)) <= 1, `${exam.id}: short test lengths`);

    const stateCounts = forms.map((form) => form.filter((q) => stateItem(q, exam.jurisdiction.code)).length);
    assert.ok(stateCounts.every((n, i) => n > 0 && n < forms[i].length), `${exam.id}: national and local questions in every form`);
    assert.ok(spread(stateCounts) <= 1, `${exam.id}: local question counts ${stateCounts}`);
    for (const category of Object.keys(exam.blueprint)) {
      for (const local of [true, false]) {
        const counts = forms.map((form) => form.filter((q) =>
          q.category === category && stateItem(q, exam.jurisdiction.code) === local).length);
        assert.ok(spread(counts) <= 1, `${exam.id}: ${category}, local=${local}, counts=${counts}`);
      }
    }
  }
});

test('Texas PSI written exams keep the same answer when options are shuffled', () => {
  const { hasPositionDependentAnswers, shuffleQuestionOptions } = require('../lib/shuffleOptions.ts');
  const { getExamVariant } = require('../lib/exams.ts');
  for (const family of ['cosmetology', 'barber', 'nailtech', 'esthetician']) {
    const tx = getExamVariant(family, 'TX');
    const questions = getExamQuestions(tx.id);
    assert.equal(questions.length, stateBankTotal(tx), tx.id);
    for (const q of questions) {
      assert.equal(hasPositionDependentAnswers(q), false, q.questionId);
      const shuffled = shuffleQuestionOptions(q);
      assert.equal(shuffled.optionOrder[shuffled.correctIndex], q.correctAnswer, q.questionId);
      assert.equal(shuffled['option' + shuffled.correctAnswer], q['option' + q.correctAnswer], q.questionId);
    }
  }
});

test('Florida cosmetology has two separately timed written papers with distinct attempts', () => {
  const { getExamVariant, statePaperAt, examDashboardTestIds, examTestIds } = require('../lib/exams.ts');
  const { routesForExam } = require('../lib/examRoutes.ts');
  const exam = getExamVariant('cosmetology', 'FL');
  const routes = routesForExam(exam);
  const storeId = (n) => exam.idBase + n;
  assert.equal(exam.passPct, null);
  assert.deepEqual(examTestIds(exam), [1, 2, 3, 4, 5, 6].map(storeId));
  assert.deepEqual(examDashboardTestIds(exam), [2, 3, 4, 5, 6, 1].map(storeId));
  assert.equal(routes.stateTestLabel(storeId(1)), 'Combined practice');
  assert.equal(statePaperAt(exam, 4), undefined);
  const theory = examTestQuestions(exam, 5);
  const clinical = examTestQuestions(exam, 6);
  for (const [n, label, questions] of [[5, 'Written Theory', theory], [6, 'Written Clinical', clinical]]) {
    assert.equal(routes.test(storeId(n)), '/cosmetology/fl/test/' + n);
    assert.equal(routes.results(storeId(n)), '/cosmetology/fl/test/' + n + '/results');
    assert.equal(routes.stateTestLabel(storeId(n)), label);
    assert.equal(statePaperAt(exam, n).minutes, 90);
    assert.equal(examTestLength(exam, n), 65);
    assert.equal(questions.length, 65);
    assert.deepEqual(ids(questions), ids(examTestQuestions(exam, n)));
  }
  assert.deepEqual([...new Set(theory.map(q => q.category))].sort(),
    ['flClients', 'flFacials', 'flLaw', 'flNails', 'flSafety']);
  assert.deepEqual([...new Set(clinical.map(q => q.category))].sort(),
    ['flCare', 'flColor', 'flCutting', 'flStyling', 'flTexture']);
  assert.equal(new Set(ids([...theory, ...clinical])).size, 130);
  assert.deepEqual(ids([...theory, ...clinical]).sort(), ids(examTestQuestions(exam, 1)).sort());
  assert.throws(() => examTestQuestions(exam, 7), /between 1 and 6/);
});

test('Kentucky uses separate untimed Life and Health papers', () => {
  const { getExamVariant, statePaperAt } = require('../lib/exams.ts');
  const { routesForExam } = require('../lib/examRoutes.ts');
  const exam = getExamVariant('insurance', 'KY');
  const routes = routesForExam(exam);
  assert.equal(exam.passPct, 70);
  const papers = ['Life Agent', 'Health Agent'].map((label, i) => {
    const n = 5 + i;
    const paper = statePaperAt(exam, n);
    assert.equal(paper.label, label);
    assert.equal(paper.minutes, null);
    const questions = examTestQuestions(exam, n);
    assert.equal(examTestLength(exam, n), 50);
    assert.equal(questions.length, 50);
    assert.equal(questions.filter(q => stateItem(q, 'KY')).length, [3, 4][i]);
    assert.equal(routes.stateTestLabel(exam.idBase + n), label);
    assert.equal(routes.results(exam.idBase + n), exam.slug + '/test/' + n + '/results');
    assert.ok(questions.every(q => exam.categoryLabels[q.category]?.trim()));
    return questions;
  });
  assert.deepEqual(ids(papers.flat()).sort(), ids(examTestQuestions(exam, 1)).sort());
});

test('Pennsylvania Manicurist uses its own outline and 10 law questions', () => {
  const { getExamVariant } = require('../lib/exams.ts');
  const exam = getExamVariant('nailtech', 'PA');
  assert.equal(exam.slug, '/nail-technician/pa');
  assert.equal(exam.passPct, null);
  const bank = examTestQuestions(exam, 1);
  assert.equal(bank.length, 60);
  assert.equal(bank.filter(q => q.category === 'paNailLaw').length, 10);
  assert.ok(bank.every(q => exam.categoryLabels[q.category]?.trim()));
});

test('a grown state bank is larger than its full exam, so Premium steps add questions the free full exam lacks', () => {
  const { getExamVariants, examDashboardTestIds } = require('../lib/exams.ts');
  const { lockedTestIds } = require('../lib/examLocks.ts');
  for (const exam of ['titleagent', 'adjuster'].flatMap((family) => getExamVariants(family))) {
    assert.ok(exam.stateBank, exam.id);
    if (exam.variantOf !== 'titleagent') assert.equal(Object.values(exam.stateBank).reduce((a, b) => a + b, 0), 200, exam.id);
    const full = new Set(ids(examTestQuestions(exam, 1)));
    assert.equal(full.size, exam.questionsPerTest, exam.id);
    // The full-length form keeps the questions it launched with; added ones have an X segment.
    assert.ok([...full].every((id) => !/-X[A-Z]+-/.test(id)), exam.id);
    const locked = lockedTestIds(exam);
    assert.equal(locked.length, 2, exam.id);
    assert.ok(locked.every((id) => examDashboardTestIds(exam).includes(id)));
    for (const id of locked) {
      const added = examTestQuestions(exam, id - exam.idBase).filter((q) => !full.has(q.questionId));
      assert.ok(added.length >= 20, `${exam.id} test ${id - exam.idBase}: ${added.length} questions outside the full exam`);
    }
  }
});

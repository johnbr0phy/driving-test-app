// State banks filled from the family's national bank, or from sibling state banks, by ID (lib/stateUniversal.ts). What every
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
const lists = readdirSync(join(root, 'data/universal')).filter((name) => name.endsWith('.json')).map((name) => name.replace('.json', ''));
const filled = EXAM_VARIANTS.filter((e) => lists.includes(e.id));
const listOf = (exam) => json(`data/universal/${exam.id}.json`);
const prefixesOf = (exam) => ({ state: exam.questionIdPrefix, national: getExamById(exam.variantOf).questionIdPrefix });
const ownRows = (exam) => json(`data/${STATE_FAMILY_REGISTRY.find((f) => f.id === exam.variantOf).bankStem}-${exam.jurisdiction.code.toLowerCase()}-questions.json`);
/** Not in the state's own file. Its copied rows (title agent) carry the X too, so the ID alone cannot tell. */
const isListed = (exam) => {
  const own = new Set(ids(ownRows(exam)));
  return (q) => !own.has(q.questionId);
};

const BEAUTY = ['cosmetology', 'esthetician', 'nailtech', 'barber'];
// Title agent states list real estate broker questions, and not the other way round.
const related = (a, b) => a === b || (BEAUTY.includes(a) && BEAUTY.includes(b)) || (a === 'titleagent' && b === 'realestatebroker');

test('every list belongs to a state version with a larger bank, and brings it to 200', () => {
  assert.ok(filled.length > 0);
  assert.deepEqual(lists.sort(), filled.map((e) => e.id).sort());
  for (const exam of filled) {
    assert.equal(stateBankTotal(exam), 200, exam.id);
    assert.equal(new Set(ids(getExamQuestions(exam.id))).size, 200, exam.id);
    const listed = getExamQuestions(exam.id).filter(isListed(exam));
    const own = ownRows(exam);
    for (const [category, n] of Object.entries(exam.stateBank)) {
      const added = listOf(exam).categories[category]?.length ?? 0;
      // The state's own file fills the full-length form and may hold more of its own questions (contractor).
      const mine = own.filter((q) => q.category === category).length;
      assert.ok(mine >= exam.blueprint[category], `${exam.id}: ${category}`);
      assert.equal(n, mine + added, `${exam.id}: ${category}`);
      assert.equal(listed.filter((q) => q.category === category).length, added, `${exam.id}: ${category}`);
    }
  }
});

test('listed questions show the text of the bank they come from and never repeat one the state bank adapted', () => {
  for (const exam of filled) {
    const source = new Map([listOf(exam).bank].flat().flatMap(json).map((q) => [q.questionId, q]));
    const bank = getExamQuestions(exam.id);
    for (const q of bank.filter(isListed(exam))) {
      const home = source.get(q.sourceQuestionId);
      for (const field of ['question', 'optionA', 'optionB', 'optionC', 'optionD', 'correctAnswer', 'explanation']) assert.equal(q[field], home[field], q.questionId);
      assert.equal(q.state, exam.jurisdiction.code);
      assert.ok(exam.categoryLabels[q.category], q.questionId);
      assert.equal(nationalQuestionId(q.questionId, prefixesOf(exam)), q.sourceQuestionId);
    }
    // A sibling's question can adapt a national one too, so compare what each rests on.
    const listed = bank.filter(isListed(exam)).map((q) => source.get(q.sourceQuestionId).sourceQuestionId || q.sourceQuestionId);
    // Two of a state's own questions may name one national question they both came from.
    const own = new Set(bank.filter((q) => !isListed(exam)(q)).map((q) => q.sourceQuestionId));
    assert.equal(new Set(listed).size, listed.length, `${exam.id}: a question is listed twice`);
    assert.deepEqual(listed.filter((id) => own.has(id)), [], `${exam.id}: a listed question is in the state's own bank`);
    assert.equal(new Set(bank.map((q) => q.question)).size, bank.length, `${exam.id}: two questions read the same`);
  }
});

test('listed IDs sort after every original ID, so the full-length exam people took keeps its questions', () => {
  for (const exam of filled) {
    const own = ownRows(exam);
    assert.ok(own.length >= exam.questionsPerTest, exam.id);
    assert.deepEqual(ids(getExamQuestions(exam.id).filter(isListed(exam)).map((q) => ({ questionId: q.sourceQuestionId }))), Object.values(listOf(exam).categories).flat().sort(), exam.id);
    const listed = getExamQuestions(exam.id).filter(isListed(exam));
    // A copied row that names its origin (title agent) carries the X as well: it only has to stay out of the form, checked below.
    const mark = `${prefixesOf(exam).state}X`;
    const copied = own.filter((o) => o.questionId.startsWith(mark) && o.sourceQuestionId && o.sourceQuestionId !== o.questionId);
    assert.ok(!own.slice(0, exam.questionsPerTest).some((o) => copied.includes(o)), `${exam.id}: a copied row is in the form`);
    for (const q of listed) {
      for (const o of own) if (!copied.includes(o) && o.category === q.category) assert.ok(o.questionId.localeCompare(q.questionId) < 0, `${q.questionId} sorts before ${o.questionId}`);
    }
    // The form exactly as the state's own file alone makes it: same questions, same order. The file lists the
    // form's questions first, so one of its own added later that sorted among them would change the form.
    const first = own.slice(0, exam.questionsPerTest);
    for (const [category, n] of Object.entries(exam.blueprint)) assert.equal(first.filter((q) => q.category === category).length, n, `${exam.id}: ${category}`);
    const form = Object.keys(exam.blueprint).flatMap((category) =>
      first.filter((q) => q.category === category).map((q) => q.questionId).sort((a, b) => a.localeCompare(b)));
    assert.deepEqual(examTestQuestions(exam, 1).map((q) => q.questionId), form, exam.id);
    assert.equal(examTestLength(exam, 1), exam.questionsPerTest);
    // No test was added: the full-length exam, three short tests and any separate papers keep their store IDs and names.
    const papers = (exam.statePapers ?? []).map((_, i) => 5 + i);
    assert.equal(examTestTotal(exam), 4 + papers.length, exam.id);
    assert.deepEqual(examDashboardTestIds(exam), [2, 3, 4, ...papers, 1].map((n) => exam.idBase + n), exam.id);
    assert.equal(new Set(examDashboardTestIds(exam).map(routesForExam(exam).stateTestLabel)).size, 4 + papers.length, exam.id);
  }
});

test('every question is in one training set of the promised size, and the free tests stay free', () => {
  for (const exam of filled) {
    const sets = exam.trainingSets.map((set) => getExamTrainingSetQuestions(exam, set.setNumber));
    sets.forEach((questions, i) => assert.equal(questions.length, exam.trainingSets[i].size, `${exam.id} set ${i + 1}`));
    assert.deepEqual(ids(sets.flat()), ids(getExamQuestions(exam.id)));
    assert.ok(examSteps(exam).length >= 8, exam.id);
    // Papers lengthen the dashboard, so its last half starts a test later.
    const papers = (exam.statePapers ?? []).map((_, i) => 5 + i);
    assert.deepEqual(lockedTestIds(exam), (papers.length ? [4, ...papers] : [3, 4]).map((n) => exam.idBase + n), exam.id);
  }
});

test('a list over sibling banks loads only the rows it needs, and its IDs lead back to the right state', () => {
  const siblingLists = filled.filter((exam) => Array.isArray(listOf(exam).bank));
  assert.ok(siblingLists.length > 0);
  for (const family of new Set(siblingLists.map((exam) => exam.variantOf))) {
    const states = siblingLists.filter((exam) => exam.variantOf === family);
    const stem = STATE_FAMILY_REGISTRY.find((f) => f.id === family).bankStem;
    const used = new Set(states.flatMap((exam) => Object.values(listOf(exam).categories).flat()));
    assert.deepEqual(ids(json(`data/universal/shared/${stem}-questions.json`)), [...used].sort(), family);
    for (const exam of states) {
      const listed = getExamQuestions(exam.id).filter(isListed(exam));
      const siblings = EXAM_VARIANTS.filter((v) => related(family, v.variantOf) && v.id !== exam.id);
      for (const q of listed) {
        const home = siblings.filter((v) => q.sourceQuestionId.startsWith(v.questionIdPrefix));
        // A list over several banks may name the family's national bank as one of them.
        const national = `data/${stem}-questions.json`;
        if (!home.length && listOf(exam).bank.includes(national)) {
          assert.ok(json(national).some((row) => row.questionId === q.sourceQuestionId), q.questionId);
          assert.equal(q.questionId, `${exam.questionIdPrefix}X${q.sourceQuestionId.slice(getExamById(family).questionIdPrefix.length)}`);
          continue;
        }
        assert.equal(home.length, 1, q.questionId);
        assert.ok(ownRows(home[0]).some((row) => row.questionId === q.sourceQuestionId), q.questionId);
        // A sibling's ID keeps its state code, another family's its whole ID.
        const kept = home[0].variantOf === family ? `${home[0].jurisdiction.code}-` : home[0].questionIdPrefix;
        assert.ok(q.questionId.startsWith(`${exam.questionIdPrefix}X${kept}`), q.questionId);
      }
    }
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
  // From sibling banks: the ID keeps the sibling's state, and two adaptations of one national question never meet.
  const prefixes = { state: 'TPA-', national: 'NATIONAL-' };
  const rows = [q('TGA-A-001', 'NATIONAL-A-001'), q('TVA-A-004', 'NATIONAL-A-001'), q('TVA-A-005', 'TVA-A-005')];
  const from = (list, own = []) => withUniversal(own, rows, { exam: 't', bank: ['ga', 'va'], categories: { a: list }, review: null }, 'PA', prefixes);
  assert.deepEqual(from(['TGA-A-001', 'TVA-A-005']).map((r) => [r.questionId, r.sourceQuestionId]), [['TPA-XGA-A-001', 'TGA-A-001'], ['TPA-XVA-A-005', 'TVA-A-005']]);
  assert.equal(nationalQuestionId('TPA-XGA-A-001', prefixes), 'TGA-A-001');
  assert.equal(nationalQuestionId('TPA-XA-001', prefixes), 'NATIONAL-A-001');
  assert.equal(nationalQuestionId('TPA-A-001', prefixes), null);
  assert.throws(() => from(['TGA-A-001', 'TVA-A-004']), /listed twice/);
  assert.throws(() => from(['TGA-A-001'], [q('TPA-A-009', 'NATIONAL-A-001')]), /already in the state bank/);
  assert.throws(() => from(['TGA-A-001'], [q('TPA-XZ-001', 'TPA-XZ-001')]), /must sort after/);
  assert.equal(from(['TGA-A-001'], [q('TPA-XZ-001', 'NATIONAL-Z-001')]).length, 2);
  // From sibling banks and the national one together: a national question and a sibling's adaptation of it never meet.
  const both = (list) => withUniversal([], [...rows, q('NATIONAL-A-001'), q('NATIONAL-A-002')], { exam: 't', bank: ['national', 'ga', 'va'], categories: { a: list }, review: null }, 'PA', prefixes);
  assert.deepEqual(both(['NATIONAL-A-002', 'TGA-A-001']).map((r) => r.questionId), ['TPA-XA-002', 'TPA-XGA-A-001']);
  assert.throws(() => both(['TGA-A-001', 'NATIONAL-A-001']), /listed twice/);
  // From a related family's banks: the ID keeps the whole home ID.
  const beauty = { state: 'NAILTX-', national: 'NAIL-' };
  const mixed = withUniversal([], [q('NAILAL-INF-002', 'NAILAL-INF-002'), q('COSMOAL-INF-002', 'COSMOAL-INF-002')], { exam: 't', bank: ['a', 'b'], categories: { a: ['COSMOAL-INF-002', 'NAILAL-INF-002'] }, review: null }, 'TX', beauty);
  assert.deepEqual(mixed.map((r) => r.questionId), ['NAILTX-XCOSMOAL-INF-002', 'NAILTX-XAL-INF-002']);
  assert.deepEqual(mixed.map((r) => nationalQuestionId(r.questionId, beauty)), ['COSMOAL-INF-002', 'NAILAL-INF-002']);
  const row = json('lib/stateVariantSpecs.json').pesticide.find((r) => r.code === 'PA');
  assert.throws(() => stateVariantFromSpec('pesticide', { ...row, bank: { ...row.bank, nope: 3 } }), /bank must hold/);
});

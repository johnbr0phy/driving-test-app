// Every state version is a row in lib/stateVariantSpecs.json that stateVariantFromSpec
// (lib/exams.ts) turns into its ExamConfig, and every state bank has its own
// on-demand module.
const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
require('tsx/cjs');

const { ALL_EXAMS, EXAM_VARIANTS, stateVariantFromSpec } = require('../lib/exams.ts');
const { withoutHiddenSpanish } = require('../lib/hiddenSpanish.ts');
const root = join(__dirname, '..');
const plain = (value) => JSON.parse(JSON.stringify(value));

const specFile = JSON.parse(readFileSync(join(root, 'lib/stateVariantSpecs.json'), 'utf8'));
const families = Object.keys(specFile).filter((k) => !k.startsWith('_'));
const rows = families.flatMap((family) => specFile[family].map((row) => ({ family, row, id: `${family}-${row.code.toLowerCase()}` })));
const rowFor = (id) => rows.find((r) => r.id === id).row;

// Every field the template reads. A misspelt field would be ignored silently, so it is refused here.
const NATIONAL_PLUS_STATE_FIELDS = ['code', 'name', 'idBase', 'examLabel', 'fullName', 'total', 'general', 'passPct', 'passIsTarget', 'blueprint', 'bank', 'statePapers', 'categoryLabels', 'vendor', 'sourceLine', 'passLine', 'trainingCovers', 'setNames', 'partNames', 'setCategories', 'generalWord', 'heroLead', 'testsHeading', 'note'];
const STATE_ONLY_FIELDS = ['code', 'name', 'idBase', 'examLabel', 'fullName', 'questionIdPrefix', 'testCount', 'questionsPerTest', 'passPct', 'passIsTarget', 'blueprint', 'categoryLabels', 'sets', 'trainingSub', 'testsHeading', 'heroLead', 'heroDone', 'sourceLine', 'stateQuestions', 'note'];
const STATE_ONLY = new Set(['notary']);

test('every state version is built from one row, and every row is a state version', () => {
  assert.deepEqual(EXAM_VARIANTS.map((e) => e.id).sort(), rows.map((r) => r.id).sort());
  for (const { family, row, id } of rows) {
    const exam = EXAM_VARIANTS.find((e) => e.id === id);
    assert.equal(exam.variantOf, family, id);
    assert.deepEqual(plain(withoutHiddenSpanish(stateVariantFromSpec(family, row))), plain(exam), id);
  }
});

test('the first 48 state versions keep the order they had as hand-written configs', () => {
  assert.equal(specFile._order.length, 48);
  assert.deepEqual(EXAM_VARIANTS.slice(0, 48).map((e) => e.id), specFile._order);
  for (const id of specFile._order) assert.ok(rows.some((r) => r.id === id), `${id} in _order has no row`);
  assert.deepEqual(specFile._order.slice(0, 6), ['realestate-ca', 'realestate-nj', 'realestate-tx', 'realestate-fl', 'realestate-ny', 'insurance-tx']);
});

test('rows use only the fields the template reads', () => {
  for (const { family, row, id } of rows) {
    const allowed = STATE_ONLY.has(family) ? STATE_ONLY_FIELDS : NATIONAL_PLUS_STATE_FIELDS;
    for (const key of Object.keys(row)) assert.ok(allowed.includes(key), `${id}: unknown field "${key}"`);
  }
});

test('separate state papers must partition the blueprint with nonempty labels and valid timers', () => {
  const row = rowFor('cosmetology-fl');
  const [first, second] = row.statePapers;
  const invalid = (papers) => assert.throws(
    () => stateVariantFromSpec('cosmetology', { ...row, statePapers: papers }),
    /invalid state paper allocation/
  );
  invalid([first]);
  invalid([{ ...first, categories: first.categories.slice(1) }, second]);
  invalid([first, { ...second, categories: [...second.categories, first.categories[0]] }]);
  invalid([first, { ...second, minutes: 0 }]);
  invalid([first, { ...second, minutes: undefined }]);
  const untimed = stateVariantFromSpec('cosmetology', { ...row, statePapers: [first, { ...second, minutes: null }] });
  assert.equal(untimed.statePapers[1].minutes, null);
  assert.throws(() => stateVariantFromSpec('cosmetology', { ...row, categoryLabels: {} }), /missing state category label/);
  invalid([first, { ...second, label: ' ' }]);
});

test('a state-only row must cover its blueprint with its sets', () => {
  const row = rowFor('notary-ca');
  assert.throws(() => stateVariantFromSpec('notary', { ...row, questionsPerTest: row.questionsPerTest + 1 }), /blueprint sums/);
  assert.throws(() => stateVariantFromSpec('notary', { ...row, sets: row.sets.slice(1) }), /sets must cover/);
});

test('a row whose blueprint does not add up to its total is refused', () => {
  const row = rowFor('insurance-va');
  assert.throws(() => stateVariantFromSpec('insurance', { ...row, total: row.total + 1 }), /blueprint sums/);
});

test('a bank larger than the form covers the same categories and never fewer questions', () => {
  const row = rowFor('titleagent-nc');
  const exam = stateVariantFromSpec('titleagent', row);
  assert.equal(exam.questionsPerTest, row.total);
  assert.equal(exam.trainingSets.reduce((n, set) => n + set.size, 0), Object.values(row.bank).reduce((a, b) => a + b, 0));
  const [first] = Object.keys(row.blueprint);
  assert.throws(() => stateVariantFromSpec('titleagent', { ...row, bank: { ...row.bank, [first]: row.blueprint[first] - 1 } }), /bank must hold/);
  const { [first]: _, ...missing } = row.bank;
  assert.throws(() => stateVariantFromSpec('titleagent', { ...row, bank: missing }), /bank must hold/);
});

test('spec rows are unique per state and their ID blocks are free', () => {
  const specs = JSON.parse(readFileSync(join(root, 'lib/stateVariantSpecs.json'), 'utf8'));
  const ids = new Set();
  for (const [family, rows] of Object.entries(specs)) {
    if (family.startsWith('_') || !Array.isArray(rows)) continue;
    for (const row of rows) {
      const id = `${family}-${row.code.toLowerCase()}`;
      assert.ok(!ids.has(id), `${id} listed twice`);
      ids.add(id);
      assert.equal(EXAM_VARIANTS.filter((e) => e.id === id).length, 1, `${id}: one state version`);
      assert.equal(row.idBase % 50, 0, `${id}: idBase is a 50-wide block`);
    }
  }
  // No two exams may share a 50-wide block (tests and sets are idBase+1..).
  const blocks = new Map();
  for (const e of ALL_EXAMS) {
    if (!e.variantOf) continue;
    const block = Math.floor(e.idBase / 50);
    assert.ok(!blocks.has(block), `${e.id} shares ID block ${e.idBase} with ${blocks.get(block)}`);
    blocks.set(block, e.id);
  }
});

test('every state version has its own bank module, and the family modules list them all', () => {
  execFileSync('npx', ['tsx', 'scripts/build-state-bank-modules.ts', '--check'], { cwd: root, stdio: 'pipe' });
});

test('state app pages load one state bank on demand, never a whole family', () => {
  const pages = ['dashboard/page.tsx', 'drill/page.tsx', 'stats/page.tsx', 'test/[id]/page.tsx', 'test/[id]/results/page.tsx', 'practice/[n]/page.tsx'];
  const { STATE_FAMILIES } = require('../lib/stateFamilies.ts');
  const { getExamById } = require('../lib/exams.ts');
  for (const id of STATE_FAMILIES) {
    const slug = getExamById(id).slug.slice(1);
    for (const page of pages) {
      const text = readFileSync(join(root, 'app', slug, '[state]', page), 'utf8');
      assert.ok(!/lib\/banks\//.test(text), `${slug}/[state]/${page} imports a bank module`);
      assert.match(text, /StateVariantPage/, `${slug}/[state]/${page}`);
    }
  }
});

test('a state bank module registers that state and the loader points at the states folder', () => {
  // The loader's import() is resolved by the bundler, so load the module it names directly.
  require('../lib/banks/states/pnc-va.ts');
  const { getExamQuestions } = require('../lib/examData.ts');
  const exam = EXAM_VARIANTS.find((e) => e.id === 'pnc-va');
  const bank = getExamQuestions('pnc-va');
  assert.equal(bank.length, exam.questionsPerTest);
  assert.ok(bank.every((q) => q.questionId.startsWith(exam.questionIdPrefix)));
  assert.match(readFileSync(join(root, 'lib/stateBankLoader.ts'), 'utf8'), /import\(`\.\/banks\/states\/\$\{variantId\}`\)/);
});

test('notary practice targets are labelled consistently on the dashboard and landing', () => {
  for (const row of specFile.notary) {
    assert.equal(Boolean(row.passIsTarget), /\btarget\b/i.test(row.testsHeading), row.code);
  }
});

test('a practice-target pass line is a number and the state has official facts saying why', () => {
  const facts = JSON.parse(readFileSync(join(root, 'lib/stateExamFacts.json'), 'utf8'));
  for (const { row, id } of rows.filter((r) => r.row.passIsTarget !== undefined)) {
    assert.equal(row.passIsTarget, true, `${id}: passIsTarget is only ever true`);
    assert.equal(typeof row.passPct, 'number', `${id}: a practice target needs a number`);
    assert.ok(facts[id], `${id}: no official facts to show the missing pass mark`);
    assert.equal(EXAM_VARIANTS.find((e) => e.id === id).passIsTarget, true, id);
  }
});

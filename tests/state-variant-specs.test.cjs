// State versions built from data (lib/stateVariantSpecs.json, stateVariantFromSpec
// in lib/exams.ts) must come out the same as the hand-written ones, and every
// state bank must have its own on-demand module.
const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
require('tsx/cjs');

const { ALL_EXAMS, EXAM_VARIANTS, stateVariantFromSpec } = require('../lib/exams.ts');
const root = join(__dirname, '..');
const plain = (value) => JSON.parse(JSON.stringify(value));

/** The spec row that describes a hand-written state version of a national plus state family. */
function specOf(e) {
  const general = e.copy.testsHeading.match(/questions, (\d+) (?:general|national)/);
  const covers = e.copy.trainingSub.match(new RegExp(`for ${e.jurisdiction.name}, (.*)\\. Missed`));
  const standard = new RegExp(`^(general|national) topics and ${e.jurisdiction.name} law$`);
  const spec = {
    code: e.jurisdiction.code,
    name: e.jurisdiction.name,
    idBase: e.idBase,
    examLabel: e.examLabel,
    fullName: e.fullName,
    total: e.questionsPerTest,
    general: general ? Number(general[1]) : 0,
    passPct: e.passPct,
    blueprint: e.blueprint,
    vendor: (e.copy.heroSubs[4].match(/schedule your (.*) exam\./) || [])[1],
    sourceLine: e.copy.sourceLine,
    passLine: e.copy.heroSubs[3].replace('Review your mistakes, then retake the test. ', ''),
    trainingCovers: covers && !standard.test(covers[1]) ? covers[1] : undefined,
    setNames: Object.fromEntries(e.trainingSets.map((s) => [s.setNumber, s.name])),
    partNames: Object.fromEntries(e.trainingSets.filter((s) => s.partNames).map((s) => [s.setNumber, s.partNames])),
  };
  // The optional fields, only where the template's default text or grouping differs.
  const plainBuilt = stateVariantFromSpec(e.variantOf, spec);
  if (/ general and /.test(e.copy.testsHeading) !== / general and /.test(plainBuilt.copy.testsHeading) && general) {
    spec.generalWord = / general and /.test(e.copy.testsHeading) ? 'General' : 'National';
  }
  const built = stateVariantFromSpec(e.variantOf, spec);
  const setCategories = Object.fromEntries(e.trainingSets
    .filter((s, i) => JSON.stringify(s.categories) !== JSON.stringify(built.trainingSets[i].categories))
    .map((s) => [s.setNumber, s.categories]));
  if (Object.keys(setCategories).length) spec.setCategories = setCategories;
  if (e.copy.heroSubs[0] !== built.copy.heroSubs[0]) spec.heroLead = e.copy.heroSubs[0];
  if (e.copy.testsHeading !== built.copy.testsHeading) spec.testsHeading = e.copy.testsHeading;
  return spec;
}

/** The spec row that describes a hand-written state version of a state-only family (notary). */
function stateOnlySpecOf(e) {
  return {
    code: e.jurisdiction.code,
    name: e.jurisdiction.name,
    idBase: e.idBase,
    examLabel: e.examLabel,
    fullName: e.fullName,
    questionIdPrefix: e.questionIdPrefix,
    testCount: e.testCount,
    questionsPerTest: e.questionsPerTest,
    passPct: e.passPct,
    blueprint: e.blueprint,
    categoryLabels: e.categoryLabels,
    sets: e.trainingSets.map((s) => ({ name: s.name, categories: s.categories })),
    trainingSub: e.copy.trainingSub,
    testsHeading: e.copy.testsHeading,
    heroDone: e.copy.heroSubs[4],
    sourceLine: e.copy.sourceLine,
  };
}

const STATE_ONLY = new Set(['notary']);
const rowOf = (e) => (STATE_ONLY.has(e.variantOf) ? stateOnlySpecOf(e) : specOf(e));

test('the spec template rebuilds every hand-written state version exactly', () => {
  assert.equal(EXAM_VARIANTS.length >= 48, true);
  for (const exam of EXAM_VARIANTS) {
    assert.deepEqual(plain(stateVariantFromSpec(exam.variantOf, rowOf(exam))), plain(exam), exam.id);
  }
});

test('only the states whose outline or copy differs need the optional fields', () => {
  const optional = ['setCategories', 'generalWord', 'heroLead', 'testsHeading'];
  const uses = EXAM_VARIANTS.filter((e) => !STATE_ONLY.has(e.variantOf))
    .filter((e) => optional.some((k) => k in specOf(e))).map((e) => e.id).sort();
  assert.deepEqual(uses, ['insurance-ca', 'insurance-fl', 'pnc-ca', 'pnc-fl', 'realestate-ca', 'realestate-co', 'realestate-fl', 'realestate-nj', 'realestate-ny']);
});

test('a state-only spec must cover its blueprint with its sets', () => {
  const exam = EXAM_VARIANTS.find((e) => e.id === 'notary-ca');
  const row = stateOnlySpecOf(exam);
  assert.throws(() => stateVariantFromSpec('notary', { ...row, questionsPerTest: 51 }), /blueprint sums/);
  assert.throws(() => stateVariantFromSpec('notary', { ...row, sets: row.sets.slice(1) }), /sets must cover/);
});

test('a spec whose blueprint does not add up to its total is refused', () => {
  const exam = EXAM_VARIANTS.find((e) => e.id === 'insurance-va');
  assert.throws(() => stateVariantFromSpec('insurance', { ...specOf(exam), total: exam.questionsPerTest + 1 }), /blueprint sums/);
});

test('spec rows are unique per state and their ID blocks are free', () => {
  const specs = JSON.parse(readFileSync(join(root, 'lib/stateVariantSpecs.json'), 'utf8'));
  const ids = new Set();
  for (const [family, rows] of Object.entries(specs)) {
    if (!Array.isArray(rows)) continue;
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
  for (const slug of ['real-estate', 'life-health-insurance', 'property-casualty-insurance', 'notary']) {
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

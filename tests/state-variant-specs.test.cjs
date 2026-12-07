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

/** The spec row that describes a hand-written state version. */
function specOf(e) {
  const general = e.copy.testsHeading.match(/questions, (\d+) (?:general|national)/);
  const covers = e.copy.trainingSub.match(new RegExp(`for ${e.jurisdiction.name}, (.*)\\. Missed`));
  const standard = new RegExp(`^(general|national) topics and ${e.jurisdiction.name} law$`);
  return {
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
}

test('the spec template rebuilds the hand-written state versions exactly', () => {
  for (const id of ['insurance-va', 'insurance-nc', 'insurance-wa', 'pnc-wa', 'pnc-il', 'realestate-tn', 'realestate-mo', 'realestate-la']) {
    const exam = EXAM_VARIANTS.find((e) => e.id === id);
    assert.deepEqual(plain(stateVariantFromSpec(exam.variantOf, specOf(exam))), plain(exam), id);
  }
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

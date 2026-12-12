// lib/stateFamilies.ts is the one list of state families. Everything else that
// knows the families (landings, search, bank modules, row templates, routes,
// the bank builder) must agree with it.
const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { existsSync, readFileSync } = require('node:fs');
const { join } = require('node:path');
require('tsx/cjs');

const root = join(__dirname, '..');
const { STATE_FAMILY_REGISTRY, STATE_FAMILIES } = require('../lib/stateFamilies.ts');
const { EXAM_VARIANTS, getExamById, stateTemplateOf } = require('../lib/exams.ts');
const { FAMILY_TERMS, STATE_ONLY_FAMILIES } = require('../lib/stateLandings.ts');

// The app pages of a state version: path under app/<slug>/[state]/ -> StateVariantPage kind.
const ROUTES = {
  'dashboard/page.tsx': 'dashboard',
  'drill/page.tsx': 'drill',
  'practice/[n]/page.tsx': 'practice',
  'stats/page.tsx': 'stats',
  'test/[id]/page.tsx': 'test',
  'test/[id]/results/page.tsx': 'results',
};

test('every family is a national exam, and every state version belongs to a listed family', () => {
  assert.deepEqual([...STATE_FAMILIES], STATE_FAMILY_REGISTRY.map((f) => f.id));
  assert.equal(new Set(STATE_FAMILIES).size, STATE_FAMILIES.length);
  for (const f of STATE_FAMILY_REGISTRY) {
    const exam = getExamById(f.id);
    assert.ok(exam, `${f.id}: no exam with that id`);
    assert.equal(exam.variantOf, undefined, `${f.id}: a family must be the national exam, not a state version`);
  }
  for (const v of EXAM_VARIANTS) assert.ok(STATE_FAMILIES.includes(v.variantOf), `${v.id}: family ${v.variantOf} is not in lib/stateFamilies.ts`);
});

test('landings read the registry (search and bank modules build their lists from it directly)', () => {
  for (const f of STATE_FAMILY_REGISTRY) {
    assert.deepEqual(FAMILY_TERMS[f.id], f.terms, f.id);
    assert.equal(STATE_ONLY_FAMILIES.has(f.id), f.stateOnly, f.id);
  }
});

test('every family has a row template of its kind, on its own slug', () => {
  for (const f of STATE_FAMILY_REGISTRY) {
    const t = stateTemplateOf(f.id);
    assert.ok(t, `${f.id}: no row template in lib/exams.ts`);
    assert.equal(t.stateOnly, f.stateOnly, `${f.id}: template kind`);
    assert.equal(t.slugBase, getExamById(f.id).slug, `${f.id}: template slug`);
  }
});

test('every family has its state app routes and its state landing route', () => {
  for (const f of STATE_FAMILY_REGISTRY) {
    const exam = getExamById(f.id);
    const dir = join(root, 'app', exam.slug, '[state]');
    for (const [file, kind] of Object.entries(ROUTES)) {
      const path = join(dir, file);
      assert.ok(existsSync(path), `${f.id}: missing app${exam.slug}/[state]/${file}`);
      assert.match(readFileSync(path, 'utf8'), new RegExp(`<StateVariantPage family="${f.id}" kind="${kind}" />`), `${f.id}: ${file}`);
    }
    const index = readFileSync(join(dir, 'page.tsx'), 'utf8');
    assert.ok(index.includes(`permanentRedirect(\`${exam.slug}/\${encodeURIComponent(state)}/dashboard\`)`), `${f.id}: [state]/page.tsx redirects to the dashboard`);
    const landing = join(root, 'app', exam.landingPath, '[state]', 'page.tsx');
    assert.ok(existsSync(landing), `${f.id}: missing app${exam.landingPath}/[state]/page.tsx`);
    const text = readFileSync(landing, 'utf8');
    assert.ok(text.includes(`import "@/lib/banks/${f.bankModule}";`), `${f.id}: landing imports its bank module`);
    assert.ok(text.includes(`stateLandingParams("${f.id}")`), `${f.id}: landing params`);
    assert.ok(text.includes(`stateVariantBySlug("${f.id}"`), `${f.id}: landing lookup`);
  }
});

test('the bank builder uses the same bank stems', () => {
  const out = execFileSync('python3', ['-I', '-c', "import json,runpy; print(json.dumps(runpy.run_path('tools/statefamily/build.py')['FAMILIES']))"], { cwd: root, encoding: 'utf8' });
  const built = JSON.parse(out);
  for (const [id, fam] of Object.entries(built)) {
    const entry = STATE_FAMILY_REGISTRY.find((f) => f.id === id);
    assert.ok(entry, `tools/statefamily/build.py builds ${id}, which is not in lib/stateFamilies.ts`);
    assert.equal(fam.stem, entry.bankStem, id);
  }
});

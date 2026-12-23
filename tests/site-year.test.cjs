// The year in titles, headings and keywords lives in lib/siteYear.ts, so the
// December change is one line and an exam can be held back or run ahead.
require('tsx/cjs');
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.join(__dirname, '..');
const { SITE_YEAR, EXAM_YEARS, examYear, withExamYear } = require('../lib/siteYear.ts');

test('no landing types the year in its title, h1 or keywords', () => {
  const run = spawnSync('python3', ['scripts/site-year.py', '--check'], { cwd: root, encoding: 'utf8' });
  assert.equal(run.status, 0, run.stdout + run.stderr);
});

test('the state templates read the year from the setting', () => {
  const files = ['app/[slug]/page.tsx', 'app/es/[slug]/page.tsx', 'app/vi/[slug]/page.tsx', 'app/ko/[slug]/page.tsx',
    'app/zh/[slug]/page.tsx', 'components/exam/StateExamLanding.tsx', 'lib/stateSpanishLanding.ts', 'data/stateLandingData.ts'];
  for (const file of files) {
    const src = fs.readFileSync(path.join(root, file), 'utf8');
    assert.match(src, /examYear\(/, file);
    const typed = src.split('\n').filter((l) => /\b(title|metaTitle|h1)\b\s*[:=?].*\b20[2-3]\d\b/i.test(l));
    assert.deepEqual(typed, [], file);
  }
});

test('every exam id given to the year setting is real', () => {
  const { getExamById } = require('../lib/exams.ts');
  const { EXAMS_V2 } = require('../lib/v2/registry.ts');
  const { states } = require('../data/states.ts');
  const ids = new Set([...EXAMS_V2.map((e) => e.id), 'dmv', ...states.map((s) => `dmv-${s.code.toLowerCase()}`)]);
  const known = (id) => ids.has(id) || Boolean(getExamById(id));
  // A page with the wrong id would ignore its own entry in EXAM_YEARS.
  const pages = fs.readdirSync(path.join(root, 'app'), { recursive: true }).filter((f) => f.endsWith('page.tsx'));
  const used = pages.flatMap((f) => [...fs.readFileSync(path.join(root, 'app', f), 'utf8').matchAll(/examYear\("([^"]+)"\)/g)].map((m) => [f, m[1]]));
  assert.ok(used.length > 700, `only ${used.length} pages checked`);
  assert.deepEqual(used.filter(([, id]) => !known(id)), []);
  for (const [id, year] of Object.entries(EXAM_YEARS)) {
    assert.ok(known(id), `${id} is not an exam`);
    assert.ok(Math.abs(year - SITE_YEAR) <= 1, `${id} shows ${year}, more than a year from ${SITE_YEAR}`);
  }
});

test('landing JSON gets its year filled at every depth', () => {
  const filled = withExamYear({ h1: 'Test {year}', faqs: [{ q: '{year}?' }] }, 'cna');
  assert.deepEqual(filled, { h1: `Test ${examYear('cna')}`, faqs: [{ q: `${examYear('cna')}?` }] });
});

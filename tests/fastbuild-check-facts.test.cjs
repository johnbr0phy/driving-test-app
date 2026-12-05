// The fast build's fact sheet gate (tools/fastbuild/check_facts.py). Dec 4 2026: banks failed
// review because keys were common sense, then fixes swapped them for trivia (regulation
// numbers, course codes, study statistics). The fact sheet is written and checked before any
// question, and every question's source tag must point at one of its facts.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const root = path.resolve(__dirname, '..');

function sheet(dir, facts, keysources) {
  const spec = {
    id: 'demo',
    categories: [{ key: 'demoA', label: 'A', perTest: 5, segment: 'AAA' }],
  };
  fs.writeFileSync(path.join(dir, 'spec.json'), JSON.stringify(spec));
  const rows = facts.map(f => `    (${f.map(x => JSON.stringify(x)).join(', ')}),`).join('\n');
  fs.writeFileSync(path.join(dir, 'facts.py'), `FACTS = [\n${rows}\n]\n`);
  if (keysources) fs.writeFileSync(path.join(dir, 'keysources.json'), JSON.stringify(keysources));
}

function run(dir, ...args) {
  return spawnSync('python3', ['-I', 'tools/fastbuild/check_facts.py', dir, ...args], { cwd: root, encoding: 'utf8' });
}

function good(n) {
  return Array.from({ length: n }, (_, i) => [
    `F${String(i + 1).padStart(3, '0')}`, 'AAA', 'number', `Fact number ${i + 1} is a distance of ${i + 2} m.`, 'Source doc s1',
  ]);
}

test('a full fact sheet passes, and question tags must point at its facts', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'facts-'));
  sheet(dir, good(12), { 'DEMO-A-001': 'F001 Source doc s1', 'DEMO-A-002': 'F001 Source doc s1' });
  const r = run(dir, '--used');
  assert.equal(r.status, 0, r.stdout + r.stderr);
  sheet(dir, good(12), { 'DEMO-A-001': 'Source doc s1' });
  assert.notEqual(run(dir, '--used').status, 0);
  sheet(dir, good(12), { a: 'F002 x', b: 'F002 x', c: 'F002 x' });
  assert.match(run(dir, '--used').stdout, /carries 3 questions/);
});

test('too few facts, too many definitions and trivia fail', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'facts-'));
  sheet(dir, good(5));
  assert.match(run(dir).stdout, /needs at least 12/);
  const defs = good(12).map(f => [f[0], f[1], 'definition', f[3], f[4]]);
  sheet(dir, defs);
  assert.match(run(dir).stdout, /definitions are 12 of 12/);
  const trivia = good(12);
  trivia[0] = ['F001', 'AAA', 'number', 'In the study 37% of patients were tradespeople.', 'Study report'];
  trivia[1] = ['F002', 'AAA', 'rule', 'Which regulation covers first aid boxes', 'HSE L74 para 1'];
  sheet(dir, trivia);
  const out = run(dir).stdout;
  assert.match(out, /single-study statistic/);
  assert.match(out, /document reference/);
});

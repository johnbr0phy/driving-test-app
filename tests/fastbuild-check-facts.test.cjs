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

// Dec 6 2026: an FNP bank passed every gate with no question on asthma, COPD, pneumonia or UTI.
test('a topic plan is enforced: every topic covered, none overloaded, and enough case stems', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'facts-'));
  const plan = { caseShareMin: 0.5, topics: [{ name: 'asthma', min: 1, max: 2 }, { name: 'knee', min: 1, max: 1 }] };
  const tags = { a: 'F001 x', b: 'F002 x' };
  const bank = path.join(dir, 'bank.json');
  const build = (topicOf, keysources, stems) => {
    sheet(dir, good(12), keysources);
    const spec = JSON.parse(fs.readFileSync(path.join(dir, 'spec.json'), 'utf8'));
    fs.writeFileSync(path.join(dir, 'spec.json'), JSON.stringify({ ...spec, bankFile: bank }));
    fs.appendFileSync(path.join(dir, 'facts.py'), `TOPICS = ${JSON.stringify(Object.fromEntries(good(12).map((f, i) => [f[0], topicOf(i)])))}\n`);
    fs.writeFileSync(path.join(dir, 'topics.json'), JSON.stringify(plan));
    fs.writeFileSync(bank, JSON.stringify(stems.map(question => ({ question }))));
    return run(dir, '--used');
  };
  const cases = ['A 40-year-old wheezes at night. What is next?', 'What does a spacer do?'];
  const ok = build(i => (i % 2 ? 'knee' : 'asthma'), tags, cases);
  assert.equal(ok.status, 0, ok.stdout + ok.stderr);
  assert.match(build(() => 'knee', tags, cases).stdout, /topic 'asthma': no fact/);
  assert.match(build(i => (i % 2 ? 'knee' : 'asthma'), { a: 'F002 x', b: 'F004 x' }, cases).stdout, /'asthma': 0 questions/);
  assert.match(build(i => (i % 2 ? 'knee' : 'asthma'), tags, ['What is a?', 'What is b?']).stdout, /case stems are 0%/);
});

// Dec 21 2026: cfer was deferred after its bank was written, over a topic with two facts and a
// minimum of six questions.
test('a topic with too few facts for its questions fails before any question is written', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'facts-'));
  const check = facts => {
    sheet(dir, good(12));
    const topics = Object.fromEntries(good(12).map((f, i) => [f[0], i < facts ? 'records' : 'cleaning']));
    fs.appendFileSync(path.join(dir, 'facts.py'), `TOPICS = ${JSON.stringify(topics)}\n`);
    fs.writeFileSync(path.join(dir, 'topics.json'), JSON.stringify({ topics: [{ name: 'records', min: 5, max: 8 }, { name: 'cleaning', min: 6, max: 12 }] }));
    return run(dir);
  };
  assert.match(check(2).stdout, /'records': 2 facts, needs at least 3 for its 5 questions/);
  assert.equal(check(3).status, 0);
});

test('each fact carries the passage it was read from, on a page sources.md lists', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'facts-'));
  sheet(dir, good(12));
  assert.equal(run(dir).status, 0); // a sheet from before EVIDENCE
  assert.notEqual(run(dir, '--evidence').status, 0);
  const base = fs.readFileSync(path.join(dir, 'facts.py'), 'utf8');
  const passages = (change = {}, skip) => {
    const all = Object.fromEntries(good(12).filter(f => f[0] !== skip).map(f => [f[0],
      { url: 'https://example.gov/manual', edition: '2026', locator: 's1', quote: 'The distance is set in this section', ...change }]));
    fs.writeFileSync(path.join(dir, 'facts.py'), `${base}\nEVIDENCE = ${JSON.stringify(all)}\n`);
    return run(dir);
  };
  fs.writeFileSync(path.join(dir, 'sources.md'), 'Manual: https://example.gov/manual, fetched 2026-12-21');
  assert.equal(passages().status, 0);
  assert.match(passages({}, 'F004').stdout, /F004: no passage/);
  assert.match(passages({ url: 'https://example.gov/other' }).stdout, /not in sources\.md/);
  assert.match(passages({ quote: 'too short' }).stdout, /under 20/);
  assert.match(passages({ locator: '' }).stdout, /needs url/);
});

// Run: node --test tests/v2-study-translations.test.cjs
// Study translations (lib/v2/studyTranslations.ts) shown under the English in
// drills must match their bank: every question, the same fields, the same
// number of options, rows and columns, and option letters in "(B)" form so
// relabelChoices keeps them right after the shuffle.
require('tsx/cjs');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const { studyLanguages } = require('../lib/v2/studyTranslations.ts');

const root = path.join(__dirname, '..');
const files = fs.readdirSync(path.join(root, 'data/v2-study')).filter((f) => f.endsWith('.json'));
const FIELDS = ['stem', 'options', 'rows', 'columns', 'explanation', 'passage'];

test('every study translation file is wired, and every wired one exists', () => {
  for (const f of files) {
    const [exam, lang] = f.replace(/\.json$/, '').split('.');
    assert.ok(studyLanguages(exam).includes(lang), `${f} is not in LANGUAGES`);
  }
  for (const exam of ['techplus', 'aplus', 'netplus', 'secplus']) {
    assert.deepEqual(studyLanguages(exam), ['es'], exam);
  }
});

for (const f of files) {
  test(`${f} matches its bank`, () => {
    const exam = f.split('.')[0];
    const bank = JSON.parse(fs.readFileSync(path.join(root, `data/v2/${exam}/questions.json`), 'utf8'));
    const tr = JSON.parse(fs.readFileSync(path.join(root, 'data/v2-study', f), 'utf8'));
    const ids = new Set(bank.map((q) => q.id));
    for (const id of Object.keys(tr)) assert.ok(ids.has(id), `${f}: ${id} is not in the bank`);
    for (const q of bank) {
      const t = tr[q.id];
      assert.ok(t, `${f}: ${q.id} missing`);
      for (const k of FIELDS) {
        if (q[k] === undefined) {
          assert.equal(t[k], undefined, `${q.id}: ${k} not in the bank`);
          continue;
        }
        if (Array.isArray(q[k])) {
          assert.ok(Array.isArray(t[k]) && t[k].length === q[k].length, `${q.id}: ${k} length`);
          for (const s of t[k]) assert.ok(typeof s === 'string' && s.trim(), `${q.id}: empty ${k} entry`);
        } else {
          assert.ok(typeof t[k] === 'string' && t[k].trim(), `${q.id}: ${k} empty`);
        }
      }
      if (t.explanation) assert.doesNotMatch(t.explanation, /\bopci(?:ón|ones)\s+[A-F]\b/, `${q.id}: write option letters as (B)`);
    }
  });
}

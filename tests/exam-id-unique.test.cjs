// Two branches can each pass on their own and still clash once both merge: in Dec 2026 the
// notary and CNA state versions took the same ID blocks in two open PRs. These checks fail
// as soon as two exams share a test or training set id, or two banks share a question id.
require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readdirSync, readFileSync } = require('node:fs');
const { join } = require('node:path');
const { ALL_EXAMS, examSetBase, examTestTotal } = require('../lib/exams.ts');

const root = join(__dirname, '..');

test('no two exams share a test or training set id', () => {
  const owner = new Map();
  for (const e of ALL_EXAMS) {
    const ids = [];
    for (let i = 1; i <= examTestTotal(e); i++) ids.push(e.idBase + i);
    const setBase = examSetBase(e);
    for (let i = 1; i <= e.trainingSets.length; i++) ids.push(setBase + i);
    for (const id of new Set(ids)) {
      assert.ok(!owner.has(id), `${e.id} uses id ${id}, which ${owner.get(id)} already uses`);
      owner.set(id, e.id);
    }
  }
});

test('no question id appears twice across the question banks', () => {
  const owner = new Map();
  const dir = join(root, 'data');
  for (const file of readdirSync(dir).filter((f) => f.endsWith('-questions.json'))) {
    const data = JSON.parse(readFileSync(join(dir, file), 'utf8'));
    const rows = Array.isArray(data) ? data : data.questions || [];
    for (const q of rows) {
      if (!q || !q.questionId) continue;
      assert.ok(!owner.has(q.questionId), `${q.questionId} is in ${file} and ${owner.get(q.questionId)}`);
      owner.set(q.questionId, file);
    }
  }
  assert.ok(owner.size > 0);
});

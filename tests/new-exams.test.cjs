// lib/newExams.ts finds the exams a branch adds over main, for the exam page check
// (.github/workflows/exam-pages.yml). A v1 exam is new when main's ExamId union lacks it,
// a state version when main has no spec row for its family and state.
require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { ALL_EXAMS } = require('../lib/exams.ts');
const { examIdsInUnion, newExamIds, stateRowKeys } = require('../lib/newExams.ts');

const root = join(__dirname, '..');
const examsTs = readFileSync(join(root, 'lib/exams.ts'), 'utf8');
const specs = readFileSync(join(root, 'lib/stateVariantSpecs.json'), 'utf8');

test('against itself the tree has no new exams', () => {
  assert.deepEqual(newExamIds(ALL_EXAMS, examsTs, specs), []);
});

test('a v1 exam missing from main\'s ExamId union is new', () => {
  assert.ok(examIdsInUnion(examsTs).has('cdl'));
  const main = examsTs.replace(/^(export type ExamId = .*)"cdl" \| /m, '$1');
  assert.ok(!examIdsInUnion(main).has('cdl'));
  assert.deepEqual(newExamIds(ALL_EXAMS, main, specs), ['cdl']);
});

test('a state version whose row main lacks is new', () => {
  const data = JSON.parse(specs);
  data.nailtech = data.nailtech.filter((r) => r.code !== 'PA');
  assert.ok(stateRowKeys(specs).has('nailtech:PA'));
  assert.deepEqual(newExamIds(ALL_EXAMS, examsTs, JSON.stringify(data)), ['nailtech-pa']);
});

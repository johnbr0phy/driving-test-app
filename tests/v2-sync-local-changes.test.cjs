// V2Sync snapshots the device, awaits the account copy, then writes a merged
// copy back. A test started during that wait (tap Start module while the
// account loads) used to vanish and the start screen came back (Nov 2026).
require('tsx/cjs');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { mergeV2, withLocalChanges } = require('../lib/v2/merge.ts');

const empty = () => ({ sessions: {}, results: [], drills: {}, basics: {}, questionStats: {} });

test('a session started while the account loads survives the sync', () => {
  const before = empty();
  const remote = { ...empty(), goals: { servicenowcsa: 80 }, basics: { "sat:reading": { done: true } } };
  const session = { examId: 'servicenowcsa', testNumber: 1, startedAt: 'now', stages: [{ answers: {} }] };
  const after = { ...before, sessions: { 'servicenowcsa:1': session } };
  const out = withLocalChanges(mergeV2(before, remote), before, after);
  assert.equal(out.sessions['servicenowcsa:1'], session);
  assert.equal(out.basics["sat:reading"].done, true);
  assert.equal("goals" in out, false);
});

test('the account copy wins when nothing changed during the load', () => {
  const before = empty();
  const remote = { ...empty(), drills: { 'sat:craft': { mastered: ['A'] } } };
  const out = withLocalChanges(remote, before, before);
  assert.deepEqual(out, remote);
});

test('a session finished during the load is removed and its result kept', () => {
  const s = { examId: 'sat', testNumber: 1, stages: [{ answers: { A: [1] } }] };
  const before = { ...empty(), sessions: { 'sat:1': s } };
  const result = { key: 'sat:1', examId: 'sat', testNumber: 1, completedAt: '2026-11-18T00:00:00Z' };
  const after = { ...empty(), results: [result] };
  const out = withLocalChanges(mergeV2(before, before), before, after);
  assert.equal(out.sessions['sat:1'], undefined);
  assert.equal(out.results.length, 1);
});

test('a drill answer during the load beats the saved tally', () => {
  const tally = (n) => ({ ...empty(), questionStats: { sat: { Q1: { n, w: 0 } } } });
  const before = tally(2);
  const after = tally(4);
  const remote = tally(3);
  assert.equal(withLocalChanges(mergeV2(before, remote), before, after).questionStats.sat.Q1.n, 4);
});

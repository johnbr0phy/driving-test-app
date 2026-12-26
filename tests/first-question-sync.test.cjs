require('tsx/cjs');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { applyDrillAnswer, mergeV2, preserveRemoteFirstAnswers, replayFirstAnswers, withLocalChanges, withoutExamV2 } = require('../lib/v2/merge.ts');
const { creditFirstQuestion, dashboardProgress } = require('../lib/firstQuestionCredit.ts');
const { reconcileCatalog } = require('../lib/reconcileCatalog.ts');

const empty = () => ({ sessions: {}, results: [], drills: {}, basics: {}, questionStats: {}, firstQuestions: {} });
const exam = 'wasscemath';
const key = exam + ':number';
const q = 'open';
const ref = { step: key, question: q };
const credit = (data, correct) => ({
  ...data,
  ...applyDrillAnswer(data, key, q, correct),
  firstQuestions: creditFirstQuestion(data.firstQuestions, exam, ref),
});
const dashboard = (data) => dashboardProgress(0, 16, !!data.firstQuestions?.[exam]);

test('D opener keeps its completed step and wrong retry through a higher-seen account merge', () => {
  const local = credit(empty(), false);
  const remote = { ...empty(), drills: { [key]: { masteredIds: ['R','S'], wrongQueue: [], seen: 2, correct: 2 } } };
  const merged = mergeV2(local, remote);
  assert.deepEqual(dashboard(merged), { first: 1, done: 1, total: 17 });
  assert.deepEqual(merged.drills[key].wrongQueue, [q]);
  assert.deepEqual(merged.drills[key].masteredIds, ['R','S']);
  assert.deepEqual(merged.questionStats[exam][q], { n: 1, w: 1 });
  // Same stored answer, different browser: no localStorage reference required.
  const restored = mergeV2(empty(), JSON.parse(JSON.stringify(merged)));
  assert.deepEqual(dashboard(restored), { first: 1, done: 1, total: 17 });
  assert.deepEqual(mergeV2(restored, merged).questionStats[exam][q], { n: 1, w: 1 });
});

test('D correct opener remains mastered; retry or drill restart cannot remove the milestone', () => {
  const correct = credit(empty(), true);
  assert.deepEqual(correct.drills[key].masteredIds, [q]);
  assert.equal(dashboard(correct).first, 1);
  const restarted = { ...correct, drills: {} };
  assert.equal(dashboard(mergeV2(empty(), restarted)).first, 1);
  assert.equal(dashboard(withoutExamV2(restarted, exam)).first, 0);
  assert.equal(dashboard({ ...empty(), ...applyDrillAnswer(empty(), key, q, true) }).first, 0);
});

test('a fresh D answer, not stale pre-reset work, is replayed on an authoritative load', () => {
  const remote = { ...empty(), drills: { [key]: { masteredIds: ['R'], wrongQueue: [], seen: 1, correct: 1 } } };
  const pending = { [exam]: { uid: 'account-a', key, questionId: q, correct: false } };
  const merged = replayFirstAnswers(remote, pending, 'account-a');
  assert.equal(dashboard(merged).first, 1);
  assert.deepEqual(merged.drills[key].wrongQueue, [q]);
  assert.equal(merged.drills[key].seen, 2);
  assert.deepEqual(merged.questionStats[exam][q], { n: 1, w: 1 });
  assert.deepEqual(replayFirstAnswers(merged, pending, 'account-a'), merged);
  assert.deepEqual(replayFirstAnswers(remote, pending, 'account-b'), remote);
  assert.deepEqual(replayFirstAnswers(remote, {}, 'account-a'), remote);
});

test('an answer while the account loads keeps its earned step; deleting it clears the step', () => {
  const before = empty();
  const after = credit(before, true);
  const remote = { ...empty(), goals: { [exam]: 90 }, basics: { [key]: { done: true } } };
  const synced = withLocalChanges(mergeV2(before, remote), before, after);
  assert.equal(dashboard(synced).first, 1);
  assert.equal(synced.basics[key].done, true);
  assert.equal('goals' in synced, false);
  assert.equal(dashboard(withLocalChanges(synced, synced, withoutExamV2(synced, exam))).first, 0);
});

test('catalog credit survives concurrent unrelated progress, device reload and explicit deletion', () => {
  const v1 = { step: 12, question: 'question' };
  const base = { firstQuestions: {} };
  const local = { firstQuestions: { cdl: v1 } };
  const remote = { firstQuestions: { cfer: { step: 25, question: 'other' } } };
  const merged = reconcileCatalog('uid', base, local, remote);
  assert.deepEqual(merged.firstQuestions, { ...local.firstQuestions, ...remote.firstQuestions });
  assert.equal(dashboardProgress(0, 8, !!JSON.parse(JSON.stringify(merged)).firstQuestions.cdl).done, 1);
  const removed = reconcileCatalog('uid', merged, remote, merged);
  assert.deepEqual(removed.firstQuestions, remote.firstQuestions);
});

test('an overlapping tab cannot overwrite a saved opener with its old snapshot', () => {
  const remote = credit(empty(), false);
  const stale = { ...empty(), drills: { [key]: { masteredIds: ['R','S'], wrongQueue: [], seen: 2, correct: 2 } } };
  const saved = preserveRemoteFirstAnswers(stale, remote);
  assert.equal(dashboard(saved).first, 1);
  assert.deepEqual(saved.drills[key].wrongQueue, [q]);
  assert.deepEqual(saved.questionStats[exam][q], { n: 1, w: 1 });
  assert.equal(dashboard(preserveRemoteFirstAnswers(stale, remote, exam)).first, 0);
});

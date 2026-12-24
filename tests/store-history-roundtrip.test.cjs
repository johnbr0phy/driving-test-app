// The real store against an in-memory stand-in for Firestore: finish tests,
// let the store save, "open the site on another device" (a fresh store loading
// the same document) and compare. Nothing an account holds may change on the way.
require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const Module = require('node:module');

// ── a tiny Firestore ────────────────────────────────────────────────────────
const docs = new Map();
let writes = 0;
let failNext = 0;
// Throw this many Firestore 'unavailable' errors (a dropped connection) first.
let unavailableNext = 0;
const clone = (v) => JSON.parse(JSON.stringify(v));
const noUndefined = (v, path = '') => {
  if (v === undefined) throw new Error(`Unsupported field value: undefined (${path})`);
  if (Array.isArray(v)) v.forEach((x, i) => { if (Array.isArray(x)) throw new Error(`Nested arrays are not supported (${path})`); noUndefined(x, `${path}[${i}]`); });
  else if (v && typeof v === 'object' && !(v instanceof Date)) for (const [k, x] of Object.entries(v)) noUndefined(x, `${path}.${k}`);
};
const snap = (path) => ({ exists: () => docs.has(path), data: () => (docs.has(path) ? clone(docs.get(path)) : undefined) });
const applyUpdate = (path, data) => {
  noUndefined(data);
  if (!docs.has(path)) throw new Error('No document to update');
  const next = { ...docs.get(path) };
  for (const [k, v] of Object.entries(clone(data))) next[k] = v; // top-level fields are replaced whole
  docs.set(path, next);
  writes++;
};
const fakeFirestore = {
  doc: (_db, ...segments) => ({ path: segments.join('/') }),
  getDoc: async (ref) => snap(ref.path),
  updateDoc: async (ref, data) => applyUpdate(ref.path, data),
  setDoc: async (ref, data) => { noUndefined(data); docs.set(ref.path, { ...(docs.get(ref.path) ?? {}), ...clone(data) }); writes++; },
  runTransaction: async (_db, fn) => {
    if (failNext > 0) { failNext--; throw new Error('unavailable'); }
    if (unavailableNext > 0) { unavailableNext--; throw Object.assign(new Error('Connection failed.'), { code: 'unavailable' }); }
    await new Promise((r) => setTimeout(r, 5)); // a round trip
    return fn({
      get: async (ref) => snap(ref.path),
      update: (ref, data) => applyUpdate(ref.path, data),
      set: (ref, data) => { noUndefined(data); docs.set(ref.path, { ...(docs.get(ref.path) ?? {}), ...clone(data) }); writes++; },
    });
  },
  getFirestore: () => ({}),
};

const realLoad = Module._load;
Module._load = function (request, parent, ...rest) {
  if (request === 'firebase/firestore' || request === 'firebase/firestore/lite') return fakeFirestore;
  if (request === '@/lib/firebase' || /lib[\\/]firebase(\.ts)?$/.test(request)) return { db: {}, auth: {}, default: {} };
  return realLoad.call(this, request, parent, ...rest);
};

function freshStore() {
  for (const key of Object.keys(require.cache)) {
    if (/store[\\/]useStore\.ts$/.test(key) || /lib[\\/](mcpProgressGuard|reconcileCatalog)\.ts$/.test(key)) delete require.cache[key];
  }
  return require('../store/useStore.ts');
}

const { shuffleQuestionOptions } = require('../lib/shuffleOptions.ts');
const { isSlimQuestion, expandCompletedTests } = require('../lib/testHistoryCompact.ts');
const dmv = require('../data/questions.json');
const cdl = require('../data/cdl-questions.json');
const universal = dmv.filter((q) => q.type === 'Universal');

const plain = (v) => JSON.parse(JSON.stringify(v));
const UID = 'user-1';
const PATH = `users/${UID}`;

test('a signup save records a country email default without replacing an explicit language choice', async t => {
  docs.clear();
  t.after(() => { delete global.document; docs.clear(); });
  const { useStore, flushPendingSaves } = await signIn();
  global.document = { cookie: 'tt-region=HU' };
  await useStore.getState().saveToFirestore();
  await flushPendingSaves(10000);
  assert.equal(docs.get(PATH).emailLanguage, 'hu');
  assert.ok(!docs.get(PATH).languageChosen);
  useStore.getState().setLanguage('en');
  assert.equal(docs.get(PATH).language, 'en');
  assert.equal(docs.get(PATH).languageChosen, true);
  global.document.cookie = 'tt-region=HU';
  const next = await signIn();
  assert.equal(next.useStore.getState().language, 'en');
  assert.equal(next.useStore.getState().languageChosen, true);
  next.useStore.getState().setLanguage('it');
  assert.equal(docs.get(PATH).language, 'it');
});

async function signIn() {
  const mod = freshStore();
  await mod.useStore.getState().loadUserData(UID);
  return mod;
}

function finish(store, testId, bank) {
  const questions = bank.slice(0, 50).map(shuffleQuestionOptions);
  store.getState().startTest(testId, questions);
  questions.forEach((q, i) => store.getState().setAnswer(testId, i, i % 3 === 0 ? q.correctAnswer : 'A'));
  const answers = store.getState().currentTests[testId].answers;
  const score = questions.filter((q, i) => answers[i] === q.correctAnswer).length;
  store.getState().completeTest(testId, score, questions, answers);
}

test('a DMV landing answer survives the first state choice and sync, but a state switch resets it', async () => {
  for (const correct of [true, false]) {
    docs.clear();
    docs.set(PATH, { selectedState: null, completedTests: [] });
    let { useStore, flushPendingSaves } = await signIn();
    const { dmvLandingTryQuestions } = require('../lib/dmvLandingTryQuestion.ts');
    const q = dmvLandingTryQuestions().en;
    useStore.getState().answerTrainingSetQuestion(1, q.questionId, correct);
    useStore.getState().markExamStarted('dmv');
    useStore.getState().setSelectedState('NY');
    const field = correct ? 'masteredIds' : 'wrongQueue';
    assert.deepEqual(useStore.getState().trainingSets[1][field], [q.questionId]);
    assert.equal(useStore.getState().trainingAnswerHistory.length, 1);
    await flushPendingSaves(10000);
    ({ useStore, flushPendingSaves } = await signIn());
    assert.deepEqual(useStore.getState().trainingSets[1][field], [q.questionId]);
    assert.ok(useStore.getState().startedExams.includes('dmv'));
    useStore.getState().setSelectedState('CA');
    assert.equal(useStore.getState().trainingSets[1], undefined);
    assert.equal(useStore.getState().trainingAnswerHistory.length, 0);
    await flushPendingSaves(10000);
  }
});

test('finished tests are identical on another device, however many there are', async () => {
  docs.clear();
  // An account from before this change: one finished test stored in full.
  docs.set(PATH, { selectedState: 'CA', completedTests: [], testAttempts: [], trainingAnswerHistory: [{ questionId: 'CA-001', isCorrect: true, answeredAt: '2026-01-01T00:00:00.000Z' }] });

  let { useStore, flushPendingSaves } = await signIn();
  for (let round = 0; round < 6; round++) {
    finish(useStore, 1, universal);
    finish(useStore, 2, universal.slice(40));
    if (round % 2 === 0) finish(useStore, 101, cdl);
  }
  await flushPendingSaves(10000);
  const onDeviceA = plain(useStore.getState().completedTests);
  assert.equal(onDeviceA.length, 15);

  // What is on the account: latest attempt of each test whole, the rest pointers.
  const account = docs.get(PATH);
  assert.equal(account.completedTests.length, 15);
  const wholeOnes = account.completedTests.filter((s) => !s.questions.some(isSlimQuestion));
  assert.equal(wholeOnes.length, 3, 'one whole attempt per test');
  assert.ok(JSON.stringify(account).length < 400_000, `account doc is ${JSON.stringify(account).length} bytes`);
  // Untouched by the save.
  assert.deepEqual(account.trainingAnswerHistory, [{ questionId: 'CA-001', isCorrect: true, answeredAt: '2026-01-01T00:00:00.000Z' }]);
  assert.deepEqual(account.completedTests.map((s) => [s.id, s.score, s.answers]), onDeviceA.map((s) => [s.id, s.score, s.answers]));

  // Another device.
  ({ useStore, flushPendingSaves } = await signIn());
  assert.deepEqual(plain(useStore.getState().completedTests), onDeviceA);
  assert.deepEqual(plain(useStore.getState().testAttempts), plain(account.testAttempts));
  assert.equal(useStore.getState().getTestSession(1).id, onDeviceA.filter((s) => s.testNumber === 1).pop().id);

  // It finishes one more and saves; a third device sees all sixteen, exact.
  finish(useStore, 2, universal.slice(40));
  await flushPendingSaves(10000);
  const onDeviceB = plain(useStore.getState().completedTests);
  assert.deepEqual(onDeviceB.slice(0, 15), onDeviceA);
  ({ useStore, flushPendingSaves } = await signIn());
  assert.deepEqual(plain(useStore.getState().completedTests), onDeviceB);
  assert.deepEqual(expandCompletedTests(plain(docs.get(PATH).completedTests)), onDeviceB);
});

test('an account stored the old way (everything whole) loads the same and shrinks on its next save', async () => {
  docs.clear();
  const old = [];
  for (let i = 0; i < 8; i++) {
    const questions = universal.slice(0, 50).map(shuffleQuestionOptions).map(({ optionOrder: _o, ...q }) => q);
    old.push({ id: `test-1-${1000 + i}`, testNumber: 1, state: 'CA', questions, answers: questions.map((q) => ({ questionId: q.questionId, userAnswer: 'B', isCorrect: q.correctAnswer === 'B', answeredAt: '2026-05-01T10:00:00.000Z' })), startedAt: '2026-05-01T09:50:00.000Z', completedAt: '2026-05-01T10:00:00.000Z', score: 20 + i, totalQuestions: 50 });
  }
  docs.set(PATH, { selectedState: 'CA', completedTests: plain(old), testAttempts: [{ testNumber: 1, state: 'CA', attemptCount: 8, firstScore: 20, bestScore: 27, lastAttemptDate: '2026-05-01T10:00:00.000Z' }] });
  const before = JSON.stringify(docs.get(PATH)).length;

  let { useStore, flushPendingSaves } = await signIn();
  assert.deepEqual(plain(useStore.getState().completedTests), old);
  useStore.getState().setPhotoURL('https://example.com/p.png'); // any save
  await flushPendingSaves(10000);
  const after = JSON.stringify(docs.get(PATH)).length;
  assert.ok(after < before / 2, `${before} -> ${after}`);

  ({ useStore, flushPendingSaves } = await signIn());
  assert.deepEqual(plain(useStore.getState().completedTests), old);
  assert.deepEqual(plain(useStore.getState().testAttempts), docs.get(PATH).testAttempts);
});

test('answers given while saves fail are not lost: the next save carries them all', async () => {
  docs.clear();
  docs.set(PATH, { selectedState: 'CA', completedTests: [] });
  let { useStore, flushPendingSaves } = await signIn();
  const quiet = console.error;
  console.error = () => {};
  failNext = 4;
  const questions = universal.slice(0, 50).map(shuffleQuestionOptions);
  useStore.getState().startTest(1, questions);
  for (let i = 0; i < 10; i++) {
    useStore.getState().setAnswer(1, i, 'C');
    await new Promise((r) => setTimeout(r, 8));
  }
  await flushPendingSaves(10000);
  console.error = quiet;
  assert.equal(failNext, 0);
  assert.deepEqual(Object.keys(docs.get(PATH).currentTests['1'].answers).length, 10);
  assert.equal(useStore.getState().syncFailures, 0, 'cleared by the save that worked');
});

test('an older save that lands late never replaces a newer one', async () => {
  docs.clear();
  docs.set(PATH, { selectedState: 'CA', completedTests: [] });
  const { useStore } = await signIn();
  const questions = universal.slice(0, 50).map(shuffleQuestionOptions);
  useStore.getState().startTest(1, questions);
  await new Promise((r) => setTimeout(r, 30));
  // Two snapshots, written out of order as a stalled or page-hide save can be.
  useStore.getState().setAnswer(1, 0, 'A');
  const older = useStore.getState();
  useStore.getState().setAnswer(1, 1, 'B');
  const newer = useStore.getState();
  await new Promise((r) => setTimeout(r, 30)); // the queue's own saves finish
  await useStore.getState().writeSnapshot(newer, 1_000_002);
  await useStore.getState().writeSnapshot(older, 1_000_001);
  assert.deepEqual(docs.get(PATH).currentTests['1'].answers, { 0: 'A', 1: 'B' });
});

test('a dropped connection during a save is retried inside the save, so it never counts as failed', async () => {
  docs.clear();
  docs.set(PATH, { selectedState: 'CA', completedTests: [] });
  const { useStore, flushPendingSaves } = await signIn();
  await flushPendingSaves(10000);
  unavailableNext = 1;
  const questions = universal.slice(0, 50).map(shuffleQuestionOptions);
  useStore.getState().startTest(1, questions);
  useStore.getState().setAnswer(1, 0, 'B');
  await flushPendingSaves(10000);
  assert.equal(unavailableNext, 0);
  assert.equal(useStore.getState().syncFailures, 0);
  assert.deepEqual(docs.get(PATH).currentTests['1'].answers, { 0: 'B' });
});

test('an answer for a test the account no longer holds never saves undefined (Dec 10, 2026)', async () => {
  docs.clear();
  docs.set(PATH, { selectedState: 'CA', completedTests: [] });
  const { useStore, flushPendingSaves } = await signIn();
  const questions = universal.slice(0, 50).map(shuffleQuestionOptions);
  // A device that already stored answers alone, and an answer with no test.
  useStore.setState({ currentTests: { 2: { answers: { 0: 'A' } } } });
  useStore.getState().setAnswer(3, 0, 'A');
  assert.equal(useStore.getState().currentTests[3], undefined);
  // The page passes its questions, so the test is rebuilt.
  useStore.getState().setAnswer(1, 0, 'B', { questions, answers: { 0: 'B' } });
  await flushPendingSaves(10000);
  const saved = docs.get(PATH).currentTests;
  assert.deepEqual(Object.keys(saved), ['1']);
  assert.equal(saved['1'].questions.length, 50);
  assert.deepEqual(saved['1'].answers, { 0: 'B' });
  assert.equal(typeof saved['1'].startedAt, 'string');
});

test('a test replaced under its page keeps the page answers and questions (Dec 11, 2026)', async () => {
  docs.clear();
  docs.set(PATH, { selectedState: 'CA', completedTests: [] });
  const { useStore, flushPendingSaves } = await signIn();
  const mine = universal.slice(0, 50).map(shuffleQuestionOptions);
  const other = universal.slice(50, 100).map(shuffleQuestionOptions);
  // Another device's test 1 arrived while this page had answered two questions.
  useStore.setState({ currentTests: { 1: { questions: other, answers: { 0: 'A' }, startedAt: new Date() } } });
  useStore.getState().setAnswer(1, 2, 'C', { questions: mine, answers: { 0: 'A', 1: 'B', 2: 'C' } });
  await flushPendingSaves(10000);
  const saved = docs.get(PATH).currentTests['1'];
  assert.equal(saved.questions[0].questionId, mine[0].questionId);
  assert.deepEqual(saved.answers, { 0: 'A', 1: 'B', 2: 'C' });
});

test('answers-only entries are dropped when the account or device copy is read in', () => {
  const { usableCurrentTests } = require('../store/useStore.ts');
  const q = universal.slice(0, 1);
  assert.deepEqual(Object.keys(usableCurrentTests({ 1: { answers: { 0: 'A' } }, 2: { questions: [] }, 3: { questions: q, answers: {} } })), ['3']);
  assert.deepEqual(usableCurrentTests(undefined), {});
});

test('a version conflict rereads the account, preserves answers from a second tab and recomputes counters', async t => {
  docs.clear();
  const questions = universal.slice(0, 4).map(shuffleQuestionOptions);
  const attempt = { questions, startedAt: '2026-01-01T10:00:00Z', answers: { 0: 'A' } };
  docs.set(PATH, { currentTests: { 1: attempt } });
  const { useStore, flushPendingSaves } = await signIn();
  const transact = fakeFirestore.runTransaction;
  let calls = 0;
  t.mock.method(fakeFirestore, 'runTransaction', async (db, fn) => {
    if (++calls === 1) {
      docs.set(PATH, { currentTests: { 1: { ...attempt, answers: { 0: 'A', 1: 'B' } } }, subscription: { isPremium: true } });
      throw Object.assign(new Error('Stored version changed'), { code: 'failed-precondition' });
    }
    return transact(db, fn);
  });
  useStore.getState().setAnswer(1, 2, 'C');
  await flushPendingSaves();
  assert.equal(calls, 2);
  assert.deepEqual(docs.get(PATH).currentTests[1].answers, { 0: 'A', 1: 'B', 2: 'C' });
  assert.equal(docs.get(PATH)._stats.testQuestionsAnswered, 3);
  assert.equal(docs.get(PATH).subscription.isPremium, true);
  assert.equal(useStore.getState().syncFailures, 0);
  useStore.getState().setAnswer(1, 3, 'D');
  await flushPendingSaves();
  const merged = useStore.getState().currentTests[1].answers;
  assert.deepEqual(merged, { 0: 'A', 1: 'B', 2: 'C', 3: 'D' });
  assert.deepEqual(docs.get(PATH).currentTests[1].answers, merged);
  const score = questions.filter((q, i) => q.correctAnswer === merged[i]).length;
  useStore.getState().completeTest(1, score, questions, merged);
  await flushPendingSaves();
  assert.deepEqual(docs.get(PATH).completedTests[0].answers.map(a => a.userAnswer), ['A', 'B', 'C', 'D']);
  assert.deepEqual(docs.get(PATH).currentTests, {});
});

test('a concurrent reset cannot be undone by a stale test answer', async t => {
  t.mock.method(console, 'error', () => {});
  const questions = universal.slice(0, 3);
  docs.set(PATH, { currentTests: { 1: { questions, startedAt: '2026-01-01T10:00:00Z', answers: {} } } });
  const { useStore, flushPendingSaves } = await signIn();
  docs.set(PATH, { currentTests: {} });
  useStore.getState().setAnswer(1, 1, 'B');
  await flushPendingSaves();
  assert.deepEqual(docs.get(PATH).currentTests, {});
  assert.equal(useStore.getState().currentTests[1].answers[1], 'B');
  assert.throws(() => require('../lib/mcpProgressGuard.ts').throwIfMcpProgressConflict(UID, 'catalog'));
});

test('a page-hide save can follow a committed write before its acknowledgement arrives', async t => {
  docs.clear();
  docs.set(PATH, {});
  const { useStore } = await signIn();
  const transact = fakeFirestore.runTransaction;
  let notify, ack;
  const arrived = new Promise(resolve => { notify = resolve; });
  const held = new Promise(resolve => { ack = resolve; });
  t.mock.method(fakeFirestore, 'runTransaction', async (db, fn) => {
    const result = await transact(db, fn);
    notify();
    await held;
    return result;
  }, { times: 1 });
  const questions = universal.slice(0, 3);
  const attempt = { questions, startedAt: new Date(), answers: { 0: 'A' } };
  const state = useStore.getState();
  const first = state.writeSnapshot({ ...state, currentTests: { 1: attempt } }, 1);
  await arrived;
  const next = { ...attempt, answers: { 0: 'A', 1: 'B' } };
  await state.writeSnapshot({ ...state, currentTests: { 1: next } }, 2);
  ack();
  await first;
  assert.deepEqual(docs.get(PATH).currentTests[1].answers, next.answers);
  assert.equal(useStore.getState().syncFailures, 0);
});

test('overlapping training saves retain each independent set and append history once', async () => {
  docs.clear();
  docs.set(PATH, { trainingSets: {}, trainingAnswerHistory: [] });
  const a = await signIn(), b = await signIn();
  a.useStore.getState().answerTrainingSetQuestion(1, 'q1', true);
  await a.flushPendingSaves();
  b.useStore.getState().answerTrainingSetQuestion(2, 'q2', false);
  await b.flushPendingSaves();
  b.useStore.getState().answerTrainingSetQuestion(2, 'q3', true);
  await b.flushPendingSaves();
  const result = docs.get(PATH);
  assert.deepEqual(result.trainingSets[1].masteredIds, ['q1']);
  assert.deepEqual(result.trainingSets[2].wrongQueue, ['q2']);
  assert.deepEqual(result.trainingSets[2].masteredIds, ['q3']);
  assert.deepEqual(result.trainingAnswerHistory.map(h => h.questionId), ['q1', 'q2', 'q3']);
  assert.equal(result._stats.trainingQuestionsAnswered, 3);
});

test('D first-question credit is saved on the account, restored on another device and deleted with its exam', async () => {
  const { getExamById } = require('../lib/exams.ts');
  const exam = getExamById('cdl');
  const setId = exam.trainingSets[0].id;
  const questionId = cdl.find(q => exam.trainingSets[0].categories.includes(q.category)).questionId;
  for (const correct of [true, false]) {
    docs.clear();
    let { useStore, flushPendingSaves } = await signIn();
    useStore.getState().answerTrainingSetQuestion(setId, questionId, correct, exam.id);
    assert.deepEqual(useStore.getState().firstQuestions[exam.id], { step: setId, question: questionId });
    await flushPendingSaves(10000);
    assert.deepEqual(docs.get(PATH).firstQuestions[exam.id], { step: setId, question: questionId });
    useStore.getState().clearAllDataOnLogout();
    assert.deepEqual(useStore.getState().firstQuestions, {});
    ({ useStore, flushPendingSaves } = await signIn());
    assert.deepEqual(useStore.getState().firstQuestions[exam.id], { step: setId, question: questionId });
    useStore.getState().resetExamData(exam.id);
    await flushPendingSaves(10000);
    assert.equal(docs.get(PATH).firstQuestions[exam.id], undefined);
  }
});

test('V2 account roundtrip preserves D first credit and the real answer without local browser data', async () => {
  const { useV2Store, EMPTY_V2 } = require('../store/useV2Store.ts');
  const { loadV2, saveV2, deleteV2Exam } = require('../lib/v2/sync.ts');
  const { dashboardProgress } = require('../lib/firstQuestionCredit.ts');
  const key = 'wasscemath:number';
  const exam = 'wasscemath';
  for (const correct of [true, false]) {
    docs.clear();
    docs.set(PATH, { v2: EMPTY_V2 });
    useV2Store.getState().replaceData(EMPTY_V2, UID);
    useV2Store.getState().answerDrill(key, 'first', correct, undefined, { uid: UID });
    const { sessions, results, drills, basics, goals, questionStats, firstQuestions } = useV2Store.getState();
    await loadV2(UID);
    await saveV2(UID, { sessions, results, drills, basics, goals, questionStats, firstQuestions });
    useV2Store.getState().replaceData(EMPTY_V2, null);
    assert.equal(useV2Store.getState().firstQuestions[exam], undefined);
    const account = await loadV2(UID);
    useV2Store.getState().replaceData(account, UID);
    assert.deepEqual(dashboardProgress(0, 16, !!useV2Store.getState().firstQuestions[exam]), { first: 1, done: 1, total: 17 });
    assert.deepEqual(useV2Store.getState().drills[key][correct ? 'masteredIds' : 'wrongQueue'], ['first']);
    assert.deepEqual(useV2Store.getState().questionStats[exam].first, { n: 1, w: correct ? 0 : 1 });
    await deleteV2Exam(UID, exam);
    assert.equal((await loadV2(UID)).firstQuestions[exam], undefined);
  }
});

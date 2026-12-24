import type { DocumentData } from 'firebase/firestore';
import { pauseCatalogWrites } from '@/lib/mcpProgressGuard';

// A transaction can run repeatedly. Compare the page's edits with the last
// snapshot it successfully saved (initially the account it loaded). Never
// mutate that snapshot, the store or the transaction's copy while merging.
function same(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const left = a as Record<string, unknown>;
  const right = b as Record<string, unknown>;
  const keys = Object.keys(left).filter(k => left[k] !== undefined);
  return keys.length === Object.keys(right).filter(k => right[k] !== undefined).length &&
    keys.every(k => Object.hasOwn(right, k) && same(left[k], right[k]));
}

// A save can reach Firestore before the browser receives its acknowledgement.
// Recognize that exact write if the queue had to start its successor early.
export function matchesWrite(remote: DocumentData, pending: DocumentData) {
  return remote.lastUpdated === pending.lastUpdated && Object.keys(pending).every(k => same(remote[k], pending[k]));
}

// Apply edits by test, set or answer ID. A missing key can be an intentional
// reset. Only combine separate answers to the exact same shuffled attempt.
function mergeMap(uid: string, base: DocumentData, local: DocumentData, remote: DocumentData, tests = false) {
  const merged = { ...remote };
  for (const key of new Set([...Object.keys(base), ...Object.keys(local)])) {
    const before = base[key], mine = local[key], theirs = remote[key];
    if (same(mine, before) || same(mine, theirs)) continue;
    if (same(before, theirs)) {
      if (mine === undefined) delete merged[key];
      else merged[key] = mine;
    } else if (tests && before?.startedAt && before.startedAt === mine?.startedAt && before.startedAt === theirs?.startedAt &&
      same(before.questions, mine.questions) && same(before.questions, theirs.questions)) {
      merged[key] = { ...theirs, answers: mergeMap(uid, before.answers ?? {}, mine.answers ?? {}, theirs.answers ?? {}) };
    } else {
      pauseCatalogWrites(uid);
    }
  }
  return merged;
}

const maps = new Set(['currentTests', 'trainingSets', 'testLanguages', 'examStates', 'superAmazingUnlocks', 'firstQuestions']);

interface CatalogData extends DocumentData {
  completedTests?: unknown[];
  trainingAnswerHistory?: unknown[];
}

// The only keys we write are those the page owns. Stripe, email, quiz and
// other server or store fields remain outside the update entirely.
export function reconcileCatalog(uid: string, base: DocumentData, local: DocumentData, remote: DocumentData): CatalogData {
  const result = { ...local };
  for (const key of Object.keys(local)) {
    if (key === 'lastUpdated' || key === '_stats') continue;
    const before = base[key], mine = local[key], theirs = remote[key];
    if (same(theirs, before) || same(mine, theirs)) continue;
    if (key === 'selectedState' && before && theirs !== mine) pauseCatalogWrites(uid);
    if (maps.has(key)) {
      result[key] = mergeMap(uid, before ?? {}, mine ?? {}, theirs ?? {}, key === 'currentTests');
    } else if (same(before, mine) || (before === undefined && (mine == null || (Array.isArray(mine) && !mine.length)))) {
      if (theirs === undefined) delete result[key];
      else result[key] = theirs;
    } else if (key === 'activeDates' || key === 'startedExams') {
      const original = new Set<string>(before ?? []);
      const present = new Set<string>(theirs ?? []);
      const wanted = new Set<string>(mine);
      result[key] = [...new Set([...present, ...wanted])].filter(id => !original.has(id) || (wanted.has(id) && present.has(id)));
    } else if (key === 'trainingAnswerHistory' && Array.isArray(theirs)) {
      // Only replay a new tail. Never restore history removed by a reset.
      const prior = before ?? [];
      if (mine.length < prior.length || !same(mine.slice(0, prior.length), prior)) pauseCatalogWrites(uid);
      const known = new Set(theirs.map(h => JSON.stringify([h.questionId, h.answeredAt, h.isCorrect])));
      result[key] = [...theirs, ...mine.slice(prior.length).filter((h: DocumentData) =>
        !known.has(JSON.stringify([h.questionId, h.answeredAt, h.isCorrect])))];
    } else if (key === 'completedTests' || key === 'testAttempts' || key === 'training') {
      // A partial merge can break history pointers, grades or mastery. Keep
      // incompatible edits on the device and use the existing conflict UI.
      pauseCatalogWrites(uid);
    }
  }
  for (const key of ['primaryExam', 'region']) {
    const at = key + 'At';
    if (Number(remote[at]) > Number(local[at])) {
      delete result[key];
      delete result[at];
    }
  }
  return result;
}

// Only copy answers back to an open page for the same ordered questions
// and start time. A different attempt must never change what gets graded.
export function syncedAnswers(local: DocumentData, merged: DocumentData) {
  const changes: Record<string, Record<number, string>> = {};
  if (local === merged) return changes;
  for (const [id, test] of Object.entries(local)) {
    const saved = merged[id];
    if (test.startedAt && test.startedAt === saved?.startedAt && same(test.questions, saved.questions) &&
      saved.answers && !same(test.answers, saved.answers)) changes[id] = saved.answers;
  }
  return changes;
}

export function catalogStats(data: DocumentData) {
  const { training, trainingSets, completedTests = [], currentTests = {}, testAttempts = [], selectedState } = data;
  // Compute denormalized stats counters for fast admin queries
  const onboardingMastered = training?.masteredQuestionIds?.length || 0;
  let trainingQCount = onboardingMastered;
  for (const setId of [1, 2, 3, 4]) {
    const s = trainingSets?.[setId];
    if (s) {
      trainingQCount += (s.masteredIds?.length || 0) + (s.wrongQueue?.length || 0);
    }
  }
  let testQCount = completedTests.reduce((sum: number, t: DocumentData) => sum + (t.answers?.length || 0), 0);
  for (const testId of Object.keys(currentTests)) {
    const t = currentTests[testId];
    if (t?.answers) testQCount += Object.keys(t.answers).length;
  }

  // Super Amazing Mode eligibility (8/8: 4 training sets mastered + 4
  // tests at 80%+), denormalized so the admin dashboard can count it
  // across all users without full docs. Mirrors the dashboard gate.
  let samEligible = [1, 2, 3, 4].every((setId) => {
    let mastered = trainingSets?.[setId]?.masteredIds?.length || 0;
    if (setId === 1 && mastered === 0) {
      mastered = Math.min(50, training?.totalCorrectAllTime || 0);
    }
    return mastered >= 50;
  });
  if (samEligible) {
    const stateFilter = selectedState || 'CA';
    samEligible = [1, 2, 3, 4].every((testNum) =>
      testAttempts.some(
        (a: DocumentData) => a.testNumber === testNum && a.state === stateFilter && a.bestScore >= 40,
      ),
    );
  }

  return {
    trainingQuestionsAnswered: trainingQCount,
    testQuestionsAnswered: testQCount,
    testsCompleted: completedTests.length,
    superAmazingEligible: samEligible,
  };
}

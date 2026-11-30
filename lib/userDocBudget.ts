// Keeps the users/{uid} write under Firestore's 1 MiB document limit.
//
// Every save sends the whole progress document. An account that has taken many
// different tests (each finished test keeps its 50 questions) or answered
// thousands of training questions (trainingAnswerHistory grows forever) walks
// past 1 MiB, and from then on every save is refused: the "not saved" notice
// never goes away and the next load replaces this device's progress with the
// stale account copy. Retrying cannot help.
//
// fitUserDocPayload() is the last step before the write. Under the budget the
// payload goes out untouched. Over it, the oldest detail goes first, in this
// order, until it fits:
//   1. the question text of the oldest finished tests (their answers, score and
//      dates stay, so counts, stats and history are kept; only reviewing that
//      old attempt's question text is lost),
//   2. the oldest trainingAnswerHistory entries.
// Memory keeps everything; only the stored copy is trimmed.
//
// Pure and dependency-free so tests can run it without Firebase.

export const FIRESTORE_DOC_LIMIT = 1_048_576;
// Room for the fields this write does not carry (subscription, createdAt,
// unsubscribed and other server-owned fields) and for estimate error.
export const USER_DOC_BUDGET = 700_000;

/** Firestore's own size rules: string = UTF-8 bytes + 1, number = 8,
 *  boolean and null = 1, map = sum of (key bytes + 1 + value), array = sum. */
export function firestoreSize(value: unknown): number {
  if (value === null || value === undefined) return 1;
  switch (typeof value) {
    case "string":
      return utf8Length(value) + 1;
    case "number":
    case "bigint":
      return 8;
    case "boolean":
      return 1;
    case "object": {
      if (value instanceof Date) return 8;
      if (Array.isArray(value)) {
        let n = 0;
        for (const v of value) n += firestoreSize(v);
        return n;
      }
      let n = 0;
      for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
        if (v === undefined) continue;
        n += utf8Length(k) + 1 + firestoreSize(v);
      }
      return n;
    }
    default:
      return 0;
  }
}

function utf8Length(s: string): number {
  let n = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    if (c < 0x80) n += 1;
    else if (c < 0x800) n += 2;
    else if (c >= 0xd800 && c <= 0xdbff) {
      n += 4;
      i++;
    } else n += 3;
  }
  return n;
}

interface SessionLike {
  id?: unknown;
  qref?: unknown;
  questions?: unknown;
  [key: string]: unknown;
}

export interface FitResult<P> {
  payload: P;
  /** Size before and after, in Firestore bytes. */
  before: number;
  after: number;
  /** Finished tests whose question text was left out, and history entries dropped. */
  testsTrimmed: number;
  historyDropped: number;
}

/**
 * The payload to write, trimmed oldest-first when it would not fit. The input
 * is not changed.
 */
export function fitUserDocPayload<P extends { completedTests?: unknown; trainingAnswerHistory?: unknown }>(
  payload: P,
  budget: number = USER_DOC_BUDGET,
): FitResult<P> {
  const before = firestoreSize(payload);
  if (before <= budget) return { payload, before, after: before, testsTrimmed: 0, historyDropped: 0 };

  let size = before;
  let testsTrimmed = 0;
  let historyDropped = 0;

  // 1. Oldest finished tests lose their question text. A test that other
  // attempts point at (qref, lib/testHistoryCompact.ts) takes them with it, so
  // no pointer is ever left without its target.
  const tests = Array.isArray(payload.completedTests) ? (payload.completedTests as SessionLike[]).slice() : null;
  if (tests) {
    const pointers = new Map<string, number[]>();
    tests.forEach((s, i) => {
      if (s && typeof s.qref === "string") {
        const list = pointers.get(s.qref) ?? [];
        list.push(i);
        pointers.set(s.qref, list);
      }
    });
    const strip = (i: number) => {
      const s = tests[i];
      if (!s || !Array.isArray(s.questions) || s.questions.length === 0) return;
      const old = firestoreSize(s);
      const { qref: _qref, ...rest } = s;
      const next = { ...rest, questions: [] };
      tests[i] = next;
      size -= old - firestoreSize(next);
      testsTrimmed++;
    };
    // The array is oldest first.
    for (let i = 0; i < tests.length && size > budget; i++) {
      const s = tests[i];
      if (!s) continue;
      if (typeof s.id === "string") for (const j of pointers.get(s.id) ?? []) strip(j);
      strip(i);
    }
  }

  // 2. Oldest training answers go next (the array is oldest first).
  let history = Array.isArray(payload.trainingAnswerHistory) ? (payload.trainingAnswerHistory as unknown[]) : null;
  if (history && size > budget) {
    let cut = 0;
    while (cut < history.length && size > budget) {
      size -= firestoreSize(history[cut]);
      cut++;
    }
    history = history.slice(cut);
    historyDropped = cut;
  }

  const out = { ...payload } as P;
  if (tests && testsTrimmed > 0) (out as Record<string, unknown>).completedTests = tests;
  if (history && historyDropped > 0) (out as Record<string, unknown>).trainingAnswerHistory = history;
  return { payload: out, before, after: firestoreSize(out), testsTrimmed, historyDropped };
}

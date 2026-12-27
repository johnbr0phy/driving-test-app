import { BasicsSkillState, DrillState, QuestionTally, TestResultV2, TestSessionV2 } from "./types";
import { creditFirstQuestion, withoutFirstQuestion } from "../firstQuestionCredit";
import type { PendingFirstAnswer, V2Data } from "@/store/useV2Store";

// Pure merge of two copies of the v2 store (this device and the account),
// kept free of Firebase imports so it can be tested in isolation.

/** Keep only current progress fields when reading older account or device saves. */
export function pickV2Data({ sessions, results, drills, basics, questionStats, firstQuestions }: V2Data): V2Data {
  return { sessions, results, drills, basics, questionStats: questionStats ?? {}, firstQuestions: firstQuestions ?? {} };
}

function answeredCount(s: TestSessionV2) {
  return s.stages.reduce((n, st) => n + Object.keys(st.answers).length, 0);
}

function mergeDrill(a: DrillState | undefined, b: DrillState | undefined): DrillState {
  if (!a) return b!;
  if (!b) return a;
  const masteredIds = Array.from(new Set([...a.masteredIds, ...b.masteredIds]));
  const newer = a.seen >= b.seen ? a : b;
  return {
    masteredIds,
    ...(a.pendingAttemptOnly && b.pendingAttemptOnly ? { pendingAttemptOnly: true as const } : {}),
    wrongQueue: newer.wrongQueue.filter((id) => !masteredIds.includes(id)),
    seen: Math.max(a.seen, b.seen),
    correct: Math.max(a.correct, b.correct),
  };
}

/** The original answer mutation, also used to replay a fresh landing answer
 * against an authoritative account load. No analytics are emitted here. */
export function applyDrillAnswer(data: V2Data, key: string, questionId: string, correct: boolean, base?: DrillState) {
  const d = data.drills[key] ?? base ?? { masteredIds: [], wrongQueue: [], seen: 0, correct: 0 };
  const wrongQueue = d.wrongQueue.filter((id) => id !== questionId);
  const next: DrillState = correct
    ? { masteredIds: d.masteredIds.includes(questionId) ? d.masteredIds : [...d.masteredIds, questionId], wrongQueue, seen: d.seen + 1, correct: d.correct + 1 }
    : { masteredIds: d.masteredIds, wrongQueue: [...wrongQueue, questionId], seen: d.seen + 1, correct: d.correct };
  const examId = key.split(":")[0];
  const forExam = data.questionStats?.[examId] ?? {};
  const tally = forExam[questionId] ?? { n: 0, w: 0 };
  return {
    drills: { ...data.drills, [key]: next },
    questionStats: { ...data.questionStats, [examId]: { ...forExam, [questionId]: { n: tally.n + 1, w: tally.w + (correct ? 0 : 1) } } },
  };
}

/** A remote-authoritative load must not resurrect stale pre-reset progress.
 * It must, however, keep a real opener answered on this landing in this
 * page session. Only replay an attempt that belongs to the loading account. */
export function replayFirstAnswers(data: V2Data, pending: Record<string, PendingFirstAnswer>, uid: string): V2Data {
  let next = data;
  for (const [examId, answer] of Object.entries(pending ?? {})) {
    if ((answer.uid !== null && answer.uid !== uid) || next.firstQuestions?.[examId]) continue;
    next = {
      ...next,
      ...applyDrillAnswer(next, answer.key, answer.questionId, answer.correct),
      firstQuestions: creditFirstQuestion(next.firstQuestions, examId, { step: answer.key, question: answer.questionId }),
    };
  }
  return next;
}

/** An overlapping tab can save an older snapshot after the opener was
 * earned elsewhere. Preserve the earned credit and its real attempt in
 * the same transaction, without unioning unrelated deleted progress. */
export function preserveRemoteFirstAnswers(local: V2Data, remote: Partial<V2Data> | undefined, deletingExam?: string): V2Data {
  let next = local;
  for (const [examId, opener] of Object.entries(remote?.firstQuestions ?? {})) {
    if (examId === deletingExam || next.firstQuestions?.[examId]) continue;
    const step = typeof opener.step === "string" ? opener.step : undefined;
    const savedDrill = step ? remote?.drills?.[step] : undefined;
    const savedTally = remote?.questionStats?.[examId]?.[opener.question];
    const oldDrill = step ? next.drills[step] : undefined;
    const oldTally = next.questionStats?.[examId]?.[opener.question];
    const patch: Partial<V2Data> = {};
    if (step && savedDrill && !oldDrill?.masteredIds.includes(opener.question) && !oldDrill?.wrongQueue.includes(opener.question)) {
      const mastered = savedDrill.masteredIds.includes(opener.question);
      if (mastered || savedDrill.wrongQueue.includes(opener.question)) {
        const drill = oldDrill ?? { masteredIds: [], wrongQueue: [], seen: 0, correct: 0 };
        patch.drills = { ...next.drills, [step]: {
          ...drill,
          masteredIds: mastered ? [...drill.masteredIds, opener.question] : drill.masteredIds,
          wrongQueue: mastered ? drill.wrongQueue : [...drill.wrongQueue, opener.question],
          seen: Math.max(drill.seen, 1),
          correct: Math.max(drill.correct, mastered ? 1 : 0),
        } };
      }
    }
    if (savedTally) {
      patch.questionStats = { ...next.questionStats, [examId]: { ...next.questionStats?.[examId], [opener.question]: {
        n: Math.max(oldTally?.n ?? 0, savedTally.n),
        w: Math.max(oldTally?.w ?? 0, savedTally.w),
      } } };
    }
    next = { ...next, ...patch, firstQuestions: creditFirstQuestion(next.firstQuestions, examId, opener) };
  }
  return next;
}

/**
 * Combine this device's data with the account's. Nothing is lost:
 * results and mastered questions are unions, the further-along copy of an
 * in-progress test wins, and a test already finished elsewhere is dropped.
 */
export function mergeV2(local: V2Data, remote: V2Data): V2Data {
  const results: TestResultV2[] = [];
  const seen = new Set<string>();
  for (const r of [...remote.results, ...local.results]) {
    const k = `${r.key}@${r.completedAt}`;
    if (!seen.has(k)) {
      seen.add(k);
      results.push(r);
    }
  }

  const drills: Record<string, DrillState> = {};
  for (const k of new Set([...Object.keys(local.drills), ...Object.keys(remote.drills)])) {
    drills[k] = mergeDrill(local.drills[k], remote.drills[k]);
  }

  // The higher-seen drill can lack the other device's first wrong answer.
  // Keep the newly earned opener in the retry queue, unless already mastered.
  // Do not union unrelated old wrong queues or undo a subsequent drill reset.
  for (const [source, other] of [[local, remote], [remote, local]]) {
    for (const [examId, opener] of Object.entries(source.firstQuestions ?? {})) {
      if (other.firstQuestions?.[examId] || typeof opener.step !== "string") continue;
      const drill = drills[opener.step];
      if (source.drills[opener.step]?.wrongQueue.includes(opener.question) && drill &&
          !drill.masteredIds.includes(opener.question) && !drill.wrongQueue.includes(opener.question)) {
        drills[opener.step] = { ...drill, wrongQueue: [...drill.wrongQueue, opener.question] };
      }
    }
  }

  const sessions: Record<string, TestSessionV2> = {};
  for (const k of new Set([...Object.keys(local.sessions), ...Object.keys(remote.sessions)])) {
    const a = local.sessions[k];
    const b = remote.sessions[k];
    const pick = !a ? b : !b ? a : a.stage !== b.stage ? (a.stage > b.stage ? a : b) : answeredCount(a) >= answeredCount(b) ? a : b;
    const finishedLater = results.some((r) => r.key === pick.key && r.completedAt > pick.startedAt);
    if (!finishedLater) sessions[k] = pick;
  }

  // A skill learned on either side stays learned; keep the earlier completion.
  const basics: Record<string, BasicsSkillState> = {};
  for (const k of new Set([...Object.keys(local.basics ?? {}), ...Object.keys(remote.basics ?? {})])) {
    const a = local.basics?.[k];
    const b = remote.basics?.[k];
    basics[k] = !a ? b! : !b ? a : a.completedAt <= b.completedAt ? a : b;
  }

  // Both copies may hold the same answers, so a tally keeps the larger count.
  const questionStats: Record<string, Record<string, QuestionTally>> = {};
  for (const examId of new Set([...Object.keys(local.questionStats ?? {}), ...Object.keys(remote.questionStats ?? {})])) {
    const a = local.questionStats?.[examId] ?? {};
    const b = remote.questionStats?.[examId] ?? {};
    const merged: Record<string, QuestionTally> = {};
    for (const id of new Set([...Object.keys(a), ...Object.keys(b)])) {
      merged[id] = { n: Math.max(a[id]?.n ?? 0, b[id]?.n ?? 0), w: Math.max(a[id]?.w ?? 0, b[id]?.w ?? 0) };
    }
    questionStats[examId] = merged;
  }

  return { sessions, results, drills, basics, questionStats, firstQuestions: { ...local.firstQuestions, ...remote.firstQuestions } };
}

/** The same data with one exam's progress removed. */
export function withoutExamV2(data: V2Data, examId: string): V2Data {
  const questionStats = { ...(data.questionStats ?? {}) };
  delete questionStats[examId];
  return {
    sessions: Object.fromEntries(Object.entries(data.sessions).filter(([, v]) => v.examId !== examId)),
    results: data.results.filter((r) => r.examId !== examId),
    drills: Object.fromEntries(Object.entries(data.drills).filter(([k]) => !k.startsWith(`${examId}:`))),
    basics: Object.fromEntries(Object.entries(data.basics ?? {}).filter(([k]) => !k.startsWith(`${examId}:`))),
    questionStats,
    firstQuestions: withoutFirstQuestion(data.firstQuestions, examId),
  };
}

type MapKey = "sessions" | "drills" | "basics" | "questionStats" | "firstQuestions";
const MAP_KEYS: MapKey[] = ["sessions", "drills", "basics", "questionStats", "firstQuestions"];

/**
 * Re-apply what changed on this device while the account copy was loading.
 * V2Sync takes a snapshot (`before`), awaits the account, then writes the
 * merged copy back; anything done in between (a test started with Start
 * module or a drill answer) is in `after` but not in `before`, and
 * would otherwise be overwritten: the test you just started vanished and the
 * start screen came back. Entries that changed win, entries removed during
 * the load are removed, and new results are added.
 */
export function withLocalChanges(merged: V2Data, before: V2Data, after: V2Data): V2Data {
  const out: V2Data = { ...merged };
  for (const key of MAP_KEYS) {
    if (before[key] === after[key]) continue;
    const b = (before[key] ?? {}) as Record<string, unknown>;
    const a = (after[key] ?? {}) as Record<string, unknown>;
    if (a === b) continue;
    const next = { ...((merged[key] ?? {}) as Record<string, unknown>) };
    for (const k of Object.keys(a)) if (a[k] !== b[k]) next[k] = a[k];
    for (const k of Object.keys(b)) if (!(k in a)) delete next[k];
    (out as Record<MapKey, unknown>)[key] = next;
  }
  if (after.results !== before.results) {
    const known = new Set(before.results);
    const added = after.results.filter((r) => !known.has(r));
    const ids = new Set(merged.results.map((r) => `${r.examId}|${r.completedAt}`));
    out.results = [...merged.results, ...added.filter((r) => !ids.has(`${r.examId}|${r.completedAt}`))];
  }
  return out;
}

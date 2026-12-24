import { queueAchievementCelebration } from "@/lib/achievementCelebration";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { creditFirstQuestion, type FirstQuestionCredit, type FirstQuestionCredits } from "@/lib/firstQuestionCredit";
import { applyDrillAnswer, withoutExamV2 } from "@/lib/v2/merge";
import { BasicsSkillState, DrillState, QuestionTally, TestResultV2, TestSessionV2 } from "@/lib/v2/types";
import { EMPTY_DRILL } from "@/lib/v2/training";
import { isAnswered } from "@/lib/v2/grading";
import { trackFunnelStep } from "@/lib/funnel";
import { trackQuestionsAnswered } from "@/lib/analytics";

/** Ids of the items a session has an answer for, across its modules. */
function answeredIds(session: TestSessionV2 | undefined): Set<string> {
  const ids = new Set<string>();
  for (const st of session?.stages ?? []) for (const [id, a] of Object.entries(st.answers)) if (isAnswered(a)) ids.add(id);
  return ids;
}

/** Drill and Basics keys are `${examId}:${...}` (drillKey, basicsKey). */
const examOf = (key: string) => key.split(":")[0];

/**
 * v2 store: full-length sectioned tests and domain drills for the v2 exams.
 * Deliberately separate from useStore (DMV + registry exams). Persisted to
 * localStorage under its own key and mirrored to the `v2` field of the
 * signed-in user's Firestore document by lib/v2/sync.ts.
 */
interface V2State {
  sessions: Record<string, TestSessionV2>;
  results: TestResultV2[];
  drills: Record<string, DrillState>;
  /** Learned Basics skills, keyed by lib/v2/basics basicsKey(). */
  basics: Record<string, BasicsSkillState>;
  goals: Record<string, number>;
  /** Drill answers per question, by exam then question id (the stats page and Common Mistakes). */
  questionStats: Record<string, Record<string, QuestionTally>>;
  /** Account this local copy was last synced with (null = guest data). */
  syncedUid: string | null;
  firstQuestions: FirstQuestionCredits;
  /** Fresh answers on a landing before the dashboard account load. Not persisted. */
  pendingFirstAnswers: Record<string, PendingFirstAnswer>;

  putSession: (session: TestSessionV2) => void;
  removeSession: (key: string) => void;
  addResult: (result: TestResultV2) => void;
  /** base: the state to build on when the key has none yet (a carried-over drill). */
  answerDrill: (key: string, questionId: string, correct: boolean, base?: DrillState, first?: { uid: string | null }) => void;
  restoreFirstQuestion: (examId: string, opener: FirstQuestionCredit) => void;
  resetDrill: (key: string) => void;
  /** Seed drills that have no state yet (v1 progress carried over); existing drills are left alone. */
  seedDrills: (patch: Record<string, DrillState>) => void;
  completeBasics: (key: string, state: Omit<BasicsSkillState, "done" | "completedAt">) => void;
  /** Delete one exam's sessions, results, drills and goal. */
  resetExam: (examId: string) => void;
  setGoal: (examId: string, goal: number) => void;
  /** Replace the synced data (sessions, results, drills, goals) wholesale. */
  replaceData: (data: V2Data, syncedUid: string | null) => void;
}

export type V2Data = Pick<V2State, "sessions" | "results" | "drills" | "basics" | "goals" | "questionStats" | "firstQuestions">;
export type PendingFirstAnswer = { uid: string | null; key: string; questionId: string; correct: boolean };
export const EMPTY_V2: V2Data = { sessions: {}, results: [], drills: {}, basics: {}, goals: {}, questionStats: {}, firstQuestions: {} };

export const useV2Store = create<V2State>()(
  persist(
    (set, get) => ({
      sessions: {},
      results: [],
      drills: {},
      basics: {},
      goals: {},
      questionStats: {},
      firstQuestions: {},
      pendingFirstAnswers: {},
      syncedUid: null,

      putSession: (session) => {
        // Count each item when it is first answered, not when the test is
        // handed in (most people who start a test never finish it).
        const fresh = answeredIds(session).size - answeredIds(get().sessions[session.key]).size;
        if (fresh > 0) trackQuestionsAnswered(fresh, session.examId);
        set((s) => ({ sessions: { ...s.sessions, [session.key]: session } }));
      },
      removeSession: (key) =>
        set((s) => {
          const sessions = { ...s.sessions };
          delete sessions[key];
          return { sessions };
        }),
      addResult: (result) => {
        queueAchievementCelebration(`v2:${result.key}:${result.completedAt}`);
        // Items answered in the session were counted as they were given (putSession).
        const counted = answeredIds(get().sessions[result.key]).size;
        trackQuestionsAnswered(Math.max(0, result.items.filter((i) => isAnswered(i.answer)).length - counted), result.examId);
        set((s) => ({ results: [...s.results, result] }));
      },

      answerDrill: (key, questionId, correct, base, first) => {
        const examId = examOf(key);
        trackQuestionsAnswered(1, examId);
        set((s) => {
          // The landing may be the first V2 page since an account switch.
          // Never write this answer into another person's cached progress.
          const switched = first && s.syncedUid && s.syncedUid !== first.uid;
          const data = switched ? EMPTY_V2 : s;
          const patch = applyDrillAnswer(data, key, questionId, correct, switched ? undefined : base);
          if (!first) return patch;
          const pending = { ...(switched ? {} : s.pendingFirstAnswers) };
          if (!data.firstQuestions[examId]) pending[examId] = { uid: first.uid, key, questionId, correct };
          return {
            ...(switched ? { ...EMPTY_V2, syncedUid: null } : {}),
            ...patch,
            firstQuestions: creditFirstQuestion(data.firstQuestions, examId, { step: key, question: questionId }),
            pendingFirstAnswers: pending,
          };
        });
      },
      restoreFirstQuestion: (examId, opener) => set((s) => ({ firstQuestions: creditFirstQuestion(s.firstQuestions, examId, opener) })),
      resetDrill: (key) => set((s) => ({ drills: { ...s.drills, [key]: EMPTY_DRILL } })),
      seedDrills: (patch) =>
        set((s) => {
          const add = Object.fromEntries(Object.entries(patch).filter(([k]) => !s.drills[k]));
          return Object.keys(add).length ? { drills: { ...s.drills, ...add } } : {};
        }),
      completeBasics: (key, state) => {
        trackFunnelStep("answered");
        trackQuestionsAnswered(state.total, examOf(key));
        set((s) => ({ basics: { ...s.basics, [key]: { ...state, done: true, completedAt: new Date().toISOString() } } }));
      },
      resetExam: (examId) => set((s) => {
        const pendingFirstAnswers = { ...s.pendingFirstAnswers };
        delete pendingFirstAnswers[examId];
        return { ...withoutExamV2(s, examId), pendingFirstAnswers };
      }),
      setGoal: (examId, goal) => set((s) => ({ goals: { ...s.goals, [examId]: goal } })),
      replaceData: (data, syncedUid) => set({ ...EMPTY_V2, ...data, syncedUid, pendingFirstAnswers: {} }),
    }),
    {
      name: "tigertest-v2",
      storage: createJSONStorage(() => localStorage),
      version: 1,
      partialize: ({ pendingFirstAnswers: _pending, ...rest }) => rest,
    }
  )
);

/** Latest result per test, newest first. */
export function resultsForExam(results: TestResultV2[], examId: string): TestResultV2[] {
  return results.filter((r) => r.examId === examId).sort((a, b) => b.completedAt.localeCompare(a.completedAt));
}

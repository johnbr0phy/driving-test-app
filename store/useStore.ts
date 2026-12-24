import { creditFirstQuestion, type FirstQuestionCredit, type FirstQuestionCredits } from "@/lib/firstQuestionCredit";
import { isMcpProgressConflict, pauseCatalogWrites, captureMcpProgressRevision, assertMcpProgressRevision, throwIfMcpProgressConflict, mcpProgressRevisionChanged, rebaseMcpProgress } from '@/lib/mcpProgressGuard';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Question, TestSession, UserAnswer, TestAttemptStats, QuestionPerformance, Subscription } from '@/types';
import { doc, updateDoc, runTransaction } from 'firebase/firestore';
import { compactCompletedTests, expandCompletedTests } from '@/lib/testHistoryCompact';
import { catalogStats, matchesWrite, reconcileCatalog, syncedAnswers } from '@/lib/reconcileCatalog';
import { fitUserDocPayload } from '@/lib/userDocBudget';
import { reportSyncError, reportSyncRecovery } from '@/lib/syncErrorReport';
import { createSaveQueue } from '@/lib/saveQueue';
import { getAccountDoc, readAccount, QUIET_RETRY_DELAY_MS, QUIET_RETRY_TIMEOUT_MS } from '@/lib/accountLoad';
import { Region, isRegion } from "@/lib/region";
import { auth, db } from '@/lib/firebase';
import { trackQuestionsAnswered } from '@/lib/analytics';
import { splitLegacySets } from '@/lib/legacySetSplits';
import { applyLegacyIdMoves } from '@/lib/legacyIdMoves';
import { queueAchievementCelebration } from '@/lib/achievementCelebration';
import { dmvSetUnlocked, dmvTestUnlocked } from '@/lib/dmvAccess';
import { isLanguage, type Language, type TestLanguage } from '@/i18n';
import { interfaceLanguage, languageIsChosen, writeLanguageCookie } from '@/lib/language';
import { examAnalyticsKey, examFamilyId, examTestIds, examTestLength, getExamById, getExamByStateCode, getExamForQuestionId, getExamForSetId, getExamForTestId, getExamTrainingSetSize, isExamQuestionId } from '@/lib/exams';

/**
 * Non-DMV exams share the store but are namespaced by ID range and stored
 * under a pseudo state code (CDL 100s, HTL 200s, CST 300s, CRCST 400s;
 * see lib/exams.ts).
 */
const examStateForTestId = (testId: number, selectedState: string | null): string => {
  const exam = getExamForTestId(testId);
  if (exam) return exam.stateCode;
  return selectedState || 'CA';
};

// Current data version - increment this when question data changes
const DATA_VERSION = 2;

/**
 * Does a Firestore user document hold progress worth protecting? Used before
 * a guest session is converted into an account: if the account already has
 * anything saved, the user must choose rather than have guest data overwrite
 * it. Training-set mastery, in-progress tests and answer history count too;
 * an exam-only account (no DMV state, no finished test yet) has nothing else.
 */
export function userDataHasProgress(data: Record<string, unknown> | undefined): boolean {
  if (!data) return false;
  const d = data as {
    completedTests?: unknown[];
    testAttempts?: unknown[];
    training?: { totalCorrectAllTime?: number };
    trainingSets?: Record<string, { masteredIds?: unknown[]; wrongQueue?: unknown[] }>;
    currentTests?: Record<string, { answers?: Record<string, unknown> }>;
    trainingAnswerHistory?: unknown[];
    selectedState?: string | null;
    subscription?: { isPremium?: boolean };
  };
  const hasCompletedTests = (d.completedTests?.length ?? 0) > 0;
  const hasTestAttempts = (d.testAttempts?.length ?? 0) > 0;
  const hasTrainingProgress = (d.training?.totalCorrectAllTime ?? 0) > 0;
  const hasTrainingSets = Object.values(d.trainingSets ?? {}).some(
    (s) => (s?.masteredIds?.length ?? 0) > 0 || (s?.wrongQueue?.length ?? 0) > 0
  );
  const hasInProgressTests = Object.values(d.currentTests ?? {}).some(
    (t) => Object.keys(t?.answers ?? {}).length > 0
  );
  const hasAnswerHistory = (d.trainingAnswerHistory?.length ?? 0) > 0;
  const hasSelectedState = !!d.selectedState;
  const hasPremium = d.subscription?.isPremium === true;
  return (
    hasCompletedTests ||
    hasTestAttempts ||
    hasTrainingProgress ||
    hasTrainingSets ||
    hasInProgressTests ||
    hasAnswerHistory ||
    hasSelectedState ||
    hasPremium
  );
}


// The test as its page holds it: setAnswer rebuilds the store's entry from it
// when the store's copy is gone or is a different test (see setAnswer).
export interface PageTest {
  questions: Question[];
  answers: { [key: number]: string };
  startedAt?: Date | null;
}

// Keeps only in-progress tests that can be resumed: an entry without its
// questions (answers alone, stored before Dec 11, 2026) crashed the dashboards
// and broke saves, so it is dropped wherever currentTests is read in.
export function usableCurrentTests<T>(tests: Record<string, T> | null | undefined): Record<string, T> {
  const out: Record<string, T> = {};
  for (const [id, test] of Object.entries(tests ?? {})) {
    const questions = (test as { questions?: unknown } | null)?.questions;
    if (Array.isArray(questions) && questions.length > 0) out[id] = test;
  }
  return out;
}

interface AppState {

  // Language
  /**
   * The person's own interface language (contexts/LanguageContext.tsx). Until
   * they pick one (languageChosen) pages use their country's language instead;
   * a stored language other than English predates the flag and counts as picked.
   */
  language: Language;
  languageChosen: boolean;
  setLanguage: (lang: Language) => void;
  /**
   * The language each test's questions are in, picked on its dashboard, keyed
   * by exam id ("dmv" for the DMV). Only languages the exam exists in are
   * offered; with no pick the questions follow `language` when the exam has
   * it, else its own language (hooks/useTestLanguage.ts).
   */
  testLanguages: Partial<Record<string, TestLanguage>>;
  setTestLanguage: (examId: string, lang: TestLanguage) => void;

  // Guest mode
  isGuest: boolean;
  startGuestSession: () => void;

  // Selected state
  selectedState: string | null;
  setSelectedState: (state: string) => void;

  // Current test sessions (supports multiple in-progress tests)
  currentTests: {
    [testId: number]: {
      questions: Question[];
      answers: { [key: number]: string };
      startedAt: Date | null;
    };
  };
  getCurrentTest: (testId: number) => { questions: Question[]; answers: { [key: number]: string }; startedAt: Date | null } | undefined;
  startTest: (testId: number, questions: Question[]) => void;
  setAnswer: (testId: number, questionIndex: number, answer: string, page?: PageTest) => void;
  clearCurrentTest: (testId: number) => void;

  // Completed tests (full history)
  completedTests: TestSession[];
  completeTest: (testId: number, score: number, questions: Question[], answers: { [key: number]: string }) => void;
  getTestSession: (testId: number) => TestSession | undefined;

  // Test attempt statistics (first/best scores)
  testAttempts: TestAttemptStats[];
  getTestAttemptStats: (testId: number) => TestAttemptStats | undefined;
  getTestAverageScore: (testId: number) => number;
  isTestUnlocked: (testId: number) => boolean;

  // Training mode (for onboarding)
  training: {
    questionsAnswered: string[];
    correctCount: number;
    incorrectCount: number;
    currentStreak: number;
    bestStreak: number;
    totalCorrectAllTime: number;
    masteredQuestionIds: string[];
    lastQuestionId: string | null;
  };
  answerTrainingQuestion: (questionId: string, isCorrect: boolean) => void;
  resetTrainingSession: () => void;
  resetMasteredQuestions: () => void;

  // Training sets (post-onboarding)
  trainingSets: {
    [setId: number]: {
      masteredIds: string[];
      wrongQueue: string[];  // Questions answered wrong, to be asked later
    };
  };
  answerTrainingSetQuestion: (setId: number, questionId: string, isCorrect: boolean, firstQuestionExamId?: string) => void;
  firstQuestions: FirstQuestionCredits;
  restoreFirstQuestion: (examId: string, opener: FirstQuestionCredit) => void;
  getTrainingSetProgress: (setId: number) => { correct: number; total: number; complete: boolean };
  /** Clears a set, or only the given question IDs (one part of a split set). */
  resetTrainingSet: (setId: number, onlyIds?: string[]) => void;
  /** Replace (or, with undefined, remove) whole training sets; see lib/testSetMigration.ts. */
  patchTrainingSets: (patch: Record<number, { masteredIds: string[]; wrongQueue: string[] } | undefined>) => void;

  // Training answer history (for question performance tracking)
  trainingAnswerHistory: { questionId: string; isCorrect: boolean; answeredAt?: string }[];

  // Activity tracking for DAU
  activeDates: string[];

  // Onboarding
  isOnboardingComplete: () => boolean;

  // Progress stats
  getProgress: () => {
    testsCompleted: number;
    questionsAnswered: number;
    totalCorrect: number;
    accuracy: number;
    averageScore: number;
  };
  getPassProbability: () => number;
  // Registry exams (HTL, CST, CRCST): progress and pass probability by exam id
  getExamProgress: (examId: string) => {
    testsCompleted: number;
    questionsAnswered: number;
    totalCorrect: number;
    accuracy: number;
    averageScore: number;
  };
  getExamPassProbability: (examId: string) => number;
  // stateCode overrides the selected DMV state (e.g. "HTL" for the HTL exam).
  getQuestionPerformance: (stateCode?: string) => QuestionPerformance[];

  // Firebase sync
  userId: string | null;
  photoURL: string | null;
  emailConsent: boolean;
  /**
   * The current test: "dmv", a registry exam family or a v2 exam, whichever
   * dashboard this person opened last. The header logo goes to its dashboard
   * (hooks/useHomePath.ts), and the welcome and lifecycle emails talk about it.
   * Synced to the account; primaryExamAt (ms) lets the newer visit win when
   * a device and the account disagree.
   */
  primaryExam: string | null;
  primaryExamAt: number;
  setPrimaryExam: (examId: string) => void;
  /**
   * The country picked with the CountryPills (lib/region.ts): which country's
   * homepage and tests come first. Synced to the account like primaryExam, so
   * a choice follows the person to a new device; regionAt (ms) lets the newer
   * pick win. The tt-region cookie is what middleware reads; CountryPills keeps
   * it in step with this. A location guess is never stored here.
   */
  region: Region | null;
  regionAt: number;
  setRegion: (region: Region) => void;
  /**
   * Study state per exam family with state variants, e.g. { realestate: "CA" }.
   * "GENERAL" means the national bank was chosen on purpose. Separate from the
   * DMV selectedState: picking California real estate never changes DMV.
   */
  examStates: Record<string, string>;
  setExamState: (familyId: string, code: string) => void;
  /**
   * Exam families whose dashboard this browser has opened (the landing CTA's
   * "Start practicing"). Landing pages and headers show "Go to Dashboard" and
   * "Sign up to save" only for these, so starting CDL never makes the DMV, or
   * any other exam, look started. Local only: progress covers other devices.
   */
  startedExams: string[];
  markExamStarted: (examId: string) => void;
  setUserId: (userId: string | null) => void;
  setPhotoURL: (photoURL: string | null) => void;
  setEmailConsent: (consent: boolean) => void;
  // quiet: the store's own one retry after a failed first read (see loadRetrying).
  loadUserData: (userId: string, quiet?: boolean) => Promise<void>;
  /** null: the account could not be read in time, so it is unknown whether it holds progress. */
  checkUserHasData: (userId: string) => Promise<boolean | null>;
  saveToFirestore: () => Promise<void>;
  /** The write behind saveToFirestore. Call saveToFirestore, which queues it. */
  writeSnapshot: (snapshot: AppState, seq: number) => Promise<void>;
  resetAllData: () => void;
  /** Delete one test's progress: "dmv" (state choice included) or a registry exam family id. */
  resetExamData: (examId: string) => void;
  clearAllDataOnLogout: () => void;

  // Guest to user conversion
  convertGuestToUser: (userId: string) => Promise<void>;

  // Super Amazing Mode adoption tracking. The fireworks themselves run off a
  // localStorage flag (components/SuperAmazingFireworks.tsx); this mirrors the
  // toggle into Firestore so adoption shows up in the admin dashboard.
  superAmazing: {
    enabled: boolean;
    firstEnabledAt: string | null;
    lastToggledAt: string | null;
  };
  setSuperAmazingEnabled: (enabled: boolean) => void;

  /**
   * When the user first hit 8/8. Super Amazing Mode is an achievement, so this
   * latches once and is never cleared by retaking a test, retraining, resetting
   * progress or switching state. Only signing out clears it, because the next
   * person on the device has not earned it.
   */
  superAmazingUnlockedAt: string | null;
  /**
   * Which dashboards have been all green, keyed "dmv", a registry exam id, or
   * "v2:<examId>", each with when it first happened. The toggle on a dashboard
   * only works once that dashboard is in here; superAmazingUnlockedAt stays the
   * first unlock anywhere (email and admin read it) but never unlocks a switch
   * by itself. Same latching and clearing rules as superAmazingUnlockedAt.
   */
  superAmazingUnlocks: Record<string, string>;
  unlockSuperAmazing: (dashboardKey: string) => void;

  // Subscription/Premium
  subscription: Subscription;
  hasPremiumAccess: () => boolean;
  setPremiumStatus: (status: { isPremium: boolean; purchasedAt: string; stripeCustomerId: string; stripePaymentId: string }) => void;
  isTrainingSetUnlocked: (setId: number) => boolean;

  // True once loadUserData() has resolved against Firestore. Lets gated UI
  // (e.g., dashboard onboarding redirect) wait for the real value instead of
  // bouncing logged-in users on a fresh browsing context where localStorage
  // is empty but Firestore has their state.
  firestoreLoaded: boolean;
  // The account this browser's progress was read from (or created for) this
  // page load. saveToFirestore writes only when it equals userId, so a store
  // that has not loaded the account yet (empty, a guest's, another user's)
  // can never overwrite it. Not persisted: every load re-reads the account.
  loadedUid: string | null;
  // Saves to the account that failed in a row (0 after one that worked). Never
  // stored: components/SyncNotice.tsx tells the person once it reaches 3.
  syncFailures: number;
  // True while the store retries a failed first account read by itself.
  // Nothing says the load failed until that retry has failed too, so a
  // momentary failure is never shown. Never stored.
  loadRetrying: boolean;
  markAccountLoaded: (userId: string) => void;
}

// completedTests as it is written to the account: dates as ISO strings, and
// older attempts of a test pointing at its latest one instead of repeating its
// 50 questions (lib/testHistoryCompact.ts; nothing is dropped). The array only
// changes when a test is finished, and every answer saves, so the result is
// kept per array.
let storedTestsCache: { source: TestSession[]; sessions: TestSession[]; stored: unknown[] } | null = null;
function storedCompletedTests(completedTests: TestSession[]): unknown[] {
  // Reused only for the very same array holding the very same sessions.
  const hit = storedTestsCache;
  if (
    hit &&
    hit.source === completedTests &&
    hit.sessions.length === completedTests.length &&
    hit.sessions.every((session, i) => session === completedTests[i])
  ) {
    return hit.stored;
  }
  const stored = compactCompletedTests(completedTests.map(test => ({
    ...test,
    startedAt: test.startedAt instanceof Date ? test.startedAt.toISOString() : test.startedAt,
    completedAt: test.completedAt instanceof Date ? test.completedAt.toISOString() : test.completedAt,
    answers: test.answers.map(a => ({
      ...a,
      answeredAt: a.answeredAt instanceof Date ? a.answeredAt.toISOString() : a.answeredAt,
    })),
  })));
  storedTestsCache = { source: completedTests, sessions: [...completedTests], stored };
  return stored;
}

// The save queue (see saveToFirestore and lib/saveQueue.ts).
// The writer is attached below the store, which it belongs to.
// Snapshots are numbered in the order they were taken. Two saves can still be
// in flight together (a stalled one, or one started as the page is hidden), and
// a transaction that loses a race is re-run by Firestore: before it writes, it
// checks that no newer snapshot from this page has already been saved.
interface NumberedSnapshot { state: AppState; seq: number }
let snapshotSeq = 0;
let savedSeq = 0;
let writingSeq = 0;
// The local side of the last successful save. Changes from other devices
// remain remote edits on subsequent saves until this page loads them.
type CatalogBase = { uid: string; data: Record<string, unknown>; exists: boolean };
let catalogBase: CatalogBase | undefined;
let pendingWrite: { seq: number; base: CatalogBase; payload: Record<string, unknown> } | undefined;
// Online, the notice, inline retry buttons and auth can all request the same
// read. Share the entire operation, including applying the result and reporting.
let loadingAccount: { uid: string; session: typeof auth.currentUser; done: Promise<void> } | undefined;
function loadOnce(uid: string, load: (current: () => boolean) => Promise<void>) {
  const session = auth?.currentUser;
  if (session === null || (session && session.uid !== uid)) return Promise.resolve();
  if (loadingAccount?.uid === uid && loadingAccount.session === session) return loadingAccount.done;
  const current = () => auth?.currentUser === session && loadingAccount?.done === done;
  const done: Promise<void> = load(current).finally(() => {
    if (loadingAccount?.done === done) loadingAccount = undefined;
  });
  loadingAccount = { uid, session, done };
  return done;
}

// Accounts whose failed first read this page has already retried quietly.
const quietRetried = new Set<string>();
// After a failed save, the store saves again by itself (scheduleResave).
let cancelResave: (() => void) | undefined;

/**
 * A failed save is progress that is only on this device until the next save
 * works, and the next save used to wait for the next answer. Save again by
 * itself: when the browser comes back online, or after 10 s, 20 s, 40 s ...
 * (at most 5 minutes) while saves keep failing. One pending retry at a time;
 * a save that works resets syncFailures, which ends the chain.
 */
function scheduleResave(failuresInARow: number, save: () => Promise<void>): void {
  if (typeof window === 'undefined' || cancelResave) return;
  const run = () => {
    cancelResave?.();
    void save();
  };
  const timer = setTimeout(run, Math.min(10_000 * 2 ** Math.max(0, failuresInARow - 1), 300_000));
  window.addEventListener('online', run);
  cancelResave = () => {
    clearTimeout(timer);
    window.removeEventListener('online', run);
    cancelResave = undefined;
  };
}
let writeAccount: (snapshot: AppState, seq: number) => Promise<void> = async () => {};
const saveQueue = createSaveQueue<NumberedSnapshot>(({ state, seq }) => writeAccount(state, seq));

/** Resolves once every save asked for so far has finished (or `ms` passed):
 *  sign-out waits on it so the last answers reach the account first. */
// A save waiting behind one in flight would be lost with the page: when the
// page is hidden or left, start it at once (what every save did before the queue).
if (typeof window !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') saveQueue.kick();
  });
  window.addEventListener('pagehide', () => saveQueue.kick());
}

export function flushPendingSaves(ms = 4000): Promise<void> {
  return Promise.race([saveQueue.idle(), new Promise<void>((resolve) => setTimeout(resolve, ms))]);
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial state
      language: 'en' as Language,
      languageChosen: false,
      testLanguages: {},
      isGuest: false,
      selectedState: null,
      emailConsent: true,
      primaryExam: null,
      primaryExamAt: 0,
      region: null,
      regionAt: 0,
      examStates: {},
      startedExams: [],
      currentTests: {},
      completedTests: [],
      testAttempts: [],
      training: {
        questionsAnswered: [],
        correctCount: 0,
        incorrectCount: 0,
        currentStreak: 0,
        bestStreak: 0,
        totalCorrectAllTime: 0,
        masteredQuestionIds: [],
        lastQuestionId: null,
      },
      trainingSets: {},
      trainingAnswerHistory: [],
      firstQuestions: {},
      activeDates: [],
      userId: null,
      photoURL: null,
      superAmazing: {
        enabled: false,
        firstEnabledAt: null,
        lastToggledAt: null,
      },
      superAmazingUnlockedAt: null,
      superAmazingUnlocks: {},
      subscription: {
        isPremium: false,
        purchasedAt: null,
        stripeCustomerId: null,
        stripePaymentId: null,
      },
      firestoreLoaded: false,
      loadedUid: null,
      syncFailures: 0,
      loadRetrying: false,

      // Actions
      setLanguage: (lang: Language) => {
        set({ language: lang, languageChosen: true });
        writeLanguageCookie(lang);
        // Only these fields, right away, like setRegion: a choice made before
        // the account has loaded must not wait for a full save.
        const { userId, isGuest } = get();
        if (userId && !isGuest) {
          updateDoc(doc(db, 'users', userId), { language: lang, languageChosen: true }).catch(() => {});
        }
      },

      setTestLanguage: (examId: string, lang: TestLanguage) => {
        const testLanguages = { ...get().testLanguages, [examId]: lang };
        set({ testLanguages });
        const { userId, isGuest } = get();
        if (userId && !isGuest) {
          updateDoc(doc(db, 'users', userId), { testLanguages }).catch(() => {});
        }
      },

      startGuestSession: () => {
        set({ isGuest: true });
      },

      setUserId: (userId: string | null) => {
        set({ userId });
      },

      markAccountLoaded: (userId: string) => {
        set({ loadedUid: userId });
      },

      setPhotoURL: (photoURL: string | null) => {
        set({ photoURL });
        get().saveToFirestore();
      },

      setExamState: (familyId: string, code: string) => {
        if (get().examStates[familyId] === code) return;
        set({ examStates: { ...get().examStates, [familyId]: code } });
        get().saveToFirestore();
      },

      markExamStarted: (examId: string) => {
        if (get().startedExams.includes(examId)) return;
        set({ startedExams: [...get().startedExams, examId] });
        // Synced so the settings list of your tests matches on every device.
        get().saveToFirestore();
      },

      setEmailConsent: (consent: boolean) => {
        set({ emailConsent: consent });
      },

      setPrimaryExam: (examId: string) => {
        if (get().primaryExam === examId) return;
        const primaryExamAt = Date.now();
        set({ primaryExam: examId, primaryExamAt });
        // Only these two fields, right away: a full save could run before
        // loadUserData and overwrite the account with this device's copy.
        // A guest's choice goes up with convertGuestToUser instead.
        const { userId, isGuest } = get();
        if (userId && !isGuest) {
          updateDoc(doc(db, 'users', userId), { primaryExam: examId, primaryExamAt }).catch(() => {
            // No user doc yet (brand-new account): its first full save carries it.
          });
        }
      },

      setRegion: (region: Region) => {
        const regionAt = Date.now();
        set({ region, regionAt });
        // Only these two fields, right away, for the same reason as setPrimaryExam.
        const { userId, isGuest } = get();
        if (userId && !isGuest) {
          updateDoc(doc(db, 'users', userId), { region, regionAt }).catch(() => {});
        }
      },

      setSuperAmazingEnabled: (enabled: boolean) => {
        const prev = get().superAmazing;
        if (prev.enabled === enabled) return;
        const now = new Date().toISOString();
        set({
          superAmazing: {
            enabled,
            firstEnabledAt: prev.firstEnabledAt || (enabled ? now : null),
            lastToggledAt: now,
          },
        });
        get().saveToFirestore();
      },

      /**
       * Latch the achievement the first time the user reaches 8/8. Idempotent:
       * later calls are ignored, so the timestamp keeps pointing at the moment
       * they earned it and the congratulations email can only ever fire once.
       */
      unlockSuperAmazing: (dashboardKey: string) => {
        const { superAmazingUnlockedAt, superAmazingUnlocks } = get();
        if (superAmazingUnlocks[dashboardKey]) return;
        const now = new Date().toISOString();
        set({
          superAmazingUnlockedAt: superAmazingUnlockedAt || now,
          superAmazingUnlocks: { ...superAmazingUnlocks, [dashboardKey]: now },
        });
        get().saveToFirestore();
      },

      setSelectedState: (state: string) => {
        // The landing's universal answer already belongs to every state's
        // first set. Choosing a state for the first time must keep it.
        if (!get().selectedState) {
          set({ selectedState: state });
          get().saveToFirestore();
          return;
        }
        // Clear all DMV data when switching states. Other exams (CDL, HTL)
        // are namespaced by pseudo state code / ID range and survive: a
        // histotech who later picks a DMV state must not lose their HTL
        // progress, and signing up (which sets a state) must not either.
        const { currentTests, completedTests, testAttempts, trainingSets, trainingAnswerHistory } = get();
        const isExamState = (code: string) => !!getExamByStateCode(code);
        const isExamId = (id: number) => id >= 101;
        const keptCurrentTests = Object.fromEntries(
          Object.entries(currentTests).filter(([id]) => isExamId(Number(id)))
        );
        const keptTrainingSets = Object.fromEntries(
          Object.entries(trainingSets).filter(([id]) => isExamId(Number(id)))
        );
        set({
          selectedState: state,
          // Progress is gone, so the Super Amazing gate no longer qualifies;
          // keep firstEnabledAt as the historical adoption record.
          superAmazing: { ...get().superAmazing, enabled: false },
          currentTests: keptCurrentTests,
          completedTests: completedTests.filter((t) => isExamState(t.state)),
          testAttempts: testAttempts.filter((a) => isExamState(a.state)),
          training: {
            questionsAnswered: [],
            correctCount: 0,
            incorrectCount: 0,
            currentStreak: 0,
            bestStreak: 0,
            totalCorrectAllTime: 0,
            masteredQuestionIds: [],
            lastQuestionId: null,
          },
          trainingSets: keptTrainingSets,
          trainingAnswerHistory: trainingAnswerHistory.filter(
            (h) => isExamQuestionId(h.questionId)
          ),
        });
        // Save to Firestore
        get().saveToFirestore();
      },

      getCurrentTest: (testId: number) => {
        return get().currentTests[testId];
      },

      startTest: (testId: number, questions: Question[]) => {
        set((state) => ({
          currentTests: {
            ...state.currentTests,
            [testId]: {
              questions,
              answers: {},
              startedAt: new Date(),
            },
          },
        }));
        get().saveToFirestore();
      },

      setAnswer: (testId: number, questionIndex: number, answer: string, page?: PageTest) => {
        // Count a question when it is first answered, not when the test is
        // handed in: most people who start a test leave before the end, and
        // counting on submit showed their answers as none on /admin.
        const firstAnswer = !get().currentTests[testId]?.answers?.[questionIndex];
        // The account's copy can replace this test while its page is open (a
        // load after the test was finished, cleared or started elsewhere).
        // Then the page's own test is stored again, with all its answers; never
        // answers alone: an entry with no questions or startedAt broke every
        // later save ("Unsupported field value: undefined ... currentTests",
        // Dec 10, 2026), and an answer must not land on another question list.
        const existing = get().currentTests[testId];
        const sameTest = !!existing?.questions?.length && (!page ||
          (existing.questions.length === page.questions.length &&
            existing.questions.every((q, i) => q.questionId === page.questions[i]?.questionId)));
        const base = sameTest
          ? existing
          : page?.questions?.length
            ? { questions: page.questions, answers: page.answers, startedAt: page.startedAt ?? new Date() }
            : null;
        if (base) {
          set((state) => ({
            currentTests: {
              ...state.currentTests,
              [testId]: {
                ...base,
                answers: {
                  ...base.answers,
                  [questionIndex]: answer,
                },
              },
            },
          }));
        }
        if (firstAnswer && answer) trackQuestionsAnswered(1, examAnalyticsKey(getExamForTestId(testId)));
        get().saveToFirestore();
      },

      clearCurrentTest: (testId: number) => {
        set((state) => {
          const { [testId]: removed, ...remaining } = state.currentTests;
          return { currentTests: remaining };
        });
        get().saveToFirestore();
      },

      completeTest: (testId: number, score: number, questions: Question[], answers: { [key: number]: string }) => {
        const currentState = examStateForTestId(testId, get().selectedState);
        const userAnswers: UserAnswer[] = questions.map((q, index) => ({
          questionId: q.questionId,
          userAnswer: answers[index] || '',
          isCorrect: answers[index] === q.correctAnswer,
          answeredAt: new Date(),
        }));

        const session: TestSession = {
          id: `test-${testId}-${Date.now()}`,
          testNumber: testId,
          state: currentState,
          questions,
          answers: userAnswers,
          startedAt: get().currentTests[testId]?.startedAt || new Date(),
          completedAt: new Date(),
          score,
          totalQuestions: questions.length,
        };

        // Update testAttempts stats
        const existingAttempt = get().testAttempts.find(
          (a) => a.testNumber === testId && a.state === currentState
        );

        const updatedTestAttempts = existingAttempt
          ? // Update existing attempt
            get().testAttempts.map((a) =>
              a.testNumber === testId && a.state === currentState
                ? {
                    ...a,
                    attemptCount: a.attemptCount + 1,
                    bestScore: Math.max(a.bestScore, score),
                    lastAttemptDate: new Date(),
                  }
                : a
            )
          : // Create new attempt entry
            [
              ...get().testAttempts,
              {
                testNumber: testId,
                state: currentState,
                attemptCount: 1,
                firstScore: score,
                bestScore: score,
                lastAttemptDate: new Date(),
              },
            ];

        set((state) => ({
          completedTests: [...state.completedTests, session],
          testAttempts: updatedTestAttempts,
        }));
        queueAchievementCelebration(session.id);

        // Answers were counted as they were given (setAnswer); count the rest
        // (skipped questions) now so a finished test still totals its length.
        const alreadyCounted = Object.values(get().currentTests[testId]?.answers ?? {}).filter(Boolean).length;
        // The landing comparison counts only actual answers, including any first saved on submit.
        trackQuestionsAnswered(
          Math.max(0, questions.length - alreadyCounted),
          examAnalyticsKey(getExamForTestId(testId)),
          Math.max(0, userAnswers.filter(a => a.userAnswer).length - alreadyCounted),
        );

        // Clear current test
        get().clearCurrentTest(testId);
        get().saveToFirestore();
      },

      getTestSession: (testId: number) => {
        const { completedTests, selectedState } = get();
        // Mirror completeTest's `selectedState || 'CA'` fallback — otherwise a
        // session completed with no state selected is stored as 'CA' but never
        // found again, and the results page bounces back into a fresh test.
        const stateFilter = examStateForTestId(testId, selectedState);
        // Find most recent test session for the current state
        const sessions = completedTests.filter(
          (t) => t.testNumber === testId && t.state === stateFilter
        );
        // Return the most recent session
        return sessions.length > 0 ? sessions[sessions.length - 1] : undefined;
      },

      getTestAttemptStats: (testId: number) => {
        const { testAttempts, selectedState } = get();
        const stateFilter = examStateForTestId(testId, selectedState);
        return testAttempts.find(
          (a) => a.testNumber === testId && a.state === stateFilter
        );
      },

      getTestAverageScore: (testId: number) => {
        const { completedTests, selectedState } = get();
        const stateFilter = examStateForTestId(testId, selectedState);
        const testSessions = completedTests.filter(
          (t) => t.testNumber === testId && t.state === stateFilter
        );

        if (testSessions.length === 0) return 0;

        const totalScore = testSessions.reduce((sum, session) => sum + (session.score || 0), 0);
        return Math.round(totalScore / testSessions.length);
      },

      isTestUnlocked: (testId: number) => dmvTestUnlocked(testId, get().hasPremiumAccess(), get()),

      // Training mode functions
      answerTrainingQuestion: (questionId: string, isCorrect: boolean) => {
        set((state) => {
          const newStreak = isCorrect ? state.training.currentStreak + 1 : 0;

          // Update mastered questions list
          let newMasteredIds = [...state.training.masteredQuestionIds];
          if (isCorrect) {
            // Add to mastered if not already there
            if (!newMasteredIds.includes(questionId)) {
              newMasteredIds.push(questionId);
            }
          } else {
            // Remove from mastered if answered wrong (they need to answer it correctly again)
            newMasteredIds = newMasteredIds.filter(id => id !== questionId);
          }

          return {
            training: {
              ...state.training,
              questionsAnswered: [...state.training.questionsAnswered, questionId],
              correctCount: state.training.correctCount + (isCorrect ? 1 : 0),
              incorrectCount: state.training.incorrectCount + (isCorrect ? 0 : 1),
              currentStreak: newStreak,
              bestStreak: Math.max(state.training.bestStreak, newStreak),
              totalCorrectAllTime: state.training.totalCorrectAllTime + (isCorrect ? 1 : 0),
              masteredQuestionIds: newMasteredIds,
              lastQuestionId: questionId,
            },
            // Track answer in history for question performance
            trainingAnswerHistory: [...state.trainingAnswerHistory, { questionId, isCorrect, answeredAt: new Date().toISOString() }],
          };
        });
        trackQuestionsAnswered(1, examAnalyticsKey(getExamForQuestionId(questionId)));
        get().saveToFirestore();
      },

      resetTrainingSession: () => {
        set((state) => ({
          training: {
            ...state.training,
            questionsAnswered: [],
            correctCount: 0,
            incorrectCount: 0,
            currentStreak: 0,
            // Keep bestStreak, totalCorrectAllTime, masteredQuestionIds, lastQuestionId
          },
        }));
        get().saveToFirestore();
      },

      resetMasteredQuestions: () => {
        set((state) => ({
          training: {
            ...state.training,
            masteredQuestionIds: [],
            lastQuestionId: null,
          },
        }));
        get().saveToFirestore();
      },

      // Training sets functions
      restoreFirstQuestion: (examId, opener) => {
        if (get().firstQuestions[examId]) return;
        set((s) => ({ firstQuestions: creditFirstQuestion(s.firstQuestions, examId, opener) }));
        get().saveToFirestore();
      },
      answerTrainingSetQuestion: (setId: number, questionId: string, isCorrect: boolean, firstQuestionExamId?: string) => {
        set((state) => {
          const currentSet = state.trainingSets[setId] || { masteredIds: [], wrongQueue: [] };
          let newMasteredIds = [...currentSet.masteredIds];
          let newWrongQueue = [...(currentSet.wrongQueue || [])];

          if (isCorrect) {
            // Add to mastered if not already there
            if (!newMasteredIds.includes(questionId)) {
              newMasteredIds.push(questionId);
            }
            // Remove from wrong queue
            newWrongQueue = newWrongQueue.filter(id => id !== questionId);
          } else {
            // Remove from mastered if answered wrong
            newMasteredIds = newMasteredIds.filter(id => id !== questionId);
            // Add to wrong queue (at the end) if not already there
            if (!newWrongQueue.includes(questionId)) {
              newWrongQueue.push(questionId);
            }
          }

          return {
            trainingSets: {
              ...state.trainingSets,
              [setId]: { masteredIds: newMasteredIds, wrongQueue: newWrongQueue },
            },
            ...(firstQuestionExamId ? { firstQuestions: creditFirstQuestion(state.firstQuestions, firstQuestionExamId, { step: setId, question: questionId }) } : {}),
            // Track answer in history for question performance
            trainingAnswerHistory: [...state.trainingAnswerHistory, { questionId, isCorrect, answeredAt: new Date().toISOString() }],
          };
        });
        trackQuestionsAnswered(1, examAnalyticsKey(getExamForSetId(setId) ?? getExamForQuestionId(questionId)));
        get().saveToFirestore();
      },

      getTrainingSetProgress: (setId: number) => {
        const { trainingSets, training } = get();
        const setData = trainingSets[setId] || { masteredIds: [] };
        let correct = setData.masteredIds.length;
        // Registry exam sets are one content area each, so their sizes vary.
        const total = getExamTrainingSetSize(setId);

        // For set 1, include onboarding progress if no set-specific progress yet
        if (setId === 1 && correct === 0 && training.totalCorrectAllTime > 0) {
          correct = Math.min(50, training.totalCorrectAllTime);
        }

        return {
          correct,
          total,
          complete: correct >= total,
        };
      },

      resetTrainingSet: (setId: number, onlyIds?: string[]) => {
        set((state) => {
          const current = state.trainingSets[setId] || { masteredIds: [], wrongQueue: [] };
          const keep = (id: string) => !!onlyIds && !onlyIds.includes(id);
          return {
            trainingSets: {
              ...state.trainingSets,
              [setId]: { masteredIds: current.masteredIds.filter(keep), wrongQueue: current.wrongQueue.filter(keep) },
            },
          };
        });
        get().saveToFirestore();
      },

      patchTrainingSets: (patch) => {
        set((state) => {
          const trainingSets = { ...state.trainingSets };
          for (const [id, value] of Object.entries(patch)) {
            if (value) trainingSets[Number(id)] = value;
            else delete trainingSets[Number(id)];
          }
          return { trainingSets };
        });
        get().saveToFirestore();
      },

      // Onboarding is always complete — full dashboard shown from day 1
      isOnboardingComplete: () => true,

      getProgress: () => {
        const { completedTests, testAttempts, selectedState } = get();
        // Filter tests and attempts by current state only
        const stateTests = completedTests.filter((t) => t.state === selectedState);
        const stateAttempts = testAttempts.filter((a) => a.state === selectedState);

        // Count unique tests completed (not total attempts)
        const testsCompleted = stateAttempts.length;

        if (testsCompleted === 0) {
          return {
            testsCompleted: 0,
            questionsAnswered: 0,
            totalCorrect: 0,
            accuracy: 0,
            averageScore: 0,
          };
        }

        // Count all attempts for questions answered and accuracy
        const totalCorrect = stateTests.reduce((sum, test) => sum + (test.score || 0), 0);
        const questionsAnswered = stateTests.reduce((sum, test) => sum + test.totalQuestions, 0);
        const accuracy = questionsAnswered > 0 ? (totalCorrect / questionsAnswered) * 100 : 0;

        // Average best score across unique tests
        const averageBestScore = stateAttempts.length > 0
          ? stateAttempts.reduce((sum, a) => sum + a.bestScore, 0) / stateAttempts.length
          : 0;

        return {
          testsCompleted,
          questionsAnswered,
          totalCorrect,
          accuracy: Math.round(accuracy),
          averageScore: Math.round(averageBestScore * 10) / 10,
        };
      },

      getPassProbability: () => {
        const { testAttempts, trainingSets, training, selectedState } = get();
        const stateAttempts = testAttempts.filter((a) => a.state === selectedState);

        // 8 components: 4 training sets + 4 practice tests
        // Each worth 12.5% (total = 100%)
        const WEIGHT_PER_COMPONENT = 12.5;
        let totalPassProbability = 0;

        // Training sets (4 × 12.5% = 50%)
        for (let setNum = 1; setNum <= 4; setNum++) {
          const setData = trainingSets[setNum];
          let masteredCount = setData?.masteredIds?.length || 0;

          // For set 1, include onboarding progress if no set-specific progress yet
          if (setNum === 1 && masteredCount === 0 && training.totalCorrectAllTime > 0) {
            masteredCount = Math.min(50, training.totalCorrectAllTime);
          }

          if (masteredCount > 0) {
            const setScore = (masteredCount / 50) * 100;
            totalPassProbability += setScore * (WEIGHT_PER_COMPONENT / 100);
          }
        }

        // Practice tests (4 × 12.5% = 50%)
        for (let testNum = 1; testNum <= 4; testNum++) {
          const attempt = stateAttempts.find(a => a.testNumber === testNum);
          if (attempt) {
            const testScore = (attempt.bestScore / 50) * 100;
            totalPassProbability += testScore * (WEIGHT_PER_COMPONENT / 100);
          }
        }

        return Math.round(totalPassProbability);
      },

      getExamProgress: (examId: string) => {
        const exam = getExamById(examId);
        const { completedTests, testAttempts } = get();
        // Only the exam's current test IDs count (CDL once had 12 tests at 101-112).
        const ids = exam ? examTestIds(exam) : [];
        const examTests = exam ? completedTests.filter((t) => t.state === exam.stateCode && ids.includes(t.testNumber)) : [];
        const examAttempts = exam ? testAttempts.filter((a) => a.state === exam.stateCode && ids.includes(a.testNumber)) : [];

        const testsCompleted = examAttempts.length;
        if (testsCompleted === 0) {
          return { testsCompleted: 0, questionsAnswered: 0, totalCorrect: 0, accuracy: 0, averageScore: 0 };
        }

        const totalCorrect = examTests.reduce((sum, test) => sum + (test.score || 0), 0);
        const questionsAnswered = examTests.reduce((sum, test) => sum + test.totalQuestions, 0);
        const accuracy = questionsAnswered > 0 ? (totalCorrect / questionsAnswered) * 100 : 0;
        const averageBestScore =
          examAttempts.reduce((sum, a) => sum + a.bestScore, 0) / examAttempts.length;

        return {
          testsCompleted,
          questionsAnswered,
          totalCorrect,
          accuracy: Math.round(accuracy),
          averageScore: Math.round(averageBestScore * 10) / 10,
        };
      },

      getExamPassProbability: (examId: string) => {
        const exam = getExamById(examId);
        if (!exam) return 0;
        const { testAttempts, trainingSets } = get();
        const examAttempts = testAttempts.filter((a) => a.state === exam.stateCode);

        // Content-area training sets + practice tests, equally weighted
        const practiceCount = exam.testCount + (exam.statePracticeCount ?? 0) + (exam.statePapers?.length ?? 0) + (exam.universal?.tests ?? 0);
        const componentCount = exam.trainingSets.length + practiceCount;
        const WEIGHT_PER_COMPONENT = 100 / componentCount;
        let totalPassProbability = 0;

        for (const setDef of exam.trainingSets) {
          const masteredCount = trainingSets[setDef.id]?.masteredIds?.length || 0;
          if (masteredCount > 0) {
            const setScore = (Math.min(masteredCount, setDef.size) / setDef.size) * 100;
            totalPassProbability += setScore * (WEIGHT_PER_COMPONENT / 100);
          }
        }

        for (let testNum = 1; testNum <= practiceCount; testNum++) {
          const attempt = examAttempts.find((a) => a.testNumber === exam.idBase + testNum);
          if (attempt) {
            const testScore = (attempt.bestScore / examTestLength(exam, testNum)) * 100;
            totalPassProbability += testScore * (WEIGHT_PER_COMPONENT / 100);
          }
        }

        return Math.round(totalPassProbability);
      },

      getQuestionPerformance: (stateCode?: string) => {
        const { completedTests, selectedState, trainingAnswerHistory } = get();
        // Filter tests by current state (or the exam's pseudo state code)
        const stateFilter = stateCode ?? selectedState;
        const stateTests = completedTests.filter((t) => t.state === stateFilter);

        // Aggregate answers by questionId
        const performanceMap: { [questionId: string]: { correct: number; wrong: number } } = {};

        // Include practice test answers
        for (const test of stateTests) {
          for (const answer of test.answers) {
            if (!performanceMap[answer.questionId]) {
              performanceMap[answer.questionId] = { correct: 0, wrong: 0 };
            }
            if (answer.isCorrect) {
              performanceMap[answer.questionId].correct++;
            } else {
              performanceMap[answer.questionId].wrong++;
            }
          }
        }

        // Include training mode answers. Registry exams (HTL, CST, CRCST) only
        // see their own question IDs, and DMV never sees theirs.
        const exam = getExamByStateCode(stateFilter);
        const history = trainingAnswerHistory.filter((a) =>
          exam ? a.questionId.startsWith(exam.questionIdPrefix) : !isExamQuestionId(a.questionId)
        );
        for (const answer of history) {
          if (!performanceMap[answer.questionId]) {
            performanceMap[answer.questionId] = { correct: 0, wrong: 0 };
          }
          if (answer.isCorrect) {
            performanceMap[answer.questionId].correct++;
          } else {
            performanceMap[answer.questionId].wrong++;
          }
        }

        // Convert to QuestionPerformance array
        const performance: QuestionPerformance[] = Object.entries(performanceMap).map(
          ([questionId, data]) => {
            const timesAnswered = data.correct + data.wrong;
            return {
              questionId,
              timesAnswered,
              timesCorrect: data.correct,
              timesWrong: data.wrong,
              accuracy: timesAnswered > 0 ? Math.round((data.correct / timesAnswered) * 100) : 0,
            };
          }
        );

        return performance;
      },

      // Firebase sync functions
      loadUserData: async (userId: string, quiet = false) => loadOnce(userId, async (current) => {
        let movedLegacyIds = false;
        const loadStarted = Date.now();
        try {
          const userDoc = await readAccount(userId, quiet ? QUIET_RETRY_TIMEOUT_MS : undefined);
          if (!current()) return;
          captureMcpProgressRevision(userId, 'catalog', userDoc.data());
          catalogBase = { uid: userId, data: userDoc.data() ?? {}, exists: userDoc.exists() };
          if (userDoc.exists()) {
            // Old ids of exams that moved (ASWB Clinical shared K53 Code 3's block).
            const stored = userDoc.data();
            // Older attempts are stored as pointers to the latest one
            // (lib/testHistoryCompact.ts). Rebuild them first, so everything
            // after this line, the id moves included, sees whole sessions.
            const raw = { ...stored, completedTests: expandCompletedTests(stored.completedTests || []) } as typeof stored;
            const data = applyLegacyIdMoves(raw);
            movedLegacyIds = data !== raw;
            set({
              selectedState: data.selectedState || null,
              // A language picked on this device before signing in wins over
              // an account that never picked one.
              ...(isLanguage(data.language) && languageIsChosen({ language: data.language, languageChosen: data.languageChosen === true })
                ? { language: data.language, languageChosen: true }
                : {}),
              testLanguages: { ...get().testLanguages, ...(data.testLanguages && typeof data.testLanguages === 'object' ? data.testLanguages : {}) },
              currentTests: usableCurrentTests(data.currentTests),
              completedTests: data.completedTests || [],
              testAttempts: data.testAttempts || [],
              training: {
                questionsAnswered: data.training?.questionsAnswered || [],
                correctCount: data.training?.correctCount || 0,
                incorrectCount: data.training?.incorrectCount || 0,
                currentStreak: data.training?.currentStreak || 0,
                bestStreak: data.training?.bestStreak || 0,
                totalCorrectAllTime: data.training?.totalCorrectAllTime || 0,
                masteredQuestionIds: data.training?.masteredQuestionIds || [],
                lastQuestionId: data.training?.lastQuestionId || null,
              },
              trainingSets: splitLegacySets(data.trainingSets || {}),
              trainingAnswerHistory: data.trainingAnswerHistory || [],
              firstQuestions: data.firstQuestions || {},
              activeDates: data.activeDates || [],
              photoURL: data.photoURL || null,
              // The newer dashboard visit wins, this device's or the account's.
              ...(typeof data.primaryExam === 'string' && (Number(data.primaryExamAt) || 0) >= get().primaryExamAt
                ? { primaryExam: data.primaryExam, primaryExamAt: Number(data.primaryExamAt) || 0 }
                : {}),
              // The newer country pick wins too.
              ...(isRegion(data.region) && (Number(data.regionAt) || 0) >= get().regionAt
                ? { region: data.region, regionAt: Number(data.regionAt) || 0 }
                : {}),
              // Account choices win; a guest's choice fills only families the account has not set.
              examStates: { ...get().examStates, ...(data.examStates && typeof data.examStates === 'object' ? data.examStates : {}) },
              // The account's list wins so a test deleted on one device stays gone;
              // accounts saved before the field existed keep this device's list.
              startedExams: Array.isArray(data.startedExams) ? data.startedExams.filter((id: unknown) => typeof id === 'string') : get().startedExams,
              superAmazing: {
                enabled: data.superAmazing?.enabled === true,
                firstEnabledAt: data.superAmazing?.firstEnabledAt || null,
                lastToggledAt: data.superAmazing?.lastToggledAt || null,
              },
              // Earned achievements follow the account, not the device. Fall
              // back to firstEnabledAt for accounts that earned 8/8 before the
              // latch existed: enabling the mode was only ever possible at 8/8.
              superAmazingUnlockedAt:
                data.superAmazingUnlockedAt ||
                data.superAmazing?.firstEnabledAt ||
                get().superAmazingUnlockedAt ||
                null,
              // Union of this device and the account, so a guest's unlock
              // survives signing in. Deliberately no fallback to the old
              // site-wide latch: it was set on accounts that never went green.
              // Anyone still all green re-latches on their next dashboard visit.
              superAmazingUnlocks: {
                ...get().superAmazingUnlocks,
                ...(data.superAmazingUnlocks || {}),
              },
              userId,
              subscription: data.subscription || {
                isPremium: false,
                purchasedAt: null,
                stripeCustomerId: null,
                stripePaymentId: null,
              },
              firestoreLoaded: true,
              loadedUid: userId,
            });
          } else {
            // New user - set userId
            set({ userId, firestoreLoaded: true, loadedUid: userId });
          }
          // This device visited a dashboard more recently than the account
          // remembers: send it up.
          const { primaryExam, primaryExamAt } = get();
          if (userDoc.exists() && primaryExam && primaryExam !== userDoc.data().primaryExam) {
            updateDoc(doc(db, 'users', userId), { primaryExam, primaryExamAt }).catch(() => {});
          }
          const { region, regionAt } = get();
          if (userDoc.exists() && region && region !== userDoc.data().region) {
            updateDoc(doc(db, 'users', userId), { region, regionAt }).catch(() => {});
          }
          reportSyncRecovery('load', userId);
          // Write the moved records back so server readers (admin, emails) see them too.
          if (movedLegacyIds) get().saveToFirestore();
        } catch (error) {
          if (!current()) return;
          console.error('Error loading user data:', error);
          // The first failure on a page is retried once, quietly: the page
          // keeps working and saves stay paused (loadedUid is unset), and only
          // a second failure shows the load notice and is reported. Only for
          // the account that is signed in, and never twice on one page.
          if (!quiet && !quietRetried.has(userId) && auth?.currentUser?.uid === userId) {
            quietRetried.add(userId);
            set({ firestoreLoaded: true, loadRetrying: true });
            setTimeout(() => {
              const retry = auth?.currentUser?.uid === userId && get().loadedUid !== userId
                ? get().loadUserData(userId, true) : Promise.resolve();
              void retry.finally(() => set({ loadRetrying: false }));
            }, QUIET_RETRY_DELAY_MS);
            return;
          }
          reportSyncError('load', userId, error, { seconds: Math.round((Date.now() - loadStarted) / 100) / 10, quietRetry: quiet });
          // Mark as loaded even on failure so gated UI doesn't hang forever
          set({ firestoreLoaded: true });
        }
      }),

      checkUserHasData: async (userId: string) => {
        try {
          // Timed like loadUserData: a stalled read here left Google sign-in
          // stuck on /login with the avatar showing (Nov 30 2026).
          const userDoc = await readAccount(userId);
          if (userDoc.exists()) {
            const data = userDoc.data();
            // An account a guest checkout made ("gc_") starts with nothing but
            // Premium: that alone is not progress to protect from the guest's.
            if (userId.startsWith('gc_') && data?.subscription) {
              const { subscription: _premium, ...rest } = data;
              return userDataHasProgress(rest);
            }
            return userDataHasProgress(data);
          }
          return false;
        } catch (error) {
          console.error('Error checking user data:', error);
          // Unknown, not empty: false would push the guest's state over an
          // account that may hold progress.
          return null;
        }
      },

      // One save at a time, in order. Every answer calls this, and each save is
      // a transaction carrying the whole document: fired side by side they
      // could commit out of order and leave the older copy on the account. A
      // call made while a save is running is folded into one save that starts
      // when it ends, with the state as it was at the latest call.
      saveToFirestore: () => {
        const snapshot = get();
        if (!snapshot.userId || snapshot.isGuest) return Promise.resolve(); // no account to save to
        // Never write an account this store has not loaded: it would replace
        // the saved progress with whatever this browser holds.
        if (snapshot.loadedUid !== snapshot.userId) return Promise.resolve();
        return saveQueue.push({ state: snapshot, seq: ++snapshotSeq });
      },

      writeSnapshot: async (snapshot: AppState, seq: number) => {
        const { userId, selectedState, currentTests, completedTests, testAttempts, training, trainingSets, trainingAnswerHistory, activeDates, photoURL, language, languageChosen, testLanguages, emailConsent, superAmazing, superAmazingUnlockedAt, superAmazingUnlocks, primaryExam, primaryExamAt, region, regionAt, examStates, startedExams, firstQuestions } = snapshot;
        if (!userId || seq < writingSeq) return;
        writingSeq = seq;
        const superseded = () => seq < writingSeq || get().userId !== userId;

        let sizes: Record<string, number> = {};
        try {
          throwIfMcpProgressConflict(userId, 'catalog');
          // Convert currentTests dates to timestamps for Firestore
          // An entry without its questions cannot be resumed and once held
          // startedAt: undefined, which Firestore refuses: skip it, so a
          // device that already has one saves again.
          const currentTestsForFirestore = Object.keys(currentTests).reduce((acc, testId) => {
            const test = currentTests[parseInt(testId)];
            if (!Array.isArray(test?.questions) || test.questions.length === 0) return acc;
            const { startedAt: started, ...rest } = test;
            const startedAt = started instanceof Date ? started.toISOString() : started;
            acc[testId] = { ...rest, answers: test.answers ?? {}, ...(startedAt ? { startedAt } : {}) };
            return acc;
          }, {} as any);

          // Track today's date for DAU (using local timezone for user-friendly tracking)
          const today = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD in local timezone
          const updatedActiveDates = activeDates.includes(today) ? activeDates : [...activeDates, today];

          // Update local state with new active date
          // (only while this account is still the one on screen: a queued save
          // can run just after sign-out)
          if (!activeDates.includes(today) && get().userId === userId) {
            set({ activeDates: updatedActiveDates });
          }

          // Per-field write that leaves server-owned fields untouched.
          //
          // We deliberately omit:
          //   - unsubscribed (set by /api/unsubscribe; was hardcoded to false
          //     here, which would auto-resubscribe users on their next save)
          //   - createdAt (set once by /api/send-welcome-email)
          //   - subscription (set by Stripe webhook; client writing isPremium:false
          //     would silently undo a webhook-granted premium on the next save)
          //
          // updateDoc replaces top-level fields entirely (no deep merge), so
          // setSelectedState's reset-to-empty for currentTests/trainingSets
          // still clears them as expected. updateDoc requires the doc to
          // exist; on first save for a new user we fall back to setDoc.
          const userRef = doc(db, 'users', userId);
          const local = {
            selectedState,
            photoURL,
            emailConsent,
            ...(primaryExam ? { primaryExam, primaryExamAt } : {}),
            ...(region ? { region, regionAt } : {}),
            examStates,
            startedExams,
            firstQuestions,
            currentTests: currentTestsForFirestore,
            // Older attempts of a test point at its latest one instead of
            // repeating its 50 questions (lib/testHistoryCompact.ts): nothing
            // is dropped, and the document stays far from Firestore's 1 MiB limit.
            completedTests: storedCompletedTests(completedTests),
            testAttempts: testAttempts.map(attempt => ({
              ...attempt,
              lastAttemptDate: attempt.lastAttemptDate instanceof Date ? attempt.lastAttemptDate.toISOString() : attempt.lastAttemptDate,
            })),
            training,
            trainingSets,
            trainingAnswerHistory,
            activeDates: updatedActiveDates,
            // Keep country defaults available to email senders even on a
            // missed welcome request. They cannot replace an account's pick.
            ...(isLanguage(language) && languageIsChosen({ language, languageChosen })
              ? { language, languageChosen: true }
              : { emailLanguage: interfaceLanguage(snapshot) }),
            testLanguages,
            superAmazing,
            superAmazingUnlockedAt,
            superAmazingUnlocks,
            lastUpdated: new Date().toISOString(),
          };

          let updatedAnswers: ReturnType<typeof syncedAnswers> = {};
          let nextBase: CatalogBase = { uid: userId, data: local, exists: true };
          // Each SDK retry and each outer retry reads the latest document.
          // A stalled or page-hide save can outlive its successor. It must
          // neither commit an old snapshot nor report a spurious recovery.
          for (let attempt = 1; ; attempt++) {
            if (superseded()) return;
            try {
              const committed = await runTransaction(db, async (transaction) => {
                const remote = await transaction.get(userRef);
                if (superseded()) return false;
                assertMcpProgressRevision(userId, 'catalog', remote.data());
                const stored = remote.data();
                let base = catalogBase?.uid === userId ? catalogBase : undefined;
                if (stored && pendingWrite?.base.uid === userId && pendingWrite.seq < seq && matchesWrite(stored, pendingWrite.payload)) {
                  base = pendingWrite.base;
                }
                if (base?.exists && !remote.exists()) pauseCatalogWrites(userId);
                const merged = base && stored ? reconcileCatalog(userId, base.data, local, stored) : local;
                updatedAnswers = syncedAnswers(local.currentTests, merged.currentTests ?? {});
                const payload = { ...merged, _stats: catalogStats(merged) };
                const fitted = fitUserDocPayload(payload);
                const toWrite = fitted.payload;
                sizes = { payloadBytes: fitted.before, writtenBytes: fitted.after, testsTrimmed: fitted.testsTrimmed, historyDropped: fitted.historyDropped };
                nextBase = {
                  uid: userId, exists: true,
                  data: fitted.testsTrimmed || fitted.historyDropped
                    ? fitUserDocPayload({ ...local, _stats: catalogStats(local) }).payload : local,
                };
                pendingWrite = { seq, base: nextBase, payload: toWrite };
                if (remote.exists()) transaction.update(userRef, toWrite);
                else transaction.set(userRef, { ...toWrite, createdAt: new Date().toISOString() }, { merge: true });
                return true;
              });
              if (!committed || seq < savedSeq || get().userId !== userId) return;
              break;
            } catch (error) {
              if (superseded()) return;
              const code = (error as { code?: unknown } | null)?.code;
              const connection = code === 'unavailable' || code === 'deadline-exceeded';
              const contention = code === 'failed-precondition' || code === 'aborted';
              if (!connection && !contention) throw error;
              // Let the queue start the newer snapshot instead of competing
              // with another writer for a snapshot we already know is stale.
              if (contention && seq < snapshotSeq) return;
              if (attempt >= (connection ? 3 : 5)) throw error;
              const delay = connection ? attempt * 2_000 : (250 + Math.random() * 500) * 2 ** (attempt - 1);
              await new Promise((resolve) => setTimeout(resolve, delay));
            }
          }
          catalogBase = nextBase;
          savedSeq = seq;
          if (pendingWrite?.seq === seq) pendingWrite = undefined;
          if (superseded()) return;
          // A later queued snapshot must merge against its own local view.
          // Never patch a test the user edited or submitted during the save.
          if (seq === snapshotSeq && get().currentTests === currentTests && Object.keys(updatedAnswers).length) {
            const tests = { ...currentTests };
            for (const [id, answers] of Object.entries(updatedAnswers)) {
              tests[Number(id)] = { ...tests[Number(id)], answers };
              currentTestsForFirestore[id] = { ...currentTestsForFirestore[id], answers };
            }
            set({ currentTests: tests });
          }
          cancelResave?.();
          if (get().syncFailures !== 0) set({ syncFailures: 0 });
          reportSyncRecovery('save', userId);
        } catch (error) {
          if (superseded()) return;
          console.error('Error saving to Firestore:', error);
          // A save that fails is progress that exists on this device only.
          // Count it so the person is told (an assistant-reset conflict has
          // its own handling and is not a failure to report).
          if (!isMcpProgressConflict(error) && get().userId === userId) {
            set({ syncFailures: get().syncFailures + 1 });
            scheduleResave(get().syncFailures, async () => {
              if (get().userId === userId && get().syncFailures) await get().saveToFirestore();
            });
          }
          reportSyncError('save', userId, error, { ...sizes, conflict: isMcpProgressConflict(error), failuresInARow: get().syncFailures });
        }
      },

      resetAllData: () => {
        set({
          superAmazing: { ...get().superAmazing, enabled: false },
          currentTests: {},
          completedTests: [],
          testAttempts: [],
          training: {
            questionsAnswered: [],
            correctCount: 0,
            incorrectCount: 0,
            currentStreak: 0,
            bestStreak: 0,
            totalCorrectAllTime: 0,
            masteredQuestionIds: [],
            lastQuestionId: null,
          },
          trainingSets: {},
          trainingAnswerHistory: [],
          firstQuestions: {},
          activeDates: [],
        });
        get().saveToFirestore();
      },

      resetExamData: (examId: string) => {
        // Every store ID belongs to the DMV unless an exam's range claims it.
        const family = (e: ReturnType<typeof getExamById>) => (e ? examFamilyId(e) : 'dmv');
        const keepTest = (id: number) => family(getExamForTestId(id)) !== examId;
        const keepSet = (id: number) => family(getExamForSetId(id)) !== examId;
        const keepQuestion = (qid: string) => family(getExamForQuestionId(qid)) !== examId;
        const state = get();
        const examStates = { ...state.examStates };
        delete examStates[examId];
        set({
          currentTests: Object.fromEntries(Object.entries(state.currentTests).filter(([id]) => keepTest(Number(id)))),
          completedTests: state.completedTests.filter((t) => keepTest(t.testNumber)),
          testAttempts: state.testAttempts.filter((a) => keepTest(a.testNumber)),
          trainingSets: Object.fromEntries(Object.entries(state.trainingSets).filter(([id]) => keepSet(Number(id)))),
          trainingAnswerHistory: state.trainingAnswerHistory.filter((h) => keepQuestion(h.questionId)),
          firstQuestions: Object.fromEntries(Object.entries(state.firstQuestions).filter(([id]) => family(getExamById(id)) !== examId)),
          examStates,
          startedExams: state.startedExams.filter((id) => id !== examId),
          ...(examId === 'dmv'
            ? {
                // Back to the state picker, so DMV leaves the started list.
                selectedState: null,
                superAmazing: { ...state.superAmazing, enabled: false },
                training: {
                  questionsAnswered: [],
                  correctCount: 0,
                  incorrectCount: 0,
                  currentStreak: 0,
                  bestStreak: 0,
                  totalCorrectAllTime: 0,
                  masteredQuestionIds: [],
                  lastQuestionId: null,
                },
              }
            : {}),
        });
        get().saveToFirestore();
      },

      clearAllDataOnLogout: () => {
        cancelResave?.();
        catalogBase = undefined;
        pendingWrite = undefined;
        loadingAccount = undefined;
        // The fireworks flag is a device setting (SUPER_AMAZING_KEY / _EVENT in
        // components/SuperAmazingFireworks.tsx); the next person to sign in
        // here has not earned it.
        if (typeof window !== 'undefined') {
          try {
            localStorage.setItem('superAmazingMode', '0');
            window.dispatchEvent(new Event('super-amazing-mode'));
          } catch {}
        }
        set({
          isGuest: false,
          selectedState: null,
          primaryExam: null,
          primaryExamAt: 0,
          region: null,
          regionAt: 0,
          examStates: {},
          startedExams: [],
          // Per-test question languages belong to the account: left here, the
          // next person to sign in on this device inherits them (loadUserData
          // merges the device's picks into the account).
          testLanguages: {},
          currentTests: {},
          completedTests: [],
          testAttempts: [],
          training: {
            questionsAnswered: [],
            correctCount: 0,
            incorrectCount: 0,
            currentStreak: 0,
            bestStreak: 0,
            totalCorrectAllTime: 0,
            masteredQuestionIds: [],
            lastQuestionId: null,
          },
          trainingSets: {},
          trainingAnswerHistory: [],
          firstQuestions: {},
          activeDates: [],
          userId: null,
          loadedUid: null,
          syncFailures: 0,
          photoURL: null,
          superAmazing: {
            enabled: false,
            firstEnabledAt: null,
            lastToggledAt: null,
          },
          // Cleared on logout only: the next person on this device has not
          // earned it. Retests, resets and state switches deliberately leave it
          // alone, and it is restored from Firestore on the next sign-in.
          superAmazingUnlockedAt: null,
          superAmazingUnlocks: {},
          subscription: {
            isPremium: false,
            purchasedAt: null,
            stripeCustomerId: null,
            stripePaymentId: null,
          },
          firestoreLoaded: false,
        });
      },

      // Convert guest session to registered user
      convertGuestToUser: async (userId: string) => {
        // Set user ID and clear guest flag. Treat Firestore as "loaded" since
        // we're about to push the local guest state up — there's no remote
        // record to wait on, and gated UI shouldn't block.
        set({ userId, isGuest: false, firestoreLoaded: true, loadedUid: userId });
        // The account may already hold a purchase (a guest checkout, or bought
        // before practising): show it. Saves never write subscription.
        // Timed like every account read: an untimed read here, or waiting on
        // the save below, kept Google sign-in stuck on /login with the avatar
        // showing (Dec 2 2026), since auth loading waits for this function.
        try {
          const snap = await readAccount(userId);
          const sub = snap.data()?.subscription;
          if (sub?.isPremium === true) set({ subscription: sub });
        } catch (error) {
          console.error('Reading the account\'s purchase failed:', error);
        }
        // Save all existing guest progress to Firestore. Not awaited: the save
        // queue carries it, and logout flushes pending saves first.
        void get().saveToFirestore();
      },

      // Premium access check
      hasPremiumAccess: () => {
        const { subscription, userId, isGuest } = get();
        // Guests never have premium
        if (isGuest || !userId) return false;
        return subscription?.isPremium === true;
      },

      // Set premium status after purchase
      setPremiumStatus: (status) => {
        set({
          subscription: {
            isPremium: status.isPremium,
            purchasedAt: status.purchasedAt,
            stripeCustomerId: status.stripeCustomerId,
            stripePaymentId: status.stripePaymentId,
          },
        });
        get().saveToFirestore();
      },

      // Check if a training set is unlocked
      isTrainingSetUnlocked: (setId: number) => dmvSetUnlocked(setId, get().hasPremiumAccess(), get().trainingSets[setId]),
    }),
    {
      name: 'driving-test-storage',
      version: DATA_VERSION,
      // loadedUid must come from this page load's own read of the account.
      partialize: ({ loadedUid: _loadedUid, syncFailures: _syncFailures, loadRetrying: _loadRetrying, ...rest }) => rest,
      storage: createJSONStorage(() => {
        // Only use localStorage on the client side
        if (typeof window !== 'undefined') {
          return localStorage;
        }
        // Return a dummy storage for SSR
        return {
          getItem: () => null,
          setItem: () => {},
          removeItem: () => {},
        };
      }),
      skipHydration: false,
      merge: (persisted, current) => {
        const p = (persisted ?? {}) as Partial<AppState>;
        return applyLegacyIdMoves({ ...current, ...p, currentTests: usableCurrentTests(p.currentTests ?? current.currentTests), completedTests: expandCompletedTests(p.completedTests ?? current.completedTests), trainingSets: splitLegacySets(p.trainingSets ?? current.trainingSets) });
      },
      migrate: (persistedState: unknown, version: number) => {
        // If upgrading from an older version, reset all data
        if (version < DATA_VERSION) {
          console.log(`Migrating from version ${version} to ${DATA_VERSION} - resetting data`);
          return {
            isGuest: false,
            selectedState: null,
            currentTests: {},
            completedTests: [],
            testAttempts: [],
            training: {
              questionsAnswered: [],
              correctCount: 0,
              incorrectCount: 0,
              currentStreak: 0,
              bestStreak: 0,
              totalCorrectAllTime: 0,
              masteredQuestionIds: [],
              lastQuestionId: null,
            },
            trainingSets: {},
            trainingAnswerHistory: [],
            activeDates: [],
            userId: null,
            photoURL: null,
            superAmazing: {
              enabled: false,
              firstEnabledAt: null,
              lastToggledAt: null,
            },
            superAmazingUnlockedAt: null,
            superAmazingUnlocks: {},
            subscription: {
              isPremium: false,
              purchasedAt: null,
              stripeCustomerId: null,
              stripePaymentId: null,
            },
          };
        }
        return persistedState as AppState;
      },
    }
  )
);

writeAccount = (snapshot, seq) => useStore.getState().writeSnapshot(snapshot, seq);

// Back on a tab after practising with the assistant (Claude through the MCP
// server) on the same account: that raised the account's progress revision,
// and the first save here would be refused, with the "Progress changed in
// another session" notice and a reload that drops the answer just given.
// When this page has nothing unsaved (every save asked for has landed), take
// the account as it is now instead. Work that did not save keeps the guard.
// At most one account read per REFRESH_GAP_MS: focus fires on every click back into the window.
const REFRESH_GAP_MS = 10_000;
let refreshing = false;
let lastRefreshAt = 0;
async function refreshAccountIfChangedElsewhere(): Promise<void> {
  const { userId, isGuest, loadedUid } = useStore.getState();
  if (refreshing || !userId || isGuest || loadedUid !== userId || Date.now() - lastRefreshAt < REFRESH_GAP_MS) return;
  refreshing = true;
  lastRefreshAt = Date.now();
  try {
    await saveQueue.idle();
    if (snapshotSeq !== savedSeq) return; // a save failed or is still running: unsaved work
    const seq = snapshotSeq;
    const snap = await getAccountDoc(userId);
    if (!mcpProgressRevisionChanged(userId, 'catalog', snap.data())) return;
    // An answer given while reading would be replaced by the load: leave it to the guard.
    if (snapshotSeq !== seq || useStore.getState().userId !== userId) return;
    if (!rebaseMcpProgress(userId, 'catalog')) return;
    await useStore.getState().loadUserData(userId);
  } catch (error) {
    console.error('Refreshing the account failed:', error);
  } finally {
    refreshing = false;
  }
}

if (typeof window !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') void refreshAccountIfChangedElsewhere();
  });
  // Claude in another window leaves this tab visible: coming back is a focus.
  window.addEventListener('focus', () => void refreshAccountIfChangedElsewhere());
}

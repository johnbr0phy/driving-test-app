import { isSlimQuestion } from "@/lib/testHistoryCompact";
import { Question, TestSession } from "@/types";

// Aggregated view of a single question the user has gotten wrong at least
// once across ALL attempts of the practice tests for the current state.
export interface MissEntry {
  question: Question;
  testNumber: number;
  timesMissed: number;
  timesSeen: number;
  // Letter the user picked on their most recent attempt ("" = skipped)
  lastAnswer: string;
  // Wrong on the most recent attempt that included this question. Retaking a
  // test and getting it right retires the miss (it becomes "fixed").
  stillMissed: boolean;
}

// One test's attempts, counted only from that test's own answers. A question
// can sit on more than one test (a full-length mock draws from the same pool as
// the practice tests), and an old attempt can lose its question text to the
// account size budget (lib/userDocBudget.ts), so these never borrow from the
// cross-test entries above.
export interface TestMissStats {
  attempts: number;
  // Questions wrong (or skipped) on the latest attempt of this test that had them.
  stillMissed: number;
  // Questions wrong (or skipped) on any attempt of this test.
  everMissed: number;
  // Of stillMissed, the ones with question text to drill.
  drillable: number;
  // Every attempt answered every question right. Only this earns "Perfect record".
  perfect: boolean;
}

export interface MissSummary {
  // Questions ever answered wrong on any attempt
  everMissedCount: number;
  // Ever missed, but correct on the latest attempt
  fixedCount: number;
  // Sorted: most-often-missed first
  stillMissed: MissEntry[];
  // testNumber -> attempt count + miss counts for that test
  perTest: Map<number, TestMissStats>;
  // testNumber -> that test's still-missed questions with text, sorted like stillMissed.
  // The drill for one test uses these, so its list matches the test's card.
  stillMissedByTest: Map<number, MissEntry[]>;
  attemptCount: number;
}

// Tests 1 and 2 are the free tier's tests, and drilling them is free too:
// their misses never sit behind Premium. Only the premium-only tests (3 and 4)
// keep the locked drill rows and the upgrade ask.
export const FREE_DRILL_MAX_TEST = 2;

export function isDrillFree(testNumber: number): boolean {
  return testNumber <= FREE_DRILL_MAX_TEST;
}

export function computeMissSummary(
  completedTests: TestSession[],
  selectedState: string | null,
  // Which test IDs count. Defaults to the DMV tests (1-4); other exams pass
  // their own namespaced IDs along with their pseudo state code.
  testIds?: number[]
): MissSummary {
  // completedTests is append-only, so array order is chronological.
  const sessions = completedTests.filter(
    (t) =>
      t.state === (selectedState || "CA") &&
      (testIds ? testIds.includes(t.testNumber) : t.testNumber <= 4)
  );

  const byQuestion = new Map<string, MissEntry>();
  const perTest = new Map<number, TestMissStats>();
  // `${testNumber}|${questionId}` -> how that question went on that test alone.
  const byTestQuestion = new Map<string, { testNumber: number; questionId: string; entry: Omit<MissEntry, "question"> & { question?: Question } }>();

  for (const session of sessions) {
    const stats = perTest.get(session.testNumber) ?? {
      attempts: 0,
      stillMissed: 0,
      everMissed: 0,
      drillable: 0,
      perfect: true,
    };
    stats.attempts++;
    if (!sessionIsPerfect(session)) stats.perfect = false;
    perTest.set(session.testNumber, stats);

    const answers = Array.isArray(session.answers) ? session.answers : [];
    const questions = Array.isArray(session.questions) ? session.questions : [];
    for (const answer of answers) {
      const found = questions.find((q) => q.questionId === answer.questionId);
      const question = found && !isSlimQuestion(found) ? found : undefined;

      // Per test: counted from the answer alone, text or not.
      const key = `${session.testNumber}|${answer.questionId}`;
      const own = byTestQuestion.get(key) ?? {
        testNumber: session.testNumber,
        questionId: answer.questionId,
        entry: { testNumber: session.testNumber, timesMissed: 0, timesSeen: 0, lastAnswer: "", stillMissed: false },
      };
      own.entry.timesSeen++;
      if (!answer.isCorrect) own.entry.timesMissed++;
      own.entry.lastAnswer = answer.userAnswer;
      own.entry.stillMissed = !answer.isCorrect;
      if (question) own.entry.question = question;
      byTestQuestion.set(key, own);

      // Across tests: needs the question text to drill on. A stored pointer
      // that could not be rebuilt has none.
      if (!question) continue;
      const entry = byQuestion.get(answer.questionId) ?? {
        question,
        testNumber: session.testNumber,
        timesMissed: 0,
        timesSeen: 0,
        lastAnswer: "",
        stillMissed: false,
      };
      entry.timesSeen++;
      if (!answer.isCorrect) entry.timesMissed++;
      entry.lastAnswer = answer.userAnswer;
      entry.stillMissed = !answer.isCorrect;
      byQuestion.set(answer.questionId, entry);
    }
  }

  const byMostMissed = (a: MissEntry, b: MissEntry) => b.timesMissed - a.timesMissed || b.timesSeen - a.timesSeen;
  const everMissed = [...byQuestion.values()].filter((e) => e.timesMissed > 0);
  const stillMissed = everMissed.filter((e) => e.stillMissed).sort(byMostMissed);

  const stillMissedByTest = new Map<number, MissEntry[]>();
  for (const { testNumber, questionId, entry } of byTestQuestion.values()) {
    if (entry.timesMissed === 0) continue;
    const stats = perTest.get(testNumber);
    if (!stats) continue;
    stats.everMissed++;
    if (!entry.stillMissed) continue;
    stats.stillMissed++;
    // Text from this test's own attempts, else from any attempt that kept it.
    const question = entry.question ?? byQuestion.get(questionId)?.question;
    if (!question) continue;
    stats.drillable++;
    const list = stillMissedByTest.get(testNumber) ?? [];
    list.push({ ...entry, question });
    stillMissedByTest.set(testNumber, list);
  }
  for (const list of stillMissedByTest.values()) list.sort(byMostMissed);

  return {
    everMissedCount: everMissed.length,
    fixedCount: everMissed.length - stillMissed.length,
    stillMissed,
    perTest,
    stillMissedByTest,
    attemptCount: sessions.length,
  };
}

// The green note on a test card: "Perfect record" only when every attempt was
// all right, "All misses fixed" when every question missed on this test was
// right on its latest attempt, otherwise none.
export function testMissNote(stats: TestMissStats | undefined): "perfect" | "fixed" | null {
  if (!stats || stats.attempts === 0 || stats.stillMissed > 0) return null;
  if (stats.everMissed > 0) return "fixed";
  return stats.perfect ? "perfect" : null;
}

// An attempt is perfect when every question was answered right. An attempt
// with no answers stored falls back to its score.
function sessionIsPerfect(session: TestSession): boolean {
  const answers = Array.isArray(session.answers) ? session.answers : [];
  const total = session.totalQuestions || session.questions?.length || answers.length;
  if (answers.length > 0) {
    return answers.every((a) => a.isCorrect) && (total === 0 || answers.length >= total);
  }
  return total > 0 && session.score === total;
}

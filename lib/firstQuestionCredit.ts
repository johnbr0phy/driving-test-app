// An answered question in the question-first landing experiment. Stored with
// the real exam progress, not the browser-wide experiment assignment.
export type FirstQuestionCredit = { step: string | number; question: string };
export type FirstQuestionCredits = Record<string, FirstQuestionCredit>;
export type FirstQuestionProgress = Record<string, { masteredIds: string[]; wrongQueue: string[] }>;

export function hasOpenerAttempt(progress: FirstQuestionProgress, opener?: FirstQuestionCredit): boolean {
  const step = opener && progress[opener.step];
  return !!opener && !!(step?.masteredIds?.includes(opener.question) || step?.wrongQueue?.includes(opener.question));
}

export function dashboardProgress(done: number, total: number, earned: boolean) {
  const first = earned ? 1 : 0;
  return { first, done: done + first, total: total + first };
}

export function creditFirstQuestion(credits: FirstQuestionCredits | undefined, examId: string, opener: FirstQuestionCredit): FirstQuestionCredits {
  return credits?.[examId] ? credits : { ...credits, [examId]: opener };
}

export function withoutFirstQuestion(credits: FirstQuestionCredits | undefined, examId: string): FirstQuestionCredits {
  const next = { ...credits };
  delete next[examId];
  return next;
}

/** Legacy references were not account-scoped; do not carry them to a new user. */
export function clearLegacyFirstQuestions() {
  try {
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const key = localStorage.key(i);
      if (key?.startsWith("tigertest-first-question-1:")) localStorage.removeItem(key);
    }
  } catch { /* Storage may be disabled. */ }
}

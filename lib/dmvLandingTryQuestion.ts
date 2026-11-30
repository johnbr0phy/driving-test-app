import { getTrainingSetQuestions } from "@/lib/testGenerator";
import { getSignIdForQuestion } from "@/lib/signImages";
import { hasPositionDependentAnswers } from "@/lib/shuffleOptions";
import { DMV_ROUTES } from "@/lib/examRoutes";
import type { LandingTryQuestion } from "@/lib/landingTryQuestion";
import type { Language } from "@/i18n";
import type { Question } from "@/types";

const LANGUAGES = ["en", "es", "vi", "ko", "zh"] as const;
const LETTERS = ["A", "B", "C", "D"] as const;

// Run on the server so only one question per language reaches the browser.
// A universal question belongs to Set 1 in every state, even before a visitor
// chooses their state. Keep the same question and option order in each language.
export function dmvLandingTryQuestions(): Partial<Record<Language, LandingTryQuestion>> {
  const pools = LANGUAGES.map((lang) => getTrainingSetQuestions(1, "", lang));
  const suitable = pools[0].filter((q) =>
    !getSignIdForQuestion(q.questionId) && pools.every((pool) => {
      const translated = pool.find((x) => x.questionId === q.questionId);
      return translated && translated.explanation && translated.optionD && !hasPositionDependentAnswers(translated);
    })
  );
  const size = (q: (typeof suitable)[number]) =>
    q.question.length + q.optionA.length + q.optionB.length + q.optionC.length + q.optionD.length
    + (/\b(not|except|least|never|false)\b/i.test(q.question) ? 150 : 0);
  const first = suitable.sort((a, b) => size(a) - size(b))[0];
  if (!first) throw new Error("DMV Set 1 needs a universal landing question");
  // Match the shared landing picker: a stable rotation preserves bank letters
  // for answer reporting without always putting the key first.
  const rotation = [...first.questionId].reduce((n, c) => n + c.charCodeAt(0), 0) % 4;
  const order = [0, 1, 2, 3].map((i) => (i + rotation) % 4);
  return Object.fromEntries(LANGUAGES.map((lang, index) => {
    const q = pools[index].find((x) => x.questionId === first.questionId)!;
    const options = [q.optionA, q.optionB, q.optionC, q.optionD];
    return [lang, {
      examId: "dmv", setId: 1, questionId: q.questionId, category: q.category,
      stem: q.question, options: order.map((i) => options[i]),
      correctIndex: order.indexOf(LETTERS.findIndex((letter) => letter === q.correctAnswer)),
      optionOrder: order.map((i) => LETTERS[i]).join(""),
      explanation: q.explanation, practiceHref: DMV_ROUTES.dashboard,
    }];
  }));
}

/**
 * The try card on a DMV state landing (app/[slug]/page.tsx): one of that
 * state's own Set 1 questions, so each state page asks about its own laws.
 * The shortest suitable one, stable between builds. English only, like the
 * state pages. Answers are recorded only for a visitor on this state or with
 * no state yet (components/DmvStateTry.tsx).
 */
export function dmvStateTryQuestion(stateCode: string): LandingTryQuestion | null {
  const size = (q: Question) => q.question.length + q.optionA.length + q.optionB.length + q.optionC.length + q.optionD.length;
  const q = getTrainingSetQuestions(1, stateCode, "en")
    .filter((x) => x.type === "State-Specific" && x.state === stateCode && !getSignIdForQuestion(x.questionId) && x.explanation && x.optionD && !hasPositionDependentAnswers(x))
    .sort((a, b) => size(a) + (/\b(not|except|least|never|false)\b/i.test(a.question) ? 150 : 0) - size(b) - (/\b(not|except|least|never|false)\b/i.test(b.question) ? 150 : 0) || a.questionId.localeCompare(b.questionId))[0];
  if (!q) return null;
  const rotation = [...q.questionId].reduce((n, c) => n + c.charCodeAt(0), 0) % 4;
  const order = [0, 1, 2, 3].map((i) => (i + rotation) % 4);
  const options = [q.optionA, q.optionB, q.optionC, q.optionD];
  return {
    examId: "dmv", setId: 1, questionId: q.questionId, category: q.category,
    stem: q.question, options: order.map((i) => options[i]),
    correctIndex: order.indexOf(LETTERS.findIndex((letter) => letter === q.correctAnswer)),
    optionOrder: order.map((i) => LETTERS[i]).join(""),
    explanation: q.explanation, practiceHref: `${DMV_ROUTES.dashboard}?state=${stateCode}`,
  };
}

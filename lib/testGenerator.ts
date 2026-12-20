import { Question } from "@/types";
import type { Language } from "@/i18n";
import questionsDataEn from "@/data/questions.json";
import questionsDataEs from "@/data/questions_es.json";
import questionsDataVi from "@/data/questions_vi.json";
import questionsDataKo from "@/data/questions_ko.json";
import questionsDataZh from "@/data/questions_zh.json";
import { shuffleQuestionOptions } from "./shuffleOptions";
import { nextDmvQuestion, shuffleDmvTest } from "./dmvQuestions";

export { shuffleQuestionOptions };

// The Vietnamese bank now mirrors the English one row-for-row, with any
// untranslated string emitted as its English original at build time, so this
// merge is effectively a passthrough. It is kept because it stays correct if
// the bank is ever regenerated with a partial row set again.
// Built lazily on first Vietnamese request.
let questionsViMerged: Question[] | null = null;
function getQuestionsVi(): Question[] {
  if (!questionsViMerged) {
    const viById = new Map(
      (questionsDataVi as Question[]).map((q) => [q.questionId, q])
    );
    questionsViMerged = (questionsDataEn as Question[]).map(
      (q) => viById.get(q.questionId) ?? q
    );
  }
  return questionsViMerged;
}

// The Chinese bank holds only the rows translated so far (the universal
// questions plus the state-specific ones for data/zhStates.ts), so every other
// row falls back to its English original here. Built lazily on first request.
let questionsZhMerged: Question[] | null = null;
function getQuestionsZh(): Question[] {
  if (!questionsZhMerged) {
    const zhById = new Map(
      (questionsDataZh as Question[]).map((q) => [q.questionId, q])
    );
    questionsZhMerged = (questionsDataEn as Question[]).map(
      (q) => zhById.get(q.questionId) ?? q
    );
  }
  return questionsZhMerged;
}

// Get questions data for the specified language
export function getQuestionsData(language: Language = 'en'): Question[] {
  if (language === 'es') return questionsDataEs as Question[];
  if (language === 'vi') return getQuestionsVi();
  // The Korean bank is a full-length mirror of the English one; any string
  // that is not yet translated is emitted as its English original at build
  // time, so no merge step is needed here.
  if (language === 'ko') return questionsDataKo as Question[];
  if (language === 'zh') return getQuestionsZh();
  return questionsDataEn as Question[];
}

// Server-only question source for landing pages, the bank API and MCP.
// Browser code uses lib/dmvQuestions.ts on the rows returned by the API.
export function generateTest(testNumber: number, state: string, language: Language = "en"): Question[] {
  return shuffleDmvTest(getTrainingSetQuestions(testNumber, state, language));
}

// Get the fixed 50 questions for a training set
// Training set N has the same questions as Test N, in a fixed order
export function getTrainingSetQuestions(setNumber: number, state: string, language: Language = 'en'): Question[] {
  const allQuestions = getQuestionsData(language);

  // Get universal questions (type: "Universal", state: "ALL")
  const universalQuestions = allQuestions
    .filter((q) => q.type === "Universal" && q.state === "ALL")
    .sort((a, b) => a.questionId.localeCompare(b.questionId));

  // Get state-specific questions
  const stateQuestions = allQuestions
    .filter((q) => q.type === "State-Specific" && q.state === state)
    .sort((a, b) => a.questionId.localeCompare(b.questionId));

  const UNIVERSAL_PER_SET = 40;
  const STATE_PER_SET = 10;

  const startUniversal = (setNumber - 1) * UNIVERSAL_PER_SET;
  const startState = (setNumber - 1) * STATE_PER_SET;

  const setUniversal = universalQuestions.slice(
    startUniversal,
    startUniversal + UNIVERSAL_PER_SET
  );
  const setStateQuestions = stateQuestions.slice(
    startState,
    startState + STATE_PER_SET
  );

  // Return in fixed order (not shuffled) for consistent training experience
  return [...setUniversal, ...setStateQuestions];
}

// Get the next unanswered question from a training set
// wrongQueue: questions answered wrong that should be asked later (after all others)
// currentQuestionId: the question just answered - explicitly excluded to prevent immediate repeats
export function getNextTrainingSetQuestion(
  setNumber: number,
  state: string,
  masteredIds: string[],
  wrongQueue: string[] = [],
  currentQuestionId: string | null = null,
  language: Language = 'en'
): Question | null {
  return nextDmvQuestion(
    getTrainingSetQuestions(setNumber, state, language),
    masteredIds,
    wrongQueue,
    currentQuestionId
  );
}

import type { Question, TestSession } from "@/types";
import { mixTrainingOrder } from "./trainingOrder";

// The server sends consecutive steps in set order. Tests use the same 50
// questions as the matching set. Never reassign a missing step to another one.
export const DMV_STEP_SIZE = 50;

interface SavedDmvWork {
  selectedState: string | null;
  currentTests: Record<number, { questions: Question[] }>;
  completedTests: TestSession[];
}

export function dmvStepQuestions(bank: Question[], step: number, saved?: SavedDmvWork): Question[] {
  const end = step * DMV_STEP_SIZE;
  if (!Number.isInteger(step) || step < 1 || step > 4) return [];
  if (end <= bank.length) return bank.slice(end - DMV_STEP_SIZE, end);

  // An existing attempt can be replayed from its own copy. No progress flags
  // are sent to the server, and a different state or step never fills a gap.
  if (!saved) return [];
  const state = saved.selectedState || "CA";
  const prior = saved.currentTests[step] ?? saved.completedTests.slice().reverse()
    .find(t => t.testNumber === step && t.state === state);
  const questions = prior?.questions ?? [];
  return questions.length === DMV_STEP_SIZE && questions.every(q => q.state === "ALL" || q.state === state)
    ? questions : [];
}

export function shuffleDmvTest(array: Question[]): Question[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Get the next unanswered question from a training set
// wrongQueue: questions answered wrong that should be asked later (after all others)
// currentQuestionId: the question just answered - explicitly excluded to prevent immediate repeats
export function nextDmvQuestion(
  setQuestions: Question[],
  masteredIds: string[],
  wrongQueue: string[] = [],
  currentQuestionId: string | null = null,
): Question | null {
  // Asked mixed (lib/trainingOrder.ts), not in ID order, so one topic never comes in a long run.
  // State questions keep their own group so they spread through the set too.
  const questions = mixTrainingOrder(
    setQuestions,
    (q) => q.questionId,
    (q) => (q.type === "State-Specific" ? `state:${q.category}` : q.category)
  );

  // Find questions not yet mastered
  let unmasteredQuestions = questions.filter(q => !masteredIds.includes(q.questionId));

  if (unmasteredQuestions.length === 0) {
    return null;
  }

  // Explicitly exclude the current question to prevent immediate repeats
  // (unless it's the only one left)
  if (currentQuestionId && unmasteredQuestions.length > 1) {
    unmasteredQuestions = unmasteredQuestions.filter(q => q.questionId !== currentQuestionId);
  }

  // First priority: unmastered questions NOT in the wrong queue
  const freshQuestions = unmasteredQuestions.filter(q => !wrongQueue.includes(q.questionId));
  if (freshQuestions.length > 0) {
    return freshQuestions[0];
  }

  // All remaining questions are in the wrong queue - take the first one (oldest wrong answer)
  // Find the first question from wrongQueue that's still unmastered
  for (const qId of wrongQueue) {
    const question = unmasteredQuestions.find(q => q.questionId === qId);
    if (question) {
      return question;
    }
  }

  // Fallback (shouldn't happen)
  return unmasteredQuestions[0];
}

// Get random question for training mode with mastery system
// Questions answered correctly are excluded until all questions are mastered
// lastQuestionId is excluded to prevent immediate repeats (unless it's the only option)
export function getTrainingQuestion(
  stateQuestions: Question[],
  masteredQuestionIds: string[] = [],
  lastQuestionId: string | null = null,
): Question | null {
  // Filter out mastered questions
  let availableQuestions = stateQuestions.filter(
    (q) => !masteredQuestionIds.includes(q.questionId)
  );

  if (availableQuestions.length === 0) {
    return null; // All questions mastered - caller should reset mastered list
  }

  // Try to avoid the last question (prevent immediate repeats)
  if (lastQuestionId && availableQuestions.length > 1) {
    availableQuestions = availableQuestions.filter(
      (q) => q.questionId !== lastQuestionId
    );
  }

  // Return a random question
  const randomIndex = Math.floor(Math.random() * availableQuestions.length);
  return availableQuestions[randomIndex];
}

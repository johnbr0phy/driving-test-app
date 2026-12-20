import { states } from "@/data/states";
import type { Language } from "@/i18n";
import { isDmvPremiumStep } from "@/lib/dmvAccess";
import { DMV_STEP_SIZE } from "@/lib/dmvQuestions";
import { getTrainingSetQuestions } from "@/lib/testGenerator";
import { dmvLanguagesFor } from "@/lib/testLanguage";
import type { Question } from "@/types";

/** Keep the four original DMV blocks intact, with each test and matching set
 * sharing a block. Only the server decides which steps to send. */
export function getDmvBank(state: string, language: Language, authorized: boolean): Question[] {
  if (!states.some(s => s.code === state) || !dmvLanguagesFor(state).includes(language)) return [];
  const bank: Question[] = [];
  for (const step of [1, 2, 3, 4]) {
    if (!authorized && isDmvPremiumStep(step)) break;
    const questions = getTrainingSetQuestions(step, state, language);
    if (questions.length !== DMV_STEP_SIZE) throw new Error("Incomplete DMV step");
    bank.push(...questions);
  }
  return bank;
}

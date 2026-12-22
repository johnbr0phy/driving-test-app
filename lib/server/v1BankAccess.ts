import type { Question } from "@/types";
import { getExamQuestions, getTranslatedExamQuestions, type ExamBankPayload } from "@/lib/examData";
import { examPracticeLanguages, examTestIds, examTrainingParts, type ExamConfig } from "@/lib/exams";
import { lockedTestIds, lockedTrainingParts } from "@/lib/examLocks";
import { examTestQuestions, getExamTrainingSetQuestions } from "@/lib/examTestGenerator";

// A question can belong to both a paid test and a free training part (and
// vice versa). Use the union of the actual free steps, never a percentage
// slice of the file. The generator must see the complete pool while selecting.
export function freeQuestionIds(exam: ExamConfig): Set<string> {
  const ids = new Set<string>();
  const tests = lockedTestIds(exam);
  const parts = lockedTrainingParts(exam);
  for (const id of examTestIds(exam)) {
    if (tests.includes(id)) continue;
    for (const q of examTestQuestions(exam, id - exam.idBase)) ids.add(q.questionId);
  }
  for (const { set, part } of examTrainingParts(exam)) {
    if (parts.some(p => p.set.id === set.id && p.part === part)) continue;
    for (const q of getExamTrainingSetQuestions(exam, set.setNumber, part)) ids.add(q.questionId);
  }
  return ids;
}

export function v1BankForAccess(exam: ExamConfig, fullAccess: boolean): ExamBankPayload {
  const allowed = fullAccess ? null : freeQuestionIds(exam);
  // Preserve offsets, state-law sorting and migration IDs. Whitelist only
  // structural fields on withheld rows, even as new answer formats are added.
  const select = (bank: Question[]) => !allowed ? bank : bank.map(q => {
    if (allowed.has(q.questionId)) return q;
    const { questionId, type, state, category, sourceQuestionId } = q;
    return { questionId, type, state, category, sourceQuestionId };
  });
  const translations: ExamBankPayload["translations"] = {};
  for (const lang of examPracticeLanguages(exam).slice(1)) {
    translations[lang] = select(getTranslatedExamQuestions(exam.id, lang));
  }
  return { questions: select(getExamQuestions(exam.id)), translations };
}

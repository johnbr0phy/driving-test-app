import { isDmvPremiumStep } from "@/lib/dmvAccess";
import type { Language } from "@/i18n";
import type { ExamConfig } from "@/lib/exams";
import type { ExamV2Config, QuestionV2 } from "@/lib/v2/types";
import type { PrepCandidate, PrepHistory } from "@/lib/lastMinutePrep";
import type { Question } from "@/types";

export type PrepSource =
  | { kind: "dmv"; state: string }
  | { kind: "v1"; exam: ExamConfig }
  | { kind: "v2"; exam: ExamV2Config };

export type PrepItem = PrepCandidate & ({ kind: "standard"; question: Question } | { kind: "v2"; question: QuestionV2 });

function standard(question: Question, free: boolean): PrepItem {
  return { id: question.questionId, topic: question.category, free, question, kind: "standard" };
}

/** Read only training sets and drills. Test-only questions and held-out forms
 * never enter the pool, even for Premium or a learner who has taken the test. */
export async function prepPool(source: PrepSource, lang: Language): Promise<PrepItem[]> {
  if (source.kind === "dmv") {
    const { getTrainingSetQuestions } = await import("@/lib/testGenerator");
    return [1, 2, 3, 4].flatMap(n => getTrainingSetQuestions(n, source.state, lang).map(q => standard(q, !isDmvPremiumStep(n))));
  }
  if (source.kind === "v2") {
    const { exam } = source;
    if (!exam.premium) return [];
    const { getBank } = await import("@/lib/v2/bank");
    const { drillQuestions } = await import("@/lib/v2/training");
    const bank = getBank(exam.id).questions;
    const locked = new Set(exam.premium.lockedDrills);
    return exam.drills.flatMap(d => drillQuestions(bank, d, exam).map((question): PrepItem => ({
      id: question.id, topic: d.key, free: !locked.has(d.key), question, kind: "v2",
    })));
  }

  // The v1 dashboard itself has no bank. Load only the selected one, and
  // keep the state-family loader separate from the general import context.
  const { exam } = source;
  if (exam.variantOf) {
    const { loadStateBank } = await import("@/lib/stateBankLoader");
    await loadStateBank(exam.id);
  } else {
    const { loadExamBank } = await import("@/lib/examBankLoader");
    await loadExamBank(source);
  }
  const { getExamTrainingSetQuestions } = await import("@/lib/examTestGenerator");
  const { lockedTrainingParts } = await import("@/lib/examLocks");
  const { trainingPartOf } = await import("@/lib/exams");
  const locked = new Set(lockedTrainingParts(exam).map(p => p.set.id + ":" + p.part));
  return exam.trainingSets.flatMap(set => getExamTrainingSetQuestions(exam, set.setNumber, undefined, lang)
    .map(q => standard(q, !locked.has(set.id + ":" + trainingPartOf(set.id, q.questionId)))));
}

/** Reuse the same totals as Your Stats. The round never writes to the store. */
export async function prepHistory(source: PrepSource): Promise<PrepHistory> {
  if (source.kind === "v2") {
    const { useV2Store } = await import("@/store/useV2Store");
    const { v2QuestionPerformance } = await import("@/lib/v2/questionStats");
    return v2QuestionPerformance(useV2Store.getState(), source.exam.id);
  }
  const { useStore } = await import("@/store/useStore");
  const state = source.kind === "dmv" ? source.state : source.exam.stateCode;
  return new Map(useStore.getState().getQuestionPerformance(state)
    .map(p => [p.questionId, { answered: p.timesAnswered, wrong: p.timesWrong }]));
}

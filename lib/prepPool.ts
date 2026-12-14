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

function standard(question: Question): PrepItem {
  return { id: question.questionId, topic: question.category, question, kind: "standard" };
}

/** Read only training sets and drills. Test-only questions and held-out forms
 * never enter the pool, even for Premium or a learner who has taken the test. */
export async function prepPool(source: PrepSource, lang: Language): Promise<PrepItem[]> {
  if (source.kind === "dmv") {
    const { getTrainingSetQuestions } = await import("@/lib/testGenerator");
    return [1, 2, 3, 4].flatMap(n => getTrainingSetQuestions(n, source.state, lang).map(standard));
  }
  if (source.kind === "v2") {
    const { exam } = source;
    if (!exam.premium) return [];
    const { getBank } = await import("@/lib/v2/bank");
    const { drillQuestions } = await import("@/lib/v2/training");
    const bank = getBank(exam.id).questions;
    return exam.drills.flatMap(d => drillQuestions(bank, d, exam).map((question): PrepItem => ({
      id: question.id, topic: d.key, question, kind: "v2",
    })));
  }

  // State variants use their own bank loader.
  const { exam } = source;
  if (exam.variantOf) {
    const { loadStateBank } = await import("@/lib/stateBankLoader");
    await loadStateBank(exam.id);
  } else {
    const { loadExamBank } = await import("@/lib/examBankLoader");
    await loadExamBank(source);
  }
  const { getExamTrainingSetQuestions } = await import("@/lib/examTestGenerator");
  return exam.trainingSets.flatMap(set =>
    getExamTrainingSetQuestions(exam, set.setNumber, undefined, lang).map(standard));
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

import { getExamQuestions } from "@/lib/examData";
import { getQuestionsData } from "@/lib/testGenerator";
import { getBank, getQuestionIndex, getStimulus } from "@/lib/v2/bank";
import { DMV_EXAM_ID, classExamInfo } from "@/lib/classes";
import { DMV_LANGUAGES, type Language } from "@/i18n";
import type { Question } from "@/types";
import type { QuestionV2, Stimulus } from "@/lib/v2/types";

// Question text for the class page, from whichever bank a class's test uses:
// the DMV bank, a v1 registry bank or a v2 bank. Server only. Request paths
// call loadClassBank() first so only that exam's bank loads; crons import
// classBanksAll for every bank.

export interface ClassQuestionDisplay {
  question: string;
  options: string[];
  /** The correct answer as text, for every format ("" only when the item has no key). */
  answer: string;
  category: string;
  explanation: string;
}

function fromV1(q: Question): ClassQuestionDisplay {
  return {
    question: q.question,
    options: [q.optionA, q.optionB, q.optionC, q.optionD].filter(Boolean),
    answer: q[`option${q.correctAnswer}` as "optionA"] ?? "",
    category: q.category,
    explanation: q.explanation ?? "",
  };
}

/** Every v2 format's answer as one line of text (report replies, the class page). */
export function v2AnswerText(q: QuestionV2): string {
  const key = q.correct ?? [];
  const pick = (list: string[] | undefined, i: number) => list?.[i] ?? "";
  switch (q.format) {
    case "single":
    case "multi":
      return key.map((i) => pick(q.options, i)).filter(Boolean).join("; ");
    case "numeric":
      return String(q.numeric?.answers?.[0] ?? "");
    case "order":
      return key.map((i) => pick(q.options, i)).filter(Boolean).join(" → ");
    case "matrix":
      return (q.rows ?? []).map((row, r) => `${row}: ${pick(q.columns, key[r])}`).join(" · ");
    case "cloze":
      return (q.blanks ?? []).map((b, i) => pick(b, key[i])).filter(Boolean).join(" · ");
    case "bowtie": {
      const flat = (q.groups ?? []).flatMap((g) => g.options);
      return key.map((i) => flat[i] ?? "").filter(Boolean).join("; ");
    }
    case "highlight": {
      const marks = [...(q.passage || q.stem).matchAll(/\{\{([^{}]+)\}\}/g)].map((m) => m[1]);
      return key.map((i) => marks[i] ?? "").filter(Boolean).join("; ");
    }
    default:
      return "";
  }
}

/** The stem as plain reading text: highlight markers unwrapped, cloze blanks as ___. */
function plainStem(stem: string): string {
  return stem.replace(/\{\{([^{}]+)\}\}/g, "$1").replace(/\[\[\d+\]\]/g, "___");
}

function fromV2(q: QuestionV2): ClassQuestionDisplay {
  const choice = (q.format === "single" || q.format === "multi") && q.options && q.correct;
  return {
    question: plainStem(q.stem),
    options: choice ? q.options! : [],
    answer: v2AnswerText(q),
    category: q.domain,
    explanation: q.explanation ?? "",
  };
}

/**
 * Load only this exam's bank (a dynamic import, so the other few hundred
 * banks stay out of memory and cold starts). Await it before
 * classQuestionLookup(). Falls back to loading every bank when the exam's
 * module is not at the usual path (state variants and the like).
 */
export async function loadClassBank(examId: string): Promise<void> {
  if (examId === DMV_EXAM_ID) return;
  try {
    if (classExamInfo(examId)?.kind === "v2") {
      await import(`@/lib/v2/banks/${examId}`);
      getBank(examId);
    } else {
      await import(`@/lib/banks/${examId}`);
      getExamQuestions(examId as Parameters<typeof getExamQuestions>[0]);
    }
  } catch {
    await import("@/lib/server/classBanksAll");
  }
}

/** `language` picks a translated bank where the test has one (report replies); otherwise the test's own. */
export function classQuestionLookup(examId: string, language?: Language): (questionId: string) => ClassQuestionDisplay | undefined {
  try {
    const kind = classExamInfo(examId)?.kind;
    if (examId === DMV_EXAM_ID) {
      const byId = new Map(getQuestionsData(language && DMV_LANGUAGES.includes(language) ? language : "en").map((q) => [q.questionId, q]));
      return (id) => (byId.has(id) ? fromV1(byId.get(id)!) : undefined);
    }
    if (kind === "v2") {
      const index = getQuestionIndex(examId);
      return (id) => (index.has(id) ? fromV2(index.get(id)!) : undefined);
    }
    const byId = new Map(getExamQuestions(examId as Parameters<typeof getExamQuestions>[0], language).map((q) => [q.questionId, q]));
    return (id) => (byId.has(id) ? fromV1(byId.get(id)!) : undefined);
  } catch {
    return () => undefined;
  }
}

export interface WholeQuestion {
  question: QuestionV2;
  stimulus: Stimulus | null;
}

/**
 * One question whole, in the shape QuestionView draws, for the admin sheet's
 * "See question". A DMV or v1 question becomes a single-answer item. Call
 * loadClassBank() first. Undefined once the question is no longer in the bank.
 */
export function wholeQuestion(examId: string, questionId: string, language?: Language): WholeQuestion | undefined {
  try {
    if (classExamInfo(examId)?.kind === "v2") {
      const question = getQuestionIndex(examId).get(questionId);
      return question && { question, stimulus: getStimulus(examId, question) };
    }
  } catch {
    return undefined;
  }
  const q = classQuestionLookup(examId, language)(questionId);
  if (!q) return undefined;
  const { question: stem, options, answer, category: domain, explanation } = q;
  return {
    question: { id: questionId, section: "", test: 0, module: 0, domain, difficulty: 1, format: "single", stem, options, correct: [options.indexOf(answer)], explanation },
    stimulus: null,
  };
}

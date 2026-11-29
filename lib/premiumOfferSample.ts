import type { Language } from "@/i18n";
import type { Question } from "@/types";
import { loadExamBank } from "@/lib/examAppRoute";
import { getExamQuestions } from "@/lib/examData";
import { examTestQuestions } from "@/lib/examTestGenerator";
import { getExamById } from "@/lib/exams";
import { getSignIdForQuestion } from "@/lib/signImages";
import { shuffleQuestionOptions } from "@/lib/shuffleOptions";
import { getBank } from "@/lib/v2/bank";
import { relabelChoices } from "@/lib/v2/grading";
import { isDrillLocked, isTestLocked } from "@/lib/v2/premium";
import { isPrintable, samplePassage } from "@/lib/v2/printable";
import { EXAMS_V2 } from "@/lib/v2/registry";
import { optionOrderFor } from "@/lib/v2/session";
import { drillCoversQuestion, drillQuestions } from "@/lib/v2/training";
import type { ExamV2Config, QuestionV2 } from "@/lib/v2/types";

export interface PremiumOfferSample {
  id: string;
  stem: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  rich?: boolean;
  passage?: string;
}

// State exam routes register their own grouped bank on entry. A preview can
// also be opened outside that route (for example from the paywall gallery).
const STATE_BANKS: Record<string, () => Promise<unknown>> = {
  realestate: () => import("@/lib/banks/realEstateStates"),
  insurance: () => import("@/lib/banks/lifeHealthStates"),
  pnc: () => import("@/lib/banks/propertyCasualtyStates"),
};

function sampleV1(pool: Question[], topic?: string): PremiumOfferSample | null {
  const valid = pool.filter(q => q.explanation?.trim() && !getSignIdForQuestion(q.questionId));
  const q = (topic && valid.find(item => item.category === topic)) || valid[0];
  if (!q) return null;
  const shown = shuffleQuestionOptions(q);
  return {
    id: shown.questionId, stem: shown.question, options: [shown.optionA, shown.optionB, shown.optionC, shown.optionD],
    correctIndex: "ABCD".indexOf(shown.correctAnswer), explanation: shown.explanation,
  };
}

function sampleV2(exam: ExamV2Config, topic?: string): PremiumOfferSample | null {
  const freeTests = new Set(exam.tests
    .filter(test => !test.heldOut && !isTestLocked(exam, test.number, false))
    .map(test => test.number));
  const bank = getBank(exam.id).questions;
  // The offer can expand a whole plain-text reading passage. Public topic
  // pages and search results keep their shorter default.
  const readable = (q: QuestionV2) =>
    !!q.explanation?.trim() && isPrintable(exam.id, q, "any", Infinity);
  let candidates = bank.filter(q => freeTests.has(q.test) && readable(q));
  if (!candidates.length) {
    // PSAT reserves every full test. Its test-0 practice items live in the
    // drills; use only questions reachable from an unlocked drill.
    candidates = exam.drills.filter(d => !isDrillLocked(exam, d.key, false))
      .flatMap(d => drillQuestions(bank, d, exam))
      .filter(q => q.test === 0 && readable(q));
  }
  const drill = topic && exam.drills.find(d => d.key === topic);
  const topicMatches = topic ? candidates.filter(q => drill ? drillCoversQuestion(drill, q) : q.domain === topic) : [];
  const pool = topicMatches.length ? topicMatches : candidates;
  const q = pool.find(item => !item.passage && !item.stimulusId) ?? pool[0];
  if (!q) return null;
  const order = optionOrderFor(q);
  const passage = samplePassage(exam.id, q, Infinity);
  return {
    id: q.id, stem: q.stem, options: order.map(i => q.options![i]),
    correctIndex: order.indexOf(q.correct![0]), explanation: relabelChoices(q.explanation, order),
    rich: true, passage: passage ? [passage.title, passage.text].filter(Boolean).join("\n\n") : undefined,
  };
}

/** One item from a free practice test or drill. Opening or answering the preview never starts a test or saves an answer. */
export async function loadPremiumOfferSample(examId: string, language: Language, topic?: string): Promise<PremiumOfferSample | null> {
  if (examId === "dmv" || examId === "driving") {
    const { generateTest } = await import("@/lib/testGenerator");
    // With no state selected, Test 1 contains only its universal questions.
    const free = generateTest(1, "", language).sort((a, b) => a.questionId.localeCompare(b.questionId));
    return sampleV1(free, topic);
  }
  const v1 = getExamById(examId);
  if (v1) {
    try { getExamQuestions(v1.id, language); }
    catch {
      const loadState = v1.variantOf && STATE_BANKS[v1.variantOf];
      if (loadState) await loadState();
      else await loadExamBank({ kind: "v1", exam: v1 });
    }
    return sampleV1(examTestQuestions(v1, 1, language), topic);
  }
  const v2 = EXAMS_V2.find(exam => exam.id === examId);
  if (!v2) return null;
  await loadExamBank({ kind: "v2", exam: v2 });
  return sampleV2(v2, topic);
}

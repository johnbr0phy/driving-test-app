import type { PremiumOfferContext } from "@/components/ContextualPremiumOffer";
import { examTestLength, isMockTest, type ExamConfig } from "@/lib/exams";
import type { DrillDef, ExamV2Config } from "@/lib/v2/types";

function itemTitle(shortName: string, label: string) {
  return label.startsWith(shortName + " ") ? label : `${shortName} ${label}`;
}

/** The exact step the learner tapped. The sample is independent of the paid test. */
export function practiceTestOffer(exam: ExamConfig, number: number, label = `Practice Test ${number}`): PremiumOfferContext {
  const length = examTestLength(exam, number);
  if (exam.mockExams && isMockTest(exam, number)) {
    return {
      examId: exam.id,
      kind: "mock",
      title: `${exam.shortName} full-length mock${exam.mockExams.count > 1 ? ` ${number - exam.testCount}` : ""}`,
      detail: `${length} questions · ${exam.mockExams.minutes} minutes`,
      benefits: ["Practice pacing yourself against the clock.", "Review the questions you missed after the mock."],
    };
  }
  return {
    examId: exam.id,
    kind: "test",
    title: itemTitle(exam.shortName, label),
    detail: `${length} questions`,
    benefits: ["See your score and review the questions you missed."],
  };
}

export function trainingSetOffer(exam: ExamConfig, label: string, size?: number, topic?: string): PremiumOfferContext {
  return {
    examId: exam.id,
    kind: "drill",
    title: itemTitle(exam.shortName, label),
    detail: size === undefined ? undefined : `${size} training questions`,
    topic,
    benefits: ["Questions you miss come back so you can practice them again."],
  };
}

export function timedTestOffer(exam: ExamV2Config, name: string): PremiumOfferContext {
  const shape = exam.sections.length === 1
    ? `${exam.sections[0].modules.reduce((n, m) => n + m.questionCount, 0)} questions`
    : `${exam.sections.length} sections`;
  return {
    examId: exam.id,
    kind: "test",
    title: itemTitle(exam.shortName, name),
    detail: `${shape} · ${exam.testLength}`,
    benefits: ["See your results by topic and review your answers."],
  };
}

export function drillOffer(exam: ExamV2Config, drill: DrillDef, label: string): PremiumOfferContext {
  return {
    examId: exam.id,
    kind: "drill",
    title: itemTitle(exam.shortName, label),
    detail: drill.blurb,
    topic: drill.key,
    benefits: ["Get feedback after each answer and try missed questions again."],
  };
}

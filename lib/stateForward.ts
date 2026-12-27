import type { TestLanguage } from "@/i18n";
import { getExamRoutes } from "@/lib/examRoutes";
import { ExamConfig, examPracticeLanguages, examSetBase, examTestIds } from "@/lib/exams";

// When a family's dashboard (/cna, /security-guard, /real-estate...) sends someone on to their
// state's version. A state version keeps its own progress, so forwarding
// someone who has been studying the national exam would hide that work behind
// an empty dashboard. This matters most when a family gains its first states
// (CNA, Dec 2026; security guard, Dec 2026): people
// already studying the national exam stay where their work is, and the
// dashboard links to their state's version instead.

/** The parts of the store that hold someone's work on an exam. */
export interface ExamWork {
  completedTests: readonly { state: string; testNumber: number }[];
  currentTests: Readonly<Record<number, { questions: readonly unknown[] } | undefined>>;
  trainingSets: Readonly<Record<number, { masteredIds?: readonly string[]; wrongQueue?: readonly string[] } | undefined>>;
}

/** True when the person has any test or training progress on this exam (its own ids, not its family's or a state's). */
export function examHasWork(exam: ExamConfig, work: ExamWork): boolean {
  const testIds = examTestIds(exam);
  if (work.completedTests.some((s) => s.state === exam.stateCode && testIds.includes(s.testNumber))) return true;
  if (testIds.some((id) => (work.currentTests[id]?.questions.length ?? 0) > 0)) return true;
  const setBase = examSetBase(exam);
  return exam.trainingSets.some((_, i) => {
    const set = work.trainingSets[setBase + i + 1];
    return (set?.masteredIds?.length ?? 0) > 0 || (set?.wrongQueue?.length ?? 0) > 0;
  });
}

/**
 * Whether the family dashboard `family` may send this person on to `variant`
 * on its own: never when the state version is not offered in the language they
 * study in, and not when they have work on the national exam and none yet on
 * the state version (they can still go there from the state line or picker).
 */
export function mayForwardToVariant(family: ExamConfig, variant: ExamConfig | undefined, lang: TestLanguage, work: ExamWork): boolean {
  if (!variant || variant.variantOf !== family.id) return false;
  if (!examPracticeLanguages(variant).includes(lang)) return false;
  return !examHasWork(family, work) || examHasWork(variant, work);
}

/** Preserve Spanish, Korean or Simplified Chinese when moving between national and state practice. An
 * English-only destination keeps its own language and saved preference. */
export function stateDashboardHref(target: ExamConfig, lang: TestLanguage): string {
  const url = getExamRoutes(target.id).dashboard;
  return (lang === "es" || lang === "ko" || lang === "zh") && target.translations?.[lang] ? `${url}?lang=${lang}` : url;
}

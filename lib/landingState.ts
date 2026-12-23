import type { TestLanguage } from "@/i18n";
import { examPracticeLanguages, getExamById, getExamVariant, getExamVariants } from "@/lib/exams";
import { mayForwardToVariant, stateDashboardHref, type ExamWork } from "@/lib/stateForward";
import type { LandingTryQuestion } from "@/lib/landingTryQuestion";
import { states } from "@/data/states";

export type LandingStatePreview = { state: string | null; question: LandingTryQuestion | null };

export function stateLandingFamily(id: string | undefined) {
  const exam = id ? getExamById(id) : undefined;
  return exam && !exam.variantOf && getExamVariants(exam.id).length ? exam : undefined;
}

/** Only an actual registered state and a complete bank in the landing language. */
export function landingStateVariant(familyId: string, state: string | null, lang: TestLanguage) {
  const variant = state && states.some(s => s.code === state) ? getExamVariant(familyId, state) : undefined;
  return variant && examPracticeLanguages(variant).includes(lang) ? variant : undefined;
}

/** Both layouts must commit the very same exam as the displayed question.
 * Never forward existing national work into an empty state dashboard. */
export function resolveLandingState(familyId: string, lang: TestLanguage, preview: LandingStatePreview, work: ExamWork) {
  const family = stateLandingFamily(familyId);
  const variant = landingStateVariant(familyId, preview.state, lang);
  if (!family || !variant || !mayForwardToVariant(family, variant, lang, work) ||
      (preview.question && preview.question.examId !== variant.id)) return undefined;
  return { question: preview.question, dashboardHref: stateDashboardHref(variant, lang), exam: variant };
}

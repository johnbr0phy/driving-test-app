import type { TestLanguage } from "@/i18n";
import { getExamVariants, examPracticeLanguages } from "@/lib/exams";
import { loadStateBank } from "@/lib/stateBankLoader";
import { stateDashboardHref } from "@/lib/stateForward";
import { pickLandingTryQuestion, type LandingTryQuestion } from "@/lib/landingTryQuestion";
import { stateNameEs } from "@/lib/stateSpanish";

/** Server only, run during static landing generation. One free opener per
 * supported state, not any full question bank. The browser receives only
 * the family/language of the page it opened. */
export async function buildStateOpeners(familyId: string, lang: TestLanguage) {
  const openers: Record<string, LandingTryQuestion> = {};
  for (const variant of getExamVariants(familyId)) {
    const jurisdiction = variant.jurisdiction;
    if (!jurisdiction || !examPracticeLanguages(variant).includes(lang)) continue;
    await loadStateBank(variant.id);
    const question = pickLandingTryQuestion(stateDashboardHref(variant, lang), lang, {
      examId: variant.id, mention: lang === "es" ? stateNameEs(jurisdiction) : jurisdiction.name,
    });
    if (question) openers[jurisdiction.code] = question;
  }
  return openers;
}

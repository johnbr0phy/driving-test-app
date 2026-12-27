// Server only. Resolve exam from the registry and verify access before calling.
import { getBank } from "./bank";
import { v2Translations } from "./languages";
import { loadTranslation } from "./loadTranslation";
import { studyLanguages, type TranslationMap } from "./studyTranslations";
import { drillQuestions } from "./training";
import type { TestLanguage } from "@/i18n";
import type { ExamV2Config, QuestionBank, QuestionV2 } from "./types";

/**
 * Keep the union of free tests and actual free drill selections, including
 * drill-only questions. An item can be in both a paid and a free activity.
 * Compute each drill on the original bank, before any redactions.
 */
function freeBank(exam: ExamV2Config, bank: QuestionBank): QuestionBank {
  const { premium } = exam;
  if (!premium) return bank;

  const tests = new Set(exam.tests.filter(t => !premium.lockedTests.includes(t.number)).map(t => t.number));
  const drills = new Set<QuestionV2>();
  const skillLabels = new Set<string>();
  for (const drill of exam.drills) {
    const filter = drill.skillFilter;
    if (filter) {
      for (const label of "include" in filter ? filter.include : filter.exclude) skillLabels.add(label);
    }
    if (premium.lockedDrills.includes(drill.key)) continue;
    for (const question of drillQuestions(bank.questions, drill, exam)) drills.add(question);
  }

  const stimuli: QuestionBank["stimuli"] = {};
  const questions = bank.questions.map((q): QuestionV2 => {
    if (tests.has(q.test) || drills.has(q)) {
      if (q.stimulusId) stimuli[q.stimulusId] = bank.stimuli[q.stimulusId];
      return q;
    }
    // Evenly spaced drill selections and legacy progress calculations depend
    // on the full pool and its order. Whitelist only the fields they use.
    const { id, section, domain, difficulty, test, module } = q;
    const skill = q.skill && skillLabels.has(q.skill) ? q.skill : undefined;
    return { redacted: true, id, section, domain, skill, difficulty, test, module, format: "single", stem: "", explanation: "" };
  });
  return { questions, stimuli };
}

export async function getV2BankForAccess(exam: ExamV2Config, fullAccess: boolean, language?: TestLanguage): Promise<QuestionBank> {
  await import(`./banks/${exam.id}`);
  const original = getBank(exam.id);
  const bank = fullAccess ? original : freeBank(exam, original);

  // The translation files contain full prompts and answers too. Never import
  // them in a client module or attach them to the process-wide bank.
  if (language && v2Translations(exam.id).includes(language)) {
    const { localized, copy } = await loadTranslation(exam, bank, language);
    return language === "es" ? { ...localized, spanishCopy: copy }
      : { ...localized, localizedCopy: { language, copy } };
  }

  const languages = studyLanguages(exam.id);
  if (!languages.length) return bank;
  const translations: QuestionBank["translations"] = {};
  for (const lang of languages) {
    const file: TranslationMap = (await import(`../../data/v2-study/${exam.id}.${lang}.json`)).default;
    const visible: TranslationMap = {};
    for (const q of bank.questions) if (!q.redacted && file[q.id]) visible[q.id] = file[q.id];
    translations[lang] = visible;
  }
  return { ...bank, translations };
}

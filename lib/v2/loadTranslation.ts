// Server and review CLI only. The browser gets the filtered result, never the overlay.
import type { TestLanguage } from "@/i18n";
import { installedSpanishV2, v2Translations } from "./languages";
import { translatedBank, type SpanishV2Bank } from "./spanishBank";
import spanishCopy from "./spanishCopy.json";
import type { ExamV2Config, QuestionBank, SpanishV2Copy } from "./types";

// Check every display field used by the localized config, including the
// source's optional notes and domain keys. Never silently use English copy.
export function checkCopy(exam: ExamV2Config, copy: SpanishV2Copy) {
  const { name, shortName, fullName, tagline, domainLabels, goalNotes, testLength, breakNote } = exam;
  const expected = {
    name, shortName, fullName, tagline, domainLabels, goalNotes, testLength, breakNote,
    copy: exam.copy, compositeName: exam.composite.name, benefits: exam.premium?.benefits,
    sections: exam.sections.map(({ name, shortName, directions, reference }) => ({ name, shortName, directions, reference })),
    drills: exam.drills.map(({ name, blurb }) => ({ name, blurb })),
    tests: exam.tests.map(({ name }) => ({ name })),
  };
  function check(source: unknown, target: unknown, path: string) {
    if (source == null) return;
    if (typeof source === "string" && typeof target === "string" && (!source.trim() || target.trim())) return;
    if (typeof source === "object" && target && typeof target === "object" &&
        (Array.isArray(source) ? Array.isArray(target) && source.length === target.length : !Array.isArray(target))) {
      for (const [key, value] of Object.entries(source)) {
        check(value, (target as Record<string, unknown>)[key], path + "." + key);
      }
      return;
    }
    throw new Error("Incomplete translation at " + path);
  }
  check(expected, copy, exam.id);
}

export async function loadTranslation(exam: ExamV2Config, bank: QuestionBank, language: TestLanguage) {
  const { id } = exam;
  // Preflight also reads installed Spanish translations while they are hidden.
  if (language === "es" ? !installedSpanishV2(id) : !v2Translations(id).includes(language)) {
    throw new Error("Missing V2 translation for " + id + "." + language);
  }
  const { overlay, copy }: { overlay: SpanishV2Bank; copy: SpanishV2Copy } = language === "es"
    ? { overlay: (await import(`../../data/v2-es/${id}.json`)).default, copy: (spanishCopy as unknown as Record<string, SpanishV2Copy>)[id] }
    : (await import(`../../data/v2-localized/${id}.${language}.json`)).default;
  if (!copy || !overlay?.stimuli || !overlay.questions) throw new Error("Incomplete translation for " + id + "." + language);
  if (language !== "es") checkCopy(exam, copy);
  return { overlay, copy, localized: translatedBank(id, bank, overlay, language) };
}

/**
 * Study translations for v2 drills (Dec 2026, for ESL classes): a second
 * language shown under the English, line by line, while someone trains. The
 * English stays the question; the translation only helps the reader learn how
 * the exam phrases things. Practice tests stay English only, like the real exam.
 *
 * This is not a translated exam (no test language, no landing, no picker):
 * each file in data/v2-study/<examId>.<lang>.json maps a question id to its
 * stem, options, matrix rows and columns and explanation in that language, with
 * the same array lengths and order as the bank. The server includes only translations for
 * accessible questions in the bank. tests/v2-study-translations.test.cjs keeps
 * them in step with the banks.
 */

export type StudyLanguage = "es";

export interface QuestionTranslation {
  stem?: string;
  options?: string[];
  rows?: string[];
  columns?: string[];
  explanation?: string;
  passage?: string;
}

export type TranslationMap = Record<string, QuestionTranslation>;

const LANGUAGES: Record<string, StudyLanguage[]> = {
  techplus: ["es"],
  aplus: ["es"],
  netplus: ["es"],
  secplus: ["es"],
};

/** The switch's words, in both languages, since it is for people who read either. */
export const STUDY_LANGUAGE_LABELS: Record<StudyLanguage, { show: string; hide: string; heading: string }> = {
  es: {
    show: "Show Spanish / Ver en español",
    hide: "Hide Spanish / Ocultar español",
    heading: "En español",
  },
};

export function studyLanguages(examId: string): StudyLanguage[] {
  return LANGUAGES[examId] ?? [];
}

/** localStorage key for whether the switch is on, per exam. */
export const studyLanguageStorageKey = (examId: string) => `tt-study-lang:${examId}`;

/**
 * Study translations for v2 drills (Dec 2026, for ESL classes): a second
 * language shown under the English, line by line, while someone trains. The
 * English stays the question; the translation only helps the reader learn how
 * the exam phrases things. Practice tests stay English only, like the real exam.
 *
 * This is not a translated exam (no test language, no landing, no picker):
 * each file in data/v2-study/<examId>.<lang>.json maps a question id to its
 * stem, options, matrix rows and columns and explanation in that language, with
 * the same array lengths and order as the bank. Files load on demand, only
 * when someone turns the switch on. tests/v2-study-translations.test.cjs keeps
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

const LOADERS: Record<string, Partial<Record<StudyLanguage, () => Promise<TranslationMap>>>> = {
  techplus: { es: () => import("@/data/v2-study/techplus.es.json").then((m) => m.default as TranslationMap) },
  aplus: { es: () => import("@/data/v2-study/aplus.es.json").then((m) => m.default as TranslationMap) },
  netplus: { es: () => import("@/data/v2-study/netplus.es.json").then((m) => m.default as TranslationMap) },
  secplus: { es: () => import("@/data/v2-study/secplus.es.json").then((m) => m.default as TranslationMap) },
};

/** The switch's words, in both languages, since it is for people who read either. */
export const STUDY_LANGUAGE_LABELS: Record<StudyLanguage, { show: string; hide: string; heading: string; loading: string }> = {
  es: {
    show: "Show Spanish / Ver en español",
    hide: "Hide Spanish / Ocultar español",
    heading: "En español",
    loading: "Cargando español…",
  },
};

export function studyLanguages(examId: string): StudyLanguage[] {
  return Object.keys(LOADERS[examId] ?? {}) as StudyLanguage[];
}

const cache: Record<string, Promise<TranslationMap>> = {};

export function loadStudyTranslation(examId: string, lang: StudyLanguage): Promise<TranslationMap> | null {
  const load = LOADERS[examId]?.[lang];
  if (!load) return null;
  const key = `${examId}:${lang}`;
  cache[key] ??= load().catch((err) => {
    delete cache[key];
    throw err;
  });
  return cache[key];
}

/** localStorage key for whether the switch is on, per exam. */
export const studyLanguageStorageKey = (examId: string) => `tt-study-lang:${examId}`;

"use client";

import { useCallback } from "react";
import { useTranslation } from "@/contexts/LanguageContext";
import { useStore } from "@/store/useStore";
import { examBaseLanguage, examPracticeLanguages, getExamById } from "@/lib/exams";
import type { TestLanguage } from "@/i18n";
import { dmvLanguagesFor, testLanguageFor } from "@/lib/testLanguage";
import { v2Translations } from "@/lib/v2/languages";

export { dmvLanguagesFor, testLanguageFor };

/** The language a test's questions are in (lib/testLanguage.ts), with its
 *  choices and a setter for the dashboard's "Questions in". */
export function useTestLanguage<L extends TestLanguage>(examId: string, offered: L[], base: L = offered[0]) {
  const { preferredLanguage } = useTranslation();
  const pick = useStore((s) => s.testLanguages?.[examId]);
  const setTestLanguage = useStore((s) => s.setTestLanguage);
  return {
    lang: testLanguageFor(pick, offered, preferredLanguage, base),
    offered,
    /** True once the person picked a language for this exam. */
    picked: offered.some(l => l === pick),
    setLang: useCallback((lang: L) => setTestLanguage(examId, lang), [examId, setTestLanguage]),
  };
}

/** The DMV's question language for the selected state. */
export function useDmvTestLanguage() {
  const state = useStore((s) => s.selectedState);
  return useTestLanguage("dmv", dmvLanguagesFor(state), "en");
}

/** Follow the language of a landing without rewriting the site preference. */
export function selectLandingLanguage(examId: string, lang?: TestLanguage) {
  const translations = v2Translations(examId);
  if (translations.length) {
    if (!lang || lang === "en" || translations.some(item => item === lang)) useStore.getState().setTestLanguage(examId, lang ?? "en");
    return;
  }
  const exam = getExamById(examId);
  if (!exam?.translations) return;
  // Base landings omit lang. Following a link back to English must also
  // replace a saved translation when the learner starts this test.
  const choice = lang ?? examBaseLanguage(exam);
  if (examPracticeLanguages(exam).includes(choice)) useStore.getState().setTestLanguage(exam.id, choice);
}

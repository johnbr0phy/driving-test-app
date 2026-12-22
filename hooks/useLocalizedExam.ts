"use client";

import { useEffect, useMemo } from "react";
import { interfaceForTest } from "@/i18n";
import { ExamConfig, examBaseLanguage, examPracticeLanguages, localizeExam } from "@/lib/exams";
import { getExamRoutes } from "@/lib/examRoutes";
import { regionOfTest } from "@/lib/region";
import { examUi } from "@/lib/examUi";
import { useHydration } from "@/hooks/useHydration";
import { useTestLanguage } from "@/hooks/useTestLanguage";

/**
 * A registry exam in its test language (hooks/useTestLanguage.ts): the
 * person's pick on its dashboard, else their own language when the exam is
 * offered in it (ExamConfig.translations), else the exam's own language. The
 * localized config, its routes, the page copy, and `lang` to pass to the
 * question generators, plus what the dashboard's language choice needs.
 */
export function useLocalizedExam(source: ExamConfig) {
  const choices = useMemo(() => examPracticeLanguages(source), [source]);
  const { lang: selected, offered, picked, setLang } = useTestLanguage(source.id, choices, examBaseLanguage(source));
  // A shared practice URL can select a language before the hydrated runner
  // creates its attempt. Consume it once so a later dashboard pick wins.
  const hydrated = useHydration();
  const requested = hydrated && offered.length > 1 ? new URLSearchParams(window.location.search).get("lang") : null;
  const choice = offered.find(code => code === requested);
  const lang = choice ?? selected;
  useEffect(() => {
    if (!choice) return;
    const url = new URL(window.location.href);
    url.searchParams.delete("lang");
    window.history.replaceState(window.history.state, "", url);
    setLang(choice);
  }, [choice, setLang]);
  const locale = source.locale === "pt-BR" && lang === "pt" ? "pt-BR" : regionOfTest(source.id) === "UK" ? "en-GB" : "en-US";
  return {
    exam: localizeExam(source, lang),
    routes: getExamRoutes(source.id, lang),
    ui: examUi(lang, locale),
    lang,
    interfaceLang: interfaceForTest(lang),
    testLanguages: offered,
    testLanguagePicked: picked,
    setTestLanguage: setLang,
  };
}

"use client";

import { useTranslation } from "@/contexts/LanguageContext";
import { quizPlayCopy } from "@/i18n/quizPlay";

export function useQuizPlay() {
  const { language, englishLocale, t } = useTranslation();
  return {
    c: quizPlayCopy(language, englishLocale),
    language,
    locale: language === "en" ? englishLocale : language,
    t,
  };
}

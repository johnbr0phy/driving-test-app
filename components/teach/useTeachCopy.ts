"use client";

import { useTranslation } from "@/contexts/LanguageContext";
import { pickTeachCopy, type TeachCopy } from "@/components/teach/teachCopy";
import { TRANSLATED_TEACH_COPY } from "@/components/teach/copy";

/** Teacher pages and quiz reports share the person's interface language. */
export function useTeachCopy(): TeachCopy {
  const { language, englishLocale } = useTranslation();
  return pickTeachCopy(language, englishLocale, TRANSLATED_TEACH_COPY);
}

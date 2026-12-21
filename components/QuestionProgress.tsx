"use client";

import { useTranslation } from "@/contexts/LanguageContext";

// Only a cold or unusually slow start needs a visual cue. No minimum wait.
export function QuestionProgress() {
  const { t } = useTranslation();
  return (
    <div role="status" className="flex-1">
      <span className="sr-only">{t("common.loading")}</span>
      <div aria-hidden="true" className="question-progress fixed inset-x-0 top-0 z-50 h-0.5 bg-brand" />
    </div>
  );
}

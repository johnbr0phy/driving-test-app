"use client";

import { useTranslation } from "@/contexts/LanguageContext";

export function QuestionSkeleton() {
  const { t } = useTranslation();
  return (
    <div role="status" className="mx-auto w-full max-w-2xl px-5 py-6">
      <span className="sr-only">{t("common.loading")}</span>
      <div aria-hidden="true" className="motion-safe:animate-pulse">
        <div className="mb-10 h-2 rounded-full bg-gray-200 dark:bg-gray-800" />
        <div className="mb-3 h-5 w-11/12 rounded bg-gray-200 dark:bg-gray-700" />
        <div className="mb-8 h-5 w-2/3 rounded bg-gray-200 dark:bg-gray-700" />
        {[70, 52, 64, 58].map(width => (
          <div key={width} className="mb-3 flex items-center gap-4 rounded-xl border border-gray-200 p-5 dark:border-gray-800">
            <div className="h-6 w-6 rounded-full bg-gray-100 dark:bg-gray-800" />
            <div style={{ width: width + "%" }} className="h-4 rounded bg-gray-100 dark:bg-gray-800" />
          </div>
        ))}
      </div>
    </div>
  );
}

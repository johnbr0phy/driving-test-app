"use client";

import { QuestionProgress } from "@/components/QuestionProgress";

import { useTranslation } from "@/contexts/LanguageContext";

export function DmvBankStatus({ failed }: { failed: boolean }) {
  const { t } = useTranslation();
  if (!failed) return <QuestionProgress />;
  return <div className="p-6 text-center" role="status">
    <p>{t("testPage.unableToLoad")}</p>
    <button className="mt-3 underline" onClick={() => window.location.reload()}>{t("results.tryAgain")}</button>
  </div>;
}

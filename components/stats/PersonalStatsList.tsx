"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useTranslation } from "@/contexts/LanguageContext";
import type { QuestionWithPerformance } from "@/hooks/usePersonalStats";
import { GatedStatsList, type StatsChip, StatsTile } from "./StatsParts";

/** Guests and signed-in learners use the same list, price and unlock card.
 * Guest rows have already been restricted to this browser's answered items. */
export function PersonalStatsList({ rows, renderRow, chipFor, isPremium, preview, price, practiceHref, signupHref, onUnlock }: {
  rows: QuestionWithPerformance[];
  renderRow: (item: QuestionWithPerformance) => ReactNode;
  chipFor: (item: QuestionWithPerformance) => StatsChip;
  isPremium: boolean;
  preview: boolean;
  price: string;
  practiceHref: string;
  signupHref: string;
  onUnlock: () => void;
}) {
  const { t } = useTranslation();
  const list = (
    <GatedStatsList
      items={rows}
      isPremium={isPremium}
      keyOf={item => item.question.questionId}
      renderRow={renderRow}
      previewOf={item => ({ chip: chipFor(item), text: item.question.question })}
      lockTitle={count => `${count} ${t(count === 1 ? "stats.question" : "stats.moreQuestions")}`}
      lockSubtitle={t("stats.unlockPremiumStats")}
      lockCta={price ? `${t("paywall.getPremium")} · ${price}` : t("paywall.getPremium")}
      onUnlock={onUnlock}
    />
  );
  if (!preview) return list;

  const answered = rows.reduce((total, row) => total + row.timesAnswered, 0);
  const wrong = rows.reduce((total, row) => total + row.wrong, 0);

  if (!answered) return (
    <div className="rounded-xl border border-gray-100 bg-white p-6 text-center dark:border-gray-800 dark:bg-gray-900">
      <p className="mb-3 text-sm text-gray-600 dark:text-gray-300">{t("stats.noDataYet")}</p>
      <Link href={practiceHref} className="inline-block rounded-full bg-brand px-5 py-3 text-sm font-bold text-white hover:bg-brand-hover">
        {t("common.startPracticing")}
      </Link>
    </div>
  );

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2">
        <StatsTile value={String(answered)} label={t("stats.answered")} />
        <StatsTile value={String(wrong)} label={t("stats.wrongLabel")} />
        <StatsTile value={`${Math.round(100 * (answered - wrong) / answered)}%`} label={t("stats.accuracy")} />
      </div>
      {list}
      <div className="text-center">
        <Link href={signupHref} className="inline-block px-4 py-3 text-sm font-semibold text-brand-dark hover:underline">
          {t("common.signUpToSave")}
        </Link>
      </div>
    </div>
  );
}

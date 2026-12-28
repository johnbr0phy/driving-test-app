"use client";

import type { ReactNode } from "react";
import { useTranslation } from "@/contexts/LanguageContext";
import { showsTestTakerCount, type ExamCommunityQuestion } from "@/lib/communityStats";
import { GatedStatsList, type StatsChip } from "./StatsParts";

/** All exams share the DMV list. Each engine supplies its question and answer controls. */
export function CommonMistakesList<T extends ExamCommunityQuestion>({
  items, loading, totalUsers, isPremium, onUnlock, previewText, renderRow,
}: {
  items: T[];
  loading: boolean;
  totalUsers: number;
  isPremium: boolean;
  onUnlock: () => void;
  previewText: (item: T) => string;
  renderRow: (item: T, chip: StatsChip, footer: ReactNode) => ReactNode;
}) {
  const { t } = useTranslation();

  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-16 bg-gray-100 dark:bg-gray-800 rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <p className="text-gray-500 dark:text-gray-400 text-sm text-center py-8">
        {t("stats.notEnoughData")}
      </p>
    );
  }

  const chipFor = (item: T): StatsChip => ({
    value: `${item.errorRate}%`,
    label: t("dashboard.dailyMissedGetWrong"),
    color: "text-red-500 dark:text-red-400",
  });

  return (
    <div className="space-y-4">
      {showsTestTakerCount(totalUsers) && (
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {t("stats.basedOnAnswers")}{" "}
          <span className="font-medium text-gray-700 dark:text-gray-200">
            {totalUsers.toLocaleString()} {t("stats.realTestTakers")}
          </span>
        </p>
      )}
      <GatedStatsList
        items={items}
        isPremium={isPremium}
        keyOf={item => item.questionId}
        renderRow={item => renderRow(item, chipFor(item), (
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {item.wrong} {t("stats.outOf")} {item.total} {t("stats.peopleGotWrong")}
          </p>
        ))}
        previewOf={item => ({ chip: chipFor(item), text: previewText(item) })}
        lockTitle={count => `${count} ${t("stats.questionsLocked")}`}
        lockSubtitle={t("stats.upgradeToSeeFullList")}
        lockCta={t("common.unlockWithPremium")}
        onUnlock={onUnlock}
      />
    </div>
  );
}

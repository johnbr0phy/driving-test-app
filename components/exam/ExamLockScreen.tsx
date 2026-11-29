"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { ExamConfig, examFamilyId } from "@/lib/exams";
import { EXAM_PAYWALL_PREFIX } from "@/lib/examLocks";
import type { ExamRoutes } from "@/lib/examRoutes";
import type { ExamUi } from "@/lib/examUi";
import { getTigerAsset } from "@/lib/tigerAssets";
import { useStore } from "@/store/useStore";
import { useUpgradeFlow } from "@/hooks/useUpgradeFlow";
import { useIsNativeApp } from "@/hooks/useIsNativeApp";
import { usePremiumPrice } from "@/hooks/usePremiumPrice";
import { PaywallModal } from "@/components/PaywallModal";
import { useTranslation } from "@/contexts/LanguageContext";
import { examPremiumBullets } from "@/lib/examPaywallCopy";
import type { Language } from "@/i18n";
import type { PremiumOfferContext } from "@/components/ContextualPremiumOffer";
import { ExamPremiumLockOffer } from "@/components/exam/ExamPremiumLockOffer";
import { recordPaywallPreviewFreeExit } from "@/lib/paywallPreviewTest";

/** What the paywall lists for a v1 exam's Premium steps, in the page's language. */
export function examPremiumBenefits(exam: ExamConfig, lang: Language = "en"): string[] {
  return examPremiumBullets(exam, lang);
}

/**
 * The Premium paywall for a v1 exam's locked step. `where` names the page
 * ("dashboard", "test", "set") so hits and checkouts line up per paywall;
 * checkout returns to the exam dashboard, which verifies the purchase.
 * Keys use the family id (analytics keys allow no hyphens).
 */
export function useExamPaywall(exam: ExamConfig, routes: ExamRoutes, where: "dashboard" | "test" | "set") {
  const family = examFamilyId(exam);
  const upgrade = useUpgradeFlow(`${family}_${where}`, routes.dashboard);
  const router = useRouter();
  const { language } = useTranslation();
  const isGuest = useStore((s) => s.isGuest || !s.userId);
  const [previewContext, setPreviewContext] = useState<PremiumOfferContext>();
  const feature = `${family}_premium`;
  const itemId = (key: string) => `${EXAM_PAYWALL_PREFIX}${family}_${key}`;
  return {
    open: (itemKey: string, itemLabel: string, context?: PremiumOfferContext) => {
      setPreviewContext(context ?? { kind: "general", examId: exam.id, title: "Tigertest Premium" });
      upgrade.openPaywall(feature, itemId(itemKey), `${exam.shortName} ${itemLabel}`);
    },
    directUpgrade: (itemKey: string) => upgrade.handleDirectUpgrade(feature, itemId(itemKey)),
    modal: (
      <PaywallModal
        examId={exam.id}
        previewContext={previewContext}
        open={upgrade.paywallOpen}
        onOpenChange={upgrade.onOpenChange}
        feature={`${family}_premium`}
        onUpgrade={upgrade.handleUpgrade}
        prepareApplePay={upgrade.prepareApplePay}
        benefits={examPremiumBenefits(exam, language)}
        isGuest={isGuest}
        onSignUp={() => router.push(routes.signup)}
        hideSocialProof
      />
    ),
  };
}

/**
 * Stands in for a Premium test or training step opened by its URL. The
 * dashboard shows the same lock on the step's card.
 */
export function ExamLockScreen({
  exam,
  routes,
  ui,
  title,
  where,
  itemKey,
  previewContext,
}: {
  exam: ExamConfig;
  routes: ExamRoutes;
  ui: ExamUi;
  title: string;
  where: "test" | "set";
  itemKey: string;
  previewContext: PremiumOfferContext;
}) {
  const price = usePremiumPrice();
  const isNative = useIsNativeApp();
  const paywall = useExamPaywall(exam, routes, where);
  return (
    <ExamPremiumLockOffer context={previewContext} onUpgrade={() => paywall.directUpgrade(itemKey)} dashboard={routes.dashboard}>
      <div className="flex flex-1 items-center justify-center bg-gray-50 dark:bg-gray-950 px-6 py-12">
        <div className="w-full max-w-md text-center">
          <Image src={getTigerAsset(exam.id, 1)} alt="" width={112} height={112} className="mx-auto h-28 w-28 object-contain" />
          <h1 className="mt-3 flex items-center justify-center gap-2 text-2xl font-bold text-gray-900 dark:text-gray-50">
            <Lock className="h-5 w-5 flex-shrink-0 text-gray-500 dark:text-gray-400" aria-hidden="true" /> {title}
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">{ui.premiumStep}</p>
          <button
            type="button"
            onClick={() => paywall.open(itemKey, title, previewContext)}
            className="mt-6 w-full rounded-xl bg-brand py-3.5 text-base font-bold text-brand-foreground hover:bg-brand-hover focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 transition-colors"
          >
            {ui.unlockPremium}{isNative ? "" : ` · ${price}`}
          </button>
          <Link href={routes.dashboard} onClick={() => recordPaywallPreviewFreeExit()} className="mt-3 block text-sm font-semibold text-gray-500 dark:text-gray-400">
            {ui.backToDashboard}
          </Link>
        </div>
        {paywall.modal}
      </div>
    </ExamPremiumLockOffer>
  );
}

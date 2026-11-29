"use client";

import { useState } from "react";
import type { PremiumOfferContext } from "@/components/ContextualPremiumOffer";
import { useRouter } from "next/navigation";
import { PaywallModal } from "@/components/PaywallModal";
import { useStore } from "@/store/useStore";
import { useUpgradeFlow } from "@/hooks/useUpgradeFlow";
import type { ApplePayCheckout } from "@/lib/startCheckout";
import { ExamV2Config } from "@/lib/v2/types";
import { v2Routes } from "@/lib/v2/registry";
import { V2_PAYWALL_PREFIX } from "@/lib/v2/premium";
import { useV2Ui } from "@/lib/v2/ui";

/**
 * The shared Tigertest Premium paywall, worded for a v2 exam. Checkout
 * returns to the exam's dashboard, which verifies the purchase.
 */
export function useV2Paywall(exam: ExamV2Config, location: string) {
  const routes = v2Routes(exam);
  const ui = useV2Ui().dashboard;
  const upgrade = useUpgradeFlow(`${exam.id}_${location}`, routes.dashboard);
  const [previewContext, setPreviewContext] = useState<PremiumOfferContext>();
  const feature = `${exam.id}_premium`;
  const itemId = (key: string) => `${V2_PAYWALL_PREFIX}${exam.id}_${key}`;
  return {
    open: (itemKey: string, itemLabel: string, context: PremiumOfferContext) => {
      setPreviewContext(context);
      upgrade.openPaywall(feature, itemId(itemKey), ui.paywallItem(exam.shortName, itemLabel));
    },
    directUpgrade: (itemKey: string) => upgrade.handleDirectUpgrade(feature, itemId(itemKey)),
    modalProps: {
      previewContext,
      open: upgrade.paywallOpen,
      onOpenChange: upgrade.onOpenChange,
      onUpgrade: upgrade.handleUpgrade,
      prepareApplePay: upgrade.prepareApplePay,
    },
  };
}

export function V2Paywall({
  exam,
  previewContext,
  open,
  onOpenChange,
  onUpgrade,
  prepareApplePay,
}: {
  exam: ExamV2Config;
  previewContext?: PremiumOfferContext;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpgrade: () => Promise<void>;
  prepareApplePay: () => Promise<ApplePayCheckout>;
}) {
  const router = useRouter();
  const isGuest = useStore((s) => s.isGuest || !s.userId);
  const routes = v2Routes(exam);
  return (
    <PaywallModal
      examId={exam.id}
      previewContext={previewContext}
      open={open}
      onOpenChange={onOpenChange}
      feature={`${exam.id}_premium`}
      onUpgrade={onUpgrade}
      prepareApplePay={prepareApplePay}
      isGuest={isGuest}
      onSignUp={() => router.push(`/signup?redirect=${encodeURIComponent(routes.dashboard)}`)}
      benefits={exam.premium?.benefits}
    />
  );
}

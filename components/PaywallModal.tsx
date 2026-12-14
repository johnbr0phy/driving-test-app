"use client";

import { useEffect, useRef, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle, Star } from "lucide-react";
import { useTranslation } from "@/contexts/LanguageContext";
import * as dicts from "@/i18n";
import Image from "next/image";
import { useIsNativeApp } from "@/hooks/useIsNativeApp";
import { SupportPaywallModal } from "@/components/SupportPaywallModal";
import type { PaywallHit } from "@/lib/paywallTestIds";
import { usePaywallExperiment } from "@/hooks/usePaywallExperiment";
import { prepCopy } from "@/lib/prepCopy";
import { usePremiumPrice } from "@/hooks/usePremiumPrice";
import { PaywallApplePay } from "@/components/PaywallApplePay";
import type { ApplePayCheckout } from "@/lib/startCheckout";
import { GuestPaidNotice } from "@/components/GuestPaidNotice";
import { guestPaidEmail } from "@/lib/guestPaidHint";
import { getTigerAsset } from "@/lib/tigerAssets";
import { getExamById } from "@/lib/exams";
import { warmPaywallApplePay } from "@/lib/paywallStripe";

interface PaywallModalBaseProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  feature: string;
  onUpgrade: () => Promise<void>;
  /** Exam-specific bullets (SAT, ACT). Defaults to the DMV list in i18n. */
  benefits?: string[];
  isGuest?: boolean;
  onSignUp?: () => void;
  /** Two-line headline. Defaults to "Study smart. / Pass first time." */
  headline?: [string, string];
  /** Badge beside the price; null hides it. Defaults to "Cheaper than a retest". */
  badge?: string | null;
  /** "2,000+ students passed" is a DMV number: hide it on other exams' paywalls. */
  hideSocialProof?: boolean;
  /** The test being upsold: the paywall shows its crowned Premium tiger. Default the DMV's. */
  examId?: string;
  /**
   * Opened by the page itself, not by a tap on a lock (/upgrade). Shows
   * Classic with card checkout only: no experiment enrollment and no wallet
   * session, since visiting a page alone must not enroll the browser.
   */
  passive?: boolean;
}
type PaywallModalProps = PaywallModalBaseProps & (
  | { prepareApplePay: () => Promise<ApplePayCheckout>; designPreview?: undefined; previewHit?: never; walletPreview?: never }
  | { designPreview: "classic" | "john"; previewHit?: PaywallHit; prepareApplePay?: never; walletPreview?: React.ReactNode }
);

const RETURN_HEADLINES: Partial<Record<PaywallHit, [string, string]>> = {
  2: ["Back for more?", "Unlock all of it."],
  3: ["Still deciding?", "Pay once. Keep it."],
};

export function PaywallModal({
  open,
  onOpenChange,
  feature,
  onUpgrade,
  isGuest = false,
  onSignUp,
  benefits,
  headline,
  badge,
  hideSocialProof = false,
  examId = "dmv",
  passive = false,
  designPreview,
  previewHit,
  walletPreview,
  prepareApplePay,
}: PaywallModalProps) {
  const [walletPrice, setWalletPrice] = useState<string | null>(null);
  const walletVisible = Boolean(walletPrice || walletPreview);
  const { t, language } = useTranslation();
  const dict = dicts[language] ?? dicts.en;
  const [loading, setLoading] = useState(false);
  const [walletBusy, setWalletBusy] = useState(false);
  // In the native app, Stripe checkout would violate Apple's/Google's
  // in-app purchase rules — show an informational notice instead.
  const isNative = useIsNativeApp();

  // A signed-out browser that already paid as a guest is told to sign in
  // instead of being sold Premium again (lib/guestPaidHint.ts). Read as the
  // modal opens and kept through the closing animation.
  const paidRef = useRef<string | null>(null);
  if (open) paidRef.current = isGuest && !isNative ? guestPaidEmail() : null;
  const paidEmail = paidRef.current;

  const assignment = usePaywallExperiment(open && !passive && !isNative && !paidEmail && !designPreview, examId);
  const localPrice = usePremiumPrice({
    examId,
    exposed: open && !passive && !designPreview && !isNative && !paidEmail && assignment !== undefined,
  });
  const price = walletPrice ?? localPrice;
  const lastAssignment = useRef(assignment);
  if (open) lastAssignment.current = assignment;
  const shown = open ? assignment : lastAssignment.current;
  const arm = designPreview ?? shown?.arm;
  const hit = previewHit ?? shown?.hit ?? 1;
  const shownHeadline = RETURN_HEADLINES[hit] ?? headline;
  const dismiss = () => onOpenChange(false);
  useEffect(() => {
    if (open && !passive && !designPreview && !isNative && !paidEmail) warmPaywallApplePay();
  }, [open, passive, designPreview, isNative, paidEmail]);

  // Do not show a different sales pitch or prepare a wallet while identity and assignment settle.
  if (open && !designPreview && !isNative && !paidEmail && (!localPrice || (!passive && assignment === undefined))) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent aria-describedby={undefined} className="sm:max-w-sm">
          <DialogTitle className="text-base">{t("common.loading")}</DialogTitle>
        </DialogContent>
      </Dialog>
    );
  }

  if (arm === "john") {
    return <SupportPaywallModal
      open={open} onOpenChange={onOpenChange} onDecline={dismiss}
      feature={feature} onUpgrade={onUpgrade} isGuest={isGuest} onSignUp={onSignUp}
      benefits={benefits} hit={hit} paidEmail={paidEmail} localPrice={localPrice}
      {...(prepareApplePay ? { prepareApplePay } : { walletPreview })}
    />;
  }

  const tigerId = getExamById(examId)?.variantOf ?? examId;
  const prep = prepCopy[language];
  const bullets = benefits ?? dict.paywall.benefits;
  const offer = feature === "quizzes" ? bullets : [...bullets, `${prep.title} · 10 / 20 / 30 ${prep.questions}`];
  const handleUpgrade = async () => {
    if (loading || walletBusy) return;
    setLoading(true);
    try {
      await onUpgrade();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md p-6 gap-0">
        <DialogHeader className="pb-4">
          <div className="flex items-center gap-3">
            <Image
              src={getTigerAsset(tigerId, 1)}
              alt="Tigertest"
              width={56}
              height={56}
              className="flex-shrink-0"
            />
            <DialogTitle className="text-2xl font-bold leading-tight text-gray-900 dark:text-gray-50">
              {shownHeadline?.[0] ?? t("paywall.studySmart")}
              <br />
              {shownHeadline?.[1] ?? t("paywall.passFirstTime")}
            </DialogTitle>
          </div>
          <DialogDescription className="sr-only">
            {t("paywall.unlockPremiumContent")}
          </DialogDescription>
        </DialogHeader>

        {/* What you get section */}
        <div className="rounded-xl border border-brand-border-light overflow-hidden mb-5 bg-brand-light">
          <div className="p-4 pb-3">
            <div className="text-xs font-bold text-brand-dark tracking-wider mb-3">
              {t("paywall.whatYouGet")}
            </div>
            <ul className="space-y-2.5">
              {offer.map((benefit, index) => (
                <li key={index} className="flex items-center gap-2.5 text-sm text-gray-800 dark:text-gray-100">
                  <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 fill-green-100 dark:fill-green-900 flex-shrink-0" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Price section */}
        {!isNative && !paidEmail && (
          <div className="mb-5">
            <div className="flex items-baseline justify-between">
              <span className="text-4xl font-bold text-gray-900 dark:text-gray-50">{price}</span>
              {badge !== null && (
                <span className="border border-brand text-brand-dark text-xs font-semibold px-3 py-1 rounded-full">
                  {badge ?? t("paywall.cheaperThanRetest")}
                </span>
              )}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">{t("paywall.oneTimePayment")}</div>
          </div>
        )}

        {/* CTA section */}
        {paidEmail ? (
          <GuestPaidNotice email={paidEmail} onClose={() => onOpenChange(false)} />
        ) : isNative && !isGuest ? (
          <div className="flex flex-col items-center gap-2">
            <p className="text-sm text-gray-600 dark:text-gray-300 text-center mb-1">
              {t("paywall.notAvailableInApp")}
            </p>
            <Button
              onClick={dismiss}
              className="w-full bg-brand hover:bg-brand-hover text-white font-semibold py-6 text-base rounded-full"
            >
              {t("paywall.okGotIt")}
            </Button>
          </div>
        ) : isGuest && isNative ? (
          <div className="flex flex-col items-center gap-2">
            <p className="text-sm text-gray-600 dark:text-gray-300 text-center mb-1">
              {t("paywall.createFreeAccountPrompt")}
            </p>
            <Button
              onClick={onSignUp}
              className="w-full bg-brand hover:bg-brand-hover text-white font-semibold py-6 text-base rounded-full"
            >
              {t("common.createAccount")}
            </Button>
            <button
              onClick={dismiss}
              className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 py-2 transition-colors"
            >
              {t("paywall.illTakeMyChances")}
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            {open && !passive && (prepareApplePay ?
              <PaywallApplePay key={localPrice} prepare={prepareApplePay} disabled={loading} onBusyChange={setWalletBusy} onTotalChange={setWalletPrice} /> : walletPreview)}
            <Button
              onClick={handleUpgrade}
              disabled={loading || walletBusy}
              className="h-12 w-full rounded-full bg-brand text-base font-semibold text-white hover:bg-brand-hover"
            >
              {loading ? t("common.loading") : t(walletVisible ? "paywall.payByCard" : "paywall.getPremium")}
            </Button>
            {/* Guests can pay without an account (lib/startCheckout.ts); one is
                made from the email they give Stripe. */}
            {isGuest && onSignUp && (
              <button
                onClick={onSignUp}
                disabled={loading}
                className="text-sm text-gray-600 dark:text-gray-300 py-1 disabled:opacity-50"
              >
                <span className="underline">{t("common.createAccount")}</span>
              </button>
            )}
            <button
              onClick={dismiss}
              disabled={loading}
              className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 py-2 transition-colors disabled:opacity-50"
            >
              {t("paywall.illTakeMyChances")}
            </button>
          </div>
        )}

        {/* Social proof */}
        {!hideSocialProof && <div className="flex items-center justify-center gap-1.5 mt-4 pt-3 border-t border-gray-100 dark:border-gray-800">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 text-yellow-400 fill-yellow-400" />
            ))}
          </div>
          <span className="text-xs text-gray-500 dark:text-gray-400">{t("paywall.socialProof")}</span>
        </div>}
      </DialogContent>
    </Dialog>
  );
}

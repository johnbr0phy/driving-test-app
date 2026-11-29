"use client";

// /upgrade: the one Tigertest Premium purchase ($9.99 one-time), opened as a
// page so links from the quiz limits (and the MCP tools' LIMIT_REACHED hint)
// have somewhere to go. It shows the same PaywallModal the DMV dashboard
// uses, with quiz benefits listed, and sends the buyer back to ?redirect
// (default /create) after Stripe.

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { PaywallModal } from "@/components/PaywallModal";
import { useUpgradeFlow } from "@/hooks/useUpgradeFlow";
import { useIsPremium } from "@/hooks/useIsPremium";
import { useAccountNavigation } from "@/hooks/useAccountNavigation";
import { AccountLoadRetry } from "@/components/AccountLoadRetry";
import { useCurrentTest } from "@/hooks/useHomePath";
import { inClassFor, useClassMemberships } from "@/hooks/useClassMemberships";
import { safeAuthDestination, signupForDestination } from "@/lib/authDestination";
import { upgradeCourse } from "@/lib/upgradeCourse";
import { paywallTheme } from "@/lib/paywallTheme";
import "@/components/v2/theme.css";
import { QUIZ_LIMITS } from "@/lib/quizzes";

const QUIZ_BENEFITS = [
  `Up to ${QUIZ_LIMITS.premium.quizzes} quizzes with ${QUIZ_LIMITS.premium.questions} questions each`,
  "Full question stats across Tigertest",
  "One-time purchase, no subscription",
];

function UpgradeContent() {
  const params = useSearchParams();
  const router = useRouter();
  const { user, ready, loadFailed } = useAccountNavigation();
  const { isPremium } = useIsPremium();
  const currentTest = useCurrentTest();
  const returnPath = safeAuthDestination(params.get("redirect"), "/create");
  const course = upgradeCourse(returnPath);
  const examId = course?.id ?? currentTest?.id ?? "site";
  const memberships = useClassMemberships();
  const skipOffer = isPremium || !!course && (course.free || inClassFor(memberships, course.id, course.familyId));
  const theme = paywallTheme(examId);
  const benefits = course
    ? ["Review the questions you miss", "Access premium practice and stats across Tigertest", "One-time purchase, no subscription"]
    : QUIZ_BENEFITS;
  const replayQuery = new URLSearchParams({ redirect: returnPath }).toString();
  const { paywallOpen, openPaywall, onOpenChange, handleUpgrade, prepareApplePay } = useUpgradeFlow("upgrade_page", returnPath, examId);
  // The modal this page opens by itself is a page visit, not a tap on a lock:
  // it must not enroll the browser in the paywall experiment or make a wallet
  // session (docs/claude/premium.md). The button below opens it for real.
  const [autoOpened, setAutoOpened] = useState(false);
  const open = () => {
    setAutoOpened(false);
    openPaywall("quizzes", "quizzes_premium", "Quizzes Premium");
  };

  useEffect(() => {
    if (!ready) return;
    if (skipOffer) router.replace(returnPath);
    else {
      setAutoOpened(true);
      openPaywall("quizzes", "quizzes_premium", "Quizzes Premium");
    }
    // openPaywall is recreated each render; the page opens the modal once auth settles.
  }, [ready, skipOffer, router, returnPath]); // eslint-disable-line react-hooks/exhaustive-deps

  if (user && loadFailed) return <AccountLoadRetry uid={user.uid} />;

  return (
    <div data-theme={theme.id} style={theme.style} className={`flex-1 bg-gray-50 dark:bg-gray-950 px-4 py-12 ${theme.className}`}>
      <div className="max-w-md mx-auto text-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-50 mb-2">Tigertest Premium</h1>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          {skipOffer ? "Taking you back to your practice." : course
            ? `Explore Premium for your ${course.name} practice.`
            : "One purchase lets you create more quizzes with more questions."}
        </p>
        {ready && !skipOffer && (
          <button
            type="button"
            onClick={open}
            className="inline-flex items-center justify-center rounded-full bg-brand text-brand-foreground hover:bg-brand-hover px-6 py-3 font-semibold"
          >
            See what&apos;s included
          </button>
        )}
        <p className="mt-6 text-sm">
          <Link href={returnPath} className="underline text-gray-700 dark:text-gray-200">Not now</Link>
        </p>
      </div>
      <PaywallModal
        examId={examId}
        passive={autoOpened}
        open={ready && !skipOffer && paywallOpen}
        onOpenChange={(open) => {
          onOpenChange(open);
          if (!open) router.push(returnPath);
        }}
        feature="quizzes"
        onUpgrade={handleUpgrade}
        prepareApplePay={prepareApplePay}
        benefits={benefits}
        hideSocialProof={course?.id !== "dmv"}
        isGuest={!user}
        onSignUp={() => router.push(signupForDestination("/upgrade", replayQuery))}
      />
    </div>
  );
}

export default function UpgradePage() {
  return (
    <Suspense fallback={<div className="flex-1 bg-gray-50 dark:bg-gray-950" />}>
      <UpgradeContent />
    </Suspense>
  );
}

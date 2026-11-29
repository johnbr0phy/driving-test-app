"use client";

// /upgrade: the one Tigertest Premium purchase ($9.99 one-time), opened as a
// page so links from the quiz limits (and the MCP tools' LIMIT_REACHED hint)
// have somewhere to go. It shows the same PaywallModal the DMV dashboard
// uses, with quiz benefits listed, and sends the buyer back to ?redirect
// (default /create) after Stripe.

import { Suspense, useEffect } from "react";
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
import { getExamByPath, getExamVariants } from "@/lib/exams";
import { paywallTheme } from "@/lib/paywallTheme";
import { getExamV2ByPath } from "@/lib/v2/registry";
import { isDmvPath } from "@/lib/pageLanguage";
import { isChildPath } from "@/lib/privacyRegion";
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
  const targetPath = returnPath.split(/[?#]/, 1)[0];
  const family = getExamByPath(targetPath);
  const v2 = family ? undefined : getExamV2ByPath(targetPath);
  const destinationExam = family
    ? getExamVariants(family.id).find((exam) => targetPath === exam.slug || targetPath.startsWith(exam.slug + "/")) ?? family
    : v2;
  const dmvDestination = isDmvPath(targetPath);
  const courseName = destinationExam?.shortName ?? (dmvDestination ? "DMV" : undefined);
  const examId = destinationExam?.id ?? (dmvDestination ? "dmv" : currentTest?.id ?? "site");
  const memberships = useClassMemberships();
  const courseIsOpen = isChildPath(targetPath) || (!!v2 && !v2.premium)
    || (!!courseName && inClassFor(memberships, examId, family?.id ?? examId));
  const skipOffer = isPremium || courseIsOpen;
  const theme = paywallTheme(examId);
  const benefits = courseName
    ? ["Review the questions you miss", "Access premium practice and stats across Tigertest", "One-time purchase, no subscription"]
    : QUIZ_BENEFITS;
  const replayQuery = new URLSearchParams({ redirect: returnPath }).toString();
  const { paywallOpen, openPaywall, onOpenChange, handleUpgrade } = useUpgradeFlow("upgrade_page", returnPath, examId);
  const open = () => openPaywall("quizzes", "quizzes_premium", "Quizzes Premium");

  useEffect(() => {
    if (!ready) return;
    if (skipOffer) router.replace(returnPath);
    else openPaywall("quizzes", "quizzes_premium", "Quizzes Premium");
    // openPaywall is recreated each render; the page opens the modal once auth settles.
  }, [ready, skipOffer, router, returnPath]); // eslint-disable-line react-hooks/exhaustive-deps

  if (user && loadFailed) return <AccountLoadRetry uid={user.uid} />;

  return (
    <div data-theme={theme.id} style={theme.style} className={`flex-1 bg-gray-50 dark:bg-gray-950 px-4 py-12 ${theme.className}`}>
      <div className="max-w-md mx-auto text-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-50 mb-2">Tigertest Premium</h1>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          {skipOffer ? "Taking you back to your practice." : courseName
            ? `Explore Premium for your ${courseName} practice.`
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
        previewContext={courseName ? {
          examId,
          kind: "test",
          title: `${courseName} practice`,
          benefits,
        } : {
          examId,
          kind: "quiz",
          title: "Create more quizzes",
          detail: `Build quizzes with up to ${QUIZ_LIMITS.premium.questions} questions each.`,
          benefits,
        }}
        open={ready && !skipOffer && paywallOpen}
        onOpenChange={(open) => {
          onOpenChange(open);
          if (!open) router.push(returnPath);
        }}
        feature="quizzes"
        onUpgrade={handleUpgrade}
        benefits={benefits}
        hideSocialProof={!dmvDestination}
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

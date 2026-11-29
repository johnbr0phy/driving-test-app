"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { PaywallModal } from "@/components/PaywallModal";
import { isPaywallHit } from "@/lib/paywallTestIds";
import { getExamById } from "@/lib/exams";
import { EXAMS_V2 } from "@/lib/v2/registry";
import { examPremiumBullets } from "@/lib/examPaywallCopy";

const noop = () => {};
const demoCheckout = async () => {};

function PaywallDesign() {
  const params = useSearchParams();
  const requestedHit = Number(params.get("paywallHit"));
  const id = params.get("exam") ?? "dmv";
  const v1 = getExamById(id);
  const v2 = EXAMS_V2.find(exam => exam.id === id);
  const demoWallet = params.get("archive") !== "original" && (
    <button type="button" disabled aria-label="Apple Pay design preview"
      className="h-12 w-full rounded-full bg-black text-lg font-semibold text-white dark:bg-white dark:text-black [-webkit-appearance:-apple-pay-button] [-apple-pay-button-type:plain] [-apple-pay-button-style:black] dark:[-apple-pay-button-style:white]">
      <span className="[@supports(-webkit-appearance:-apple-pay-button)]:sr-only">Apple Pay</span>
    </button>
  );
  return (
    <PaywallModal open onOpenChange={noop} feature="Premium" onUpgrade={demoCheckout}
      designPreview={params.get("paywall") === "john" ? "john" : "classic"}
      previewHit={isPaywallHit(requestedHit) ? requestedHit : 1} walletPreview={demoWallet}
      examId={id} hideSocialProof={id !== "dmv"} benefits={v2?.premium?.benefits ?? (v1 && examPremiumBullets(v1, "en"))} />
  );
}

export default function PaywallPreviewPage() {
  return <Suspense fallback={null}><PaywallDesign /></Suspense>;
}

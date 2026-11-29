"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { PaywallModal } from "@/components/PaywallModal";
import { SupportPaywallModal } from "@/components/SupportPaywallModal";
import { isPaywallHit } from "@/lib/paywallTestIds";
import { getExamById } from "@/lib/exams";
import { EXAMS_V2 } from "@/lib/v2/registry";
import { practiceTestOffer, timedTestOffer } from "@/lib/examPremiumOffer";
import { examPremiumBullets } from "@/lib/examPaywallCopy";

const noop = () => {};
const demoCheckout = async () => {};

function PaywallDesign() {
  const params = useSearchParams();
  const requestedHit = Number(params.get("paywallHit"));
  const hit = isPaywallHit(requestedHit) ? requestedHit : 1;
  // The archive illustrates the wallet layout without loading Stripe or creating a session.
  const walletPreview = <button type="button" disabled aria-label="Apple Pay design preview"
    className="min-h-11 w-full rounded-md bg-black text-lg font-semibold text-white [@supports(-webkit-appearance:-apple-pay-button)]:[-webkit-appearance:-apple-pay-button]">
    Apple Pay
  </button>;
  const props = { open: true, onOpenChange: noop, feature: "Premium", onUpgrade: demoCheckout, walletPreview };
  if (params.get("paywall") === "john") return <SupportPaywallModal {...props} hit={hit} />;

  const headline: [string, string] | undefined = hit === 2 ? ["Back for more?", "Unlock all of it."]
    : hit === 3 ? ["Still deciding?", "Pay once. Keep it."] : undefined;
  const id = params.get("exam") ?? "";
  const v1 = getExamById(id);
  const v2 = EXAMS_V2.find(exam => exam.id === id);
  const example = v2 ? timedTestOffer(v2, v2.tests[1]?.name ?? v2.tests[0]?.name ?? "Practice Test")
    : v1 ? practiceTestOffer(v1, 2) : undefined;
  return <PaywallModal {...props} headline={headline} examId={example?.examId} previewContext={example}
    hideSocialProof={!!example} benefits={v2?.premium?.benefits ?? (v1 && examPremiumBullets(v1, "en"))}
    designPreview={params.get("paywall") === "preview" ? "preview" : "classic"} />;
}

export default function PaywallPreviewPage() {
  return <Suspense fallback={null}><PaywallDesign /></Suspense>;
}

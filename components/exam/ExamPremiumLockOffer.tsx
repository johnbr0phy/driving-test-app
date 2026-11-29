"use client";

import { useRouter } from "next/navigation";
import { ContextualPremiumOffer, type PremiumOfferContext } from "@/components/ContextualPremiumOffer";
import { usePaywallPreviewArm } from "@/hooks/usePaywallPreviewArm";
import { recordPaywallPreviewFreeExit } from "@/lib/paywallPreviewTest";

/** Mount only after the calling gate confirms this is actually a paid step.
 * Both arms see the same exposure point, even if Classic never opens its modal. */
export function ExamPremiumLockOffer({ context, onUpgrade, dashboard, children }: {
  context: PremiumOfferContext;
  onUpgrade: () => Promise<void>;
  dashboard: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const arm = usePaywallPreviewArm(true, context.examId);
  if (arm !== "preview") return <>{children}</>;
  return (
    <div className="flex flex-1 items-start justify-center overflow-y-auto bg-gray-50 px-3 py-5 dark:bg-gray-950 sm:items-center">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-sm dark:bg-gray-900">
        <ContextualPremiumOffer
          context={context}
          onUpgrade={onUpgrade}
          closeLabel="Back to free practice"
          onClose={() => {
            recordPaywallPreviewFreeExit();
            router.push(dashboard);
          }}
        />
      </div>
    </div>
  );
}

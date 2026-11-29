"use client";

import { CARD, TabHeader, fmtUpdated, useAdminFetch } from "@/components/admin/AdminTabParts";
import { GuestPromptTestCard } from "@/components/admin/GuestPromptTestCard";
import { PaywallPreviewTestCard } from "@/components/admin/PaywallPreviewTestCard";
import { PaywallTestCard } from "@/components/admin/PaywallTestCard";
import { TopPrepperTestCard } from "@/components/admin/TopPrepperTestCard";
import type { ConversionPayload } from "@/lib/server/conversion";
import type { PaywallPreviewReport } from "@/lib/server/paywallPreviewReport";
import type { OpportunitiesPayload } from "@/lib/server/opportunities";

export function ABTestsTab() {
  const opp = useAdminFetch<OpportunitiesPayload>("/api/admin/opportunities");
  const conv = useAdminFetch<ConversionPayload>("/api/admin/conversion");
  const preview = useAdminFetch<PaywallPreviewReport>("/api/admin/paywall-preview");
  const refreshing = opp.refreshing || conv.refreshing || preview.refreshing;
  const updating = opp.updating || conv.updating || preview.updating;
  const t = conv.data?.topPrepper;

  return (
    <div>
      <TabHeader
        subtitle={`Every A/B test on the site.${opp.data ? ` Updated ${fmtUpdated(opp.data.generatedAt)}.` : ""}`}
        onRefresh={() => {
          void opp.reload(true);
          void conv.reload(true);
          void preview.reload(true);
        }}
        refreshing={refreshing}
        updating={updating}
      />
      {preview.data ? (
        <PaywallPreviewTestCard report={preview.data} />
      ) : (
        <div className={`${CARD} mb-3 sm:mb-4 text-sm text-gray-500`}>
          {preview.error || "Loading the Classic vs Preview test..."}
        </div>
      )}
      {opp.loading ? (
        <div className={`${CARD} mb-3 sm:mb-4 text-sm text-gray-500`}>Loading the archived John vs Classic test...</div>
      ) : opp.data?.paywallTest ? (
        <details className="mb-3 sm:mb-4">
          <summary className="cursor-pointer text-sm font-semibold text-gray-600 dark:text-gray-300">
            Ended: John vs Classic paywall
          </summary>
          <div className="mt-2"><PaywallTestCard t={opp.data.paywallTest} /></div>
        </details>
      ) : null}
      <GuestPromptTestCard />
      {conv.loading ? (
        <div className={`${CARD} mb-3 sm:mb-4 text-sm text-gray-500`}>Loading the top prepper email test...</div>
      ) : t && (t.sent > 0 || t.holdout > 0) ? (
        <TopPrepperTestCard t={t} />
      ) : null}
    </div>
  );
}

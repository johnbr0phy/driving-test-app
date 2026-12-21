"use client";

import { CARD, TabHeader, fmtUpdated, useAdminFetch } from "@/components/admin/AdminTabParts";
import { GuestPromptTestCard } from "@/components/admin/GuestPromptTestCard";
import { PaywallExperimentCard } from "@/components/admin/PaywallExperimentCard";
import { PaywallTestCard } from "@/components/admin/PaywallTestCard";
import { TopPrepperTestCard } from "@/components/admin/TopPrepperTestCard";
import { LandingLayoutCard } from "@/components/admin/LandingLayoutCard";
import type { LayoutReports } from "@/lib/landingLayoutTest";
import { UsPremiumPriceCard } from "@/components/admin/UsPremiumPriceCard";
import type { UsPremiumPriceReport } from "@/lib/server/usPremiumPriceReport";
import type { ConversionPayload } from "@/lib/server/conversion";
import type { PaywallExperimentReport } from "@/lib/server/paywallExperimentReport";
import type { OpportunitiesPayload } from "@/lib/server/opportunities";

// Ops (?tab=ops&view=ab) keeps ended tests available below the running ones.
export function ABTestsTab() {
  const layout = useAdminFetch<LayoutReports>("/api/admin/landing-layout");
  const price = useAdminFetch<UsPremiumPriceReport>("/api/admin/us-premium-price");
  const opp = useAdminFetch<OpportunitiesPayload>("/api/admin/opportunities");
  const conv = useAdminFetch<ConversionPayload>("/api/admin/conversion");
  const applePay = useAdminFetch<PaywallExperimentReport>("/api/admin/paywall-preview?run=apple-pay");
  const preview = useAdminFetch<PaywallExperimentReport>("/api/admin/paywall-preview");
  const refreshing = layout.refreshing || price.refreshing || opp.refreshing || conv.refreshing || applePay.refreshing || preview.refreshing;
  const updating = layout.updating || price.updating || opp.updating || conv.updating || applePay.updating || preview.updating;
  const t = conv.data?.topPrepper;

  return (
    <div>
      <TabHeader
        subtitle={`Every A/B test on the site: the running ones, then the ended ones folded away.${opp.data ? ` Updated ${fmtUpdated(opp.data.generatedAt)}.` : ""}`}
        onRefresh={() => {
          void price.reload(true);
          void layout.reload(true);
          void opp.reload(true);
          void conv.reload(true);
          void applePay.reload(true);
          void preview.reload(true);
        }}
        refreshing={refreshing}
        updating={updating}
      />
      {/* Running: shown open. */}
      <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-50 mb-2">Running</h2>
      {price.loading && <div className={`${CARD} mb-3 sm:mb-4 text-sm text-gray-500`}>Loading the US Premium price test...</div>}
      {price.error && <p role="alert" className="mb-3 text-sm text-red-600 dark:text-red-400">Could not update US Premium prices. {price.error}</p>}
      {price.data?.running && <UsPremiumPriceCard report={price.data} />}
      {layout.loading && <div className={`${CARD} mb-3 sm:mb-4 text-sm text-gray-500`}>Loading the landing page comparison...</div>}
      {layout.error && <p role="alert" className="mb-3 text-sm text-red-600 dark:text-red-400">Could not update the landing comparison. {layout.error}</p>}
      {layout.data?.current && <LandingLayoutCard report={layout.data.current} hybrid />}
      {conv.loading ? (
        <div className={`${CARD} mb-3 sm:mb-4 text-sm text-gray-500`}>Loading the top prepper email test...</div>
      ) : t && (t.sent > 0 || t.holdout > 0) ? (
        <TopPrepperTestCard t={t} />
      ) : null}

      {/* Ended: each one folded away, kept for its final numbers. */}
      <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-50 mt-6 mb-2">Ended A/B tests</h2>
      {layout.data && (
        <details className="mb-3 sm:mb-4">
          <summary className="cursor-pointer text-sm font-semibold text-gray-600 dark:text-gray-300">
            Start vs question first (A/B, enrollment closed)
          </summary>
          <div className="mt-2"><LandingLayoutCard report={layout.data} /></div>
        </details>
      )}
      {price.data && !price.data.running && price.data.firstExposureAt && (
        <details className="mb-3 sm:mb-4">
          <summary className="cursor-pointer text-sm font-semibold text-gray-600 dark:text-gray-300">
            US Premium price (ended)
          </summary>
          <div className="mt-2"><UsPremiumPriceCard report={price.data} /></div>
        </details>
      )}
      <details className="mb-3 sm:mb-4">
        <summary className="cursor-pointer text-sm font-semibold text-gray-600 dark:text-gray-300">
          Classic vs John with Apple Pay (ended)
        </summary>
        <div className="mt-2">
          {applePay.data ? <PaywallExperimentCard report={applePay.data} /> : (
            <div className={`${CARD} text-sm text-gray-500`}>{applePay.error || "Loading archived results..."}</div>
          )}
        </div>
      </details>
      <details className="mb-3 sm:mb-4">
        <summary className="cursor-pointer text-sm font-semibold text-gray-600 dark:text-gray-300">
          Classic vs contextual Preview (ended)
        </summary>
        <div className="mt-2">
          {preview.data ? <PaywallExperimentCard report={preview.data} /> : (
            <div className={`${CARD} text-sm text-gray-500`}>{preview.error || "Loading archived results..."}</div>
          )}
        </div>
      </details>
      {opp.loading ? (
        <div className={`${CARD} mb-3 sm:mb-4 text-sm text-gray-500`}>Loading the archived John vs Classic test...</div>
      ) : opp.data?.paywallTest ? (
        <details className="mb-3 sm:mb-4">
          <summary className="cursor-pointer text-sm font-semibold text-gray-600 dark:text-gray-300">
            Original John vs Classic (ended)
          </summary>
          <div className="mt-2"><PaywallTestCard t={opp.data.paywallTest} /></div>
        </details>
      ) : null}
      <details className="mb-3 sm:mb-4">
        <summary className="cursor-pointer text-sm font-semibold text-gray-600 dark:text-gray-300">
          Sign-up message test (ended)
        </summary>
        <div className="mt-2"><GuestPromptTestCard /></div>
      </details>
    </div>
  );
}

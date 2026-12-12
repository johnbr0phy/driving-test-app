import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase-admin";
import { isInternalEmail } from "@/lib/internal";
import { APPLE_PAY_PAYWALL_TEST_ID, PAYWALL_PREVIEW_TEST_ID, paywallReportTime } from "@/lib/paywallPreviewTestIds";
import { requireAdmin } from "@/lib/server/adminAuth";
import { cachedAdminPayload, cachedJson, wantsRefresh } from "@/lib/server/adminCache";
import { getInternalUids } from "@/lib/server/internalUsers";
import { paywallExperimentReport } from "@/lib/server/paywallExperimentReport";

export async function GET(request: NextRequest) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  const activeRun = request.nextUrl.searchParams.get("run") === "apple-pay";
  const test = activeRun ? APPLE_PAY_PAYWALL_TEST_ID : PAYWALL_PREVIEW_TEST_ID;
  const collection = activeRun ? "paywallApplePayExposures" : "paywallPreviewExposures";
  try {
    const { payload, cache, at } = await cachedAdminPayload({
      key: `paywall-report-${test}`,
      ttlMs: 5 * 60_000,
      staleMs: 24 * 3_600_000,
      refresh: wantsRefresh(request),
      build: async () => {
        const db = getAdminDb();
        const [exposures, payments, internalUids] = await Promise.all([
          db.collection(collection).where("test", "==", test)
            .select("test", "arm", "exposedAt", "checkoutAt", "continuedAt").get(),
          db.collection("payments").where("paywallPreviewTest", "==", test)
            .select("paywallPreviewTest", "paywallPreviewId", "paywallPreviewArm", "paywallPreviewPaidAt", "status", "email", "userId").get(),
          getInternalUids(),
        ]);
        const internalBrowsers = new Set<string>();
        const outcomes = payments.docs.map(doc => doc.data());
        for (const payment of outcomes) {
          if (isInternalEmail(payment.email) || internalUids.has(payment.userId)) {
            internalBrowsers.add(payment.paywallPreviewId);
          }
        }
        const eligible = exposures.docs.filter(doc => !internalBrowsers.has(doc.id));
        return paywallExperimentReport(
          test,
          eligible.map(doc => ({ ...doc.data(), id: doc.id })),
          outcomes,
          paywallReportTime(test, Date.now()),
        );
      },
    });
    return cachedJson(payload, cache, at);
  } catch (error) {
    console.error("[admin/paywall-preview]", error);
    return NextResponse.json({ error: "Could not load the paywall experiment." }, { status: 500 });
  }
}

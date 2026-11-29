import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase-admin";
import { isInternalEmail } from "@/lib/internal";
import { PAYWALL_PREVIEW_TEST_ID } from "@/lib/paywallPreviewTestIds";
import { requireAdmin } from "@/lib/server/adminAuth";
import { cachedAdminPayload, cachedJson, wantsRefresh } from "@/lib/server/adminCache";
import { getInternalUids } from "@/lib/server/internalUsers";
import { paywallPreviewReport } from "@/lib/server/paywallPreviewReport";

export async function GET(request: NextRequest) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  try {
    const { payload, cache, at } = await cachedAdminPayload({
      key: PAYWALL_PREVIEW_TEST_ID,
      ttlMs: 5 * 60_000,
      staleMs: 24 * 3_600_000,
      refresh: wantsRefresh(request),
      build: async () => {
        const db = getAdminDb();
        const [exposures, payments, internalUids] = await Promise.all([
          db.collection("paywallPreviewExposures").where("test", "==", PAYWALL_PREVIEW_TEST_ID)
            .select("arm", "exposedAt", "checkoutAt", "continuedAt").get(),
          db.collection("payments").where("paywallPreviewTest", "==", PAYWALL_PREVIEW_TEST_ID)
            .select("paywallPreviewId", "paywallPreviewArm", "paywallPreviewPaidAt", "status", "email", "userId").get(),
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
        return paywallPreviewReport(
          eligible.map(doc => ({ ...doc.data(), id: doc.id })),
          outcomes,
          Date.now(),
        );
      },
    });
    return cachedJson(payload, cache, at);
  } catch (error) {
    console.error("[admin/paywall-preview]", error);
    return NextResponse.json({ error: "Could not load the paywall experiment." }, { status: 500 });
  }
}

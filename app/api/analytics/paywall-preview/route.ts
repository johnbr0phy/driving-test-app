import { NextRequest, NextResponse } from "next/server";
import { getAdminAuth, getAdminDb } from "@/lib/firebase-admin";
import { childPreviewContext } from "@/lib/paywallPreviewContext";
import { APPLE_PAY_PAYWALL_TEST_ID, PAYWALL_PREVIEW_TEST_ID, isPaywallPreviewId } from "@/lib/paywallPreviewTestIds";
import { paywallMeasurementAllowed, recordPaywallExposure, recordWalletStart } from "@/lib/server/paywallExperiment";

export async function POST(request: NextRequest) {
  try {
    const referer = request.headers.get("referer");
    if (!referer || !URL.canParse(referer)) return new NextResponse(null, { status: 400 });
    const page = new URL(referer);
    if (page.origin !== request.nextUrl.origin || childPreviewContext(page.pathname, page.search) || !paywallMeasurementAllowed(request, page.pathname, null, false)) {
      return new NextResponse(null, { status: 403 });
    }
    const body = await request.json().catch(() => null);
    const walletStart = body?.kind === "wallet_started" && typeof body.sessionId === "string" &&
      /^cs_[a-zA-Z0-9_]{1,240}$/.test(body.sessionId);
    if (!isPaywallPreviewId(body?.id) || (body.kind !== "exposed" && body.kind !== "continued" && !walletStart)) {
      return new NextResponse(null, { status: 400 });
    }
    // Old tabs can finish an already-prepared wallet, but cannot enroll another
    // browser or update the new cohort under their obsolete experiment key.
    const version = body.paywallTest ?? PAYWALL_PREVIEW_TEST_ID;
    if (version !== APPLE_PAY_PAYWALL_TEST_ID && !(walletStart && version === PAYWALL_PREVIEW_TEST_ID)) {
      return new NextResponse(null, { status: 204 });
    }
    const db = getAdminDb();
    const token = request.headers.get("authorization");
    if (token) {
      const decoded = await getAdminAuth().verifyIdToken(token.replace(/^Bearer /, "")).catch(() => null);
      if (!decoded) return new NextResponse(null, { status: 401 });
      const user = (await db.collection("users").doc(decoded.uid).get()).data();
      if (user?.subscription?.isPremium || !paywallMeasurementAllowed(request, page.pathname, decoded.email ?? null, !!user?.classMemberships?.length)) {
        return new NextResponse(null, { status: 403 });
      }
    }
    if (walletStart) await recordWalletStart(db, body.sessionId, body.id, version);
    else await recordPaywallExposure(db, body.id, body.kind);
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error("Could not record paywall experiment event", error);
    return new NextResponse(null, { status: 503 });
  }
}

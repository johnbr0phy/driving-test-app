import { NextRequest, NextResponse } from "next/server";
import { getAdminAuth, getAdminDb } from "@/lib/firebase-admin";
import { childPreviewContext } from "@/lib/paywallPreviewContext";
import { isPaywallPreviewId } from "@/lib/paywallPreviewTestIds";
import { previewRequestAllowed, recordPreviewExposure, recordWalletStart } from "@/lib/server/paywallPreviewTest";

export async function POST(request: NextRequest) {
  try {
    const referer = request.headers.get("referer");
    if (!referer || !URL.canParse(referer)) return new NextResponse(null, { status: 400 });
    const page = new URL(referer);
    if (page.origin !== request.nextUrl.origin || childPreviewContext(page.pathname, page.search) || !previewRequestAllowed(request, page.pathname, null, false)) {
      return new NextResponse(null, { status: 403 });
    }
    const body = await request.json().catch(() => null);
    const walletStart = body?.kind === "wallet_started" && typeof body.sessionId === "string" &&
      /^cs_[a-zA-Z0-9_]{1,240}$/.test(body.sessionId);
    if (!isPaywallPreviewId(body?.id) || (body.kind !== "exposed" && body.kind !== "continued" && !walletStart)) {
      return new NextResponse(null, { status: 400 });
    }
    const db = getAdminDb();
    const token = request.headers.get("authorization");
    if (token) {
      const decoded = await getAdminAuth().verifyIdToken(token.replace(/^Bearer /, "")).catch(() => null);
      if (!decoded) return new NextResponse(null, { status: 401 });
      const user = (await db.collection("users").doc(decoded.uid).get()).data();
      if (user?.subscription?.isPremium || !previewRequestAllowed(request, page.pathname, decoded.email ?? null, !!user?.classMemberships?.length)) {
        return new NextResponse(null, { status: 403 });
      }
    }
    if (walletStart) await recordWalletStart(db, body.sessionId, body.id);
    else await recordPreviewExposure(db, body.id, body.kind);
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error("Could not record Premium preview exposure", error);
    return new NextResponse(null, { status: 503 });
  }
}

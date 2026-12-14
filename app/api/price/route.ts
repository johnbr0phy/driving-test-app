import { NextRequest, NextResponse } from "next/server";
import { getAdminAuth, getAdminDb } from "@/lib/firebase-admin";
import { premiumPriceFor } from "@/lib/pricing";
import { activePriceTest, priceAssignment, recordPriceExposure } from "@/lib/server/usPremiumPrice";
import { visitorCountry } from "@/lib/server/visitorCountry";

const headers = { "Cache-Control": "private, no-store" };

// Return the normal local price for gifts, unmeasured visitors and old clients.
// An eligible browser requests its personal Premium offer only during a test.
export function GET(request: NextRequest) {
  const country = visitorCountry(request);
  const test = activePriceTest(request);
  return NextResponse.json({ country, ...premiumPriceFor(country), ...(test && { test }) }, { headers });
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const test = activePriceTest(request);
  const assignment = test && test === body?.test && priceAssignment(test, body.browserId);
  if (!assignment) return new NextResponse(null, { status: 403 });
  const auth = request.headers.get("authorization");
  if (auth) {
    const user = await getAdminAuth().verifyIdToken(auth.replace(/^Bearer /, "")).catch(() => null);
    if (!user) return new NextResponse(null, { status: 401 });
    const account = (await getAdminDb().collection("users").doc(user.uid).get()).data();
    if (account?.subscription?.isPremium || !activePriceTest(request, user.email ?? null, !!account?.classMemberships?.length)) {
      return new NextResponse(null, { status: 403 });
    }
  }
  if (body.exposed === true) {
    await recordPriceExposure(getAdminDb(), assignment);
    return new NextResponse(null, { status: 204 });
  }
  return NextResponse.json({ ...assignment.price, test }, { headers });
}

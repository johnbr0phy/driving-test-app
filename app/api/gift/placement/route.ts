import { type NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase-admin";
import { giftCareerExam, giftPlacementEligible } from "@/lib/giftPlacement";
import { NATIVE_APP_UA_TOKEN } from "@/lib/native-app";
import { requireCaller } from "@/lib/server/classAuth";
import { checkoutMeasurementAllowed } from "@/lib/server/checkoutDimensions";
import { visitorCountry } from "@/lib/server/visitorCountry";

// The thank-you can appear before the webhook writes the subscription and
// payment. Only missing records warrant a retry. Never hold up Premium.
export async function POST(request: NextRequest) {
  const hidden = () => NextResponse.json({ show: false });
  const pending = () => NextResponse.json({ show: false, pending: true });
  if (request.headers.get("user-agent")?.includes(NATIVE_APP_UA_TOKEN)) return hidden();
  const caller = await requireCaller(request);
  if (!caller.ok) return caller.response;
  const body = await request.json().catch(() => null);
  // Also reject requests from older Settings pages still open in a tab.
  if (body?.position !== "welcome" || !giftCareerExam(body.examId)) return hidden();
  if (!checkoutMeasurementAllowed(request, "/gift", visitorCountry(request), caller.email ?? null, false)) return hidden();

  try {
    const db = getAdminDb();
    const uid = caller.uid;
    const user = (await db.collection("users").doc(uid).get()).data();
    if (!user?.subscription?.isPremium) return pending();
    if (!giftPlacementEligible(user)) return hidden();
    const id = user.subscription.stripePaymentId;
    if (typeof id !== "string" || !/^pi_[A-Za-z0-9]+$/.test(id)) return hidden();
    const payment = (await db.collection("payments").doc(id).get()).data();
    if (!payment) return pending();
    if (payment.userId !== uid || payment.status !== "succeeded" || payment.exam !== body.examId) return hidden();
    const age = Date.now() - Date.parse(payment.createdAt);
    if (!(age >= 0 && age < 3600_000)) return hidden();

    const classes = db.collection("classes");
    const [owned, taught] = await Promise.all([
      classes.where("teacherUid", "==", uid).limit(1).select().get(),
      classes.where("coTeacherUids", "array-contains", uid).limit(1).select().get(),
    ]);
    return NextResponse.json({ show: owned.empty && taught.empty });
  } catch {
    return hidden();
  }
}

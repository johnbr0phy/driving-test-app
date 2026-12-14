import { randomInt } from "node:crypto";
import { type NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase-admin";
import { GIFT_ARMS, giftAssignment, giftCareerExam, giftPlacementEligible } from "@/lib/giftPlacement";
import { NATIVE_APP_UA_TOKEN } from "@/lib/native-app";
import { requireCaller } from "@/lib/server/classAuth";
import { checkoutMeasurementAllowed } from "@/lib/server/checkoutDimensions";
import { visitorCountry } from "@/lib/server/visitorCountry";

// Independent of payment verification. A delayed payment record, a failed
// permission check or a Firestore outage simply leaves the usual UI in place.
export async function POST(request: NextRequest) {
  const hidden = () => NextResponse.json({ show: false });
  if (process.env.NEXT_PUBLIC_GIFT_PLACEMENT_TEST !== "on" || request.headers.get("user-agent")?.includes(NATIVE_APP_UA_TOKEN)) return hidden();
  const caller = await requireCaller(request);
  if (!caller.ok) return caller.response;
  const body = await request.json().catch(() => null);
  const position = body?.position;
  if (position !== "welcome" && position !== "settings") return hidden();
  if (position === "welcome" && !giftCareerExam(body.examId)) return hidden();
  if (!checkoutMeasurementAllowed(request, "/gift", visitorCountry(request), caller.email ?? null, false)) return hidden();

  try {
    const db = getAdminDb();
    const uid = caller.uid;
    const userRef = db.collection("users").doc(uid);
    // Keep the group outside client-editable progress. Account deletion
    // removes the assignment even when the experiment has been disabled.
    const placementRef = db.collection("giftPlacements").doc(uid);
    const classes = db.collection("classes");
    const show = await db.runTransaction(async tx => {
      const [profile, placement] = await tx.getAll(userRef, placementRef);
      const user = profile.data();
      if (!user || !giftPlacementEligible(user)) return false;
      if (position === "settings" && placement.get("arm") !== position) return false;
      const id = user.subscription?.stripePaymentId;
      if (typeof id !== "string" || !/^pi_[A-Za-z0-9]+$/.test(id)) return false;
      const payment = (await tx.get(db.collection("payments").doc(id))).data();
      if (payment?.userId !== uid || payment.status !== "succeeded" || !giftCareerExam(payment.exam)) return false;
      if (position === "welcome" && payment.exam !== body.examId) return false;
      const assignment = giftAssignment(placement.data(), position, payment.createdAt, Date.now(), () => GIFT_ARMS[randomInt(GIFT_ARMS.length)]);
      if (!assignment) return false;
      // Limit the read to whether the buyer owns or co-teaches any class.
      const [owned, taught] = await Promise.all([
        tx.get(classes.where("teacherUid", "==", uid).limit(1).select()),
        tx.get(classes.where("coTeacherUids", "array-contains", uid).limit(1).select()),
      ]);
      if (!owned.empty || !taught.empty) return false;
      if (!placement.exists) tx.create(placementRef, assignment);
      return assignment.arm === position;
    });
    return NextResponse.json({ show });
  } catch {
    return hidden();
  }
}

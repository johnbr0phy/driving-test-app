/**
 * Cron: payment watch. Schedule: hourly at :50 (vercel.json).
 *
 * Reads the last day of Stripe checkouts and webhook deliveries and emails
 * John when payments stop, a paid checkout has not unlocked Premium, or Stripe
 * cannot deliver to /api/stripe/webhook (rules in lib/paymentWatch.ts). The
 * same problems are emailed again after a day, a new one at once. Mail goes to
 * OWNER_ALERT_EMAIL when set, otherwise the usual reply-to address. Leaves a
 * heartbeat in globalStats/paymentWatch for the daily watchdog. `?dry=1`
 * checks and reports without emailing or saving.
 */
import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase-admin";
import { getStripe } from "@/lib/stripe";
import { CAMPAIGN_REPLY_TO, verifyCronSecret } from "@/lib/cron-email";
import { shouldAlert, type WatchdogState } from "@/lib/ownerWatch";
import {
  NO_PAYMENT_HOURS,
  PAYMENT_REPEAT_ALERT_DAYS,
  paymentAlertEmail,
  paymentProblems,
  type FailingDelivery,
  type WatchedCheckout,
} from "@/lib/paymentWatch";
import { sendEmail } from "@/lib/resend";

export const maxDuration = 60;

const PAYMENT_WATCH_DOC = "analytics/paymentWatch";
const MAX_SESSIONS = 1000;

export async function GET(req: NextRequest) {
  if (!verifyCronSecret(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const dry = req.nextUrl.searchParams.get("dry") === "1";
  const db = getAdminDb();
  const stripe = getStripe();
  const now = Date.now();
  const since = Math.floor((now - NO_PAYMENT_HOURS * 3_600_000) / 1000);

  try {
    const sessions: { id: string; created: number; paid: boolean; gift: boolean }[] = [];
    for await (const s of stripe.checkout.sessions.list({ created: { gte: since }, limit: 100 })) {
      sessions.push({ id: s.id, created: s.created * 1000, paid: s.payment_status === "paid", gift: s.metadata?.gift === "1" });
      if (sessions.length >= MAX_SESSIONS) break;
    }
    const toCheck = sessions.filter((s) => s.paid && !s.gift);
    const docs = toCheck.length ? await db.getAll(...toCheck.map((s) => db.collection("fulfilledCheckouts").doc(s.id))) : [];
    const fulfilled = new Set(docs.filter((d) => d.exists).map((d) => d.id));
    const checkouts: WatchedCheckout[] = sessions.map((s) => ({ id: s.id, createdAt: s.created, paid: s.paid, gift: s.gift, fulfilled: fulfilled.has(s.id) }));

    const failing: FailingDelivery[] = [];
    for await (const e of stripe.events.list({ delivery_success: false, created: { gte: since }, limit: 100 })) {
      failing.push({ id: e.id, type: e.type, createdAt: e.created * 1000 });
      if (failing.length >= 100) break;
    }

    const problems = paymentProblems({ now, checkouts, failing });
    const state = ((await db.doc(PAYMENT_WATCH_DOC).get()).data() ?? {}) as WatchdogState;
    const alert = shouldAlert(problems, state, now, PAYMENT_REPEAT_ALERT_DAYS);
    const summary = { sessions: sessions.length, paid: checkouts.filter((c) => c.paid).length, failing: failing.length, problems: problems.map((p) => p.id) };
    if (dry) return NextResponse.json({ dry: true, ...summary, problems, wouldAlert: alert });

    let sent = false;
    if (alert) {
      const { subject, html } = paymentAlertEmail(problems);
      const result = await sendEmail({
        kind: "transactional",
        to: process.env.OWNER_ALERT_EMAIL?.trim() || CAMPAIGN_REPLY_TO,
        subject,
        html,
        idempotencyKey: `payment-watch-${new Date(now).toISOString().slice(0, 13)}`,
      });
      sent = result.ok;
      if (!result.ok) console.error("[payment-watch] alert not sent:", result.error);
    }

    const at = new Date(now).toISOString();
    await Promise.all([
      db.doc(PAYMENT_WATCH_DOC).set({
        checkedAt: at,
        problems,
        // Nothing wrong forgets what was alerted, so the next problem emails at once.
        alertedIds: problems.length === 0 ? [] : sent ? problems.map((p) => p.id) : state.alertedIds ?? [],
        alertedAt: problems.length === 0 ? null : sent ? at : state.alertedAt ?? null,
      }),
      db.doc("globalStats/paymentWatch").set({ updatedAt: at }, { merge: true }),
    ]);
    console.log("[payment-watch]", JSON.stringify({ ...summary, emailed: sent }));
    return NextResponse.json({ ...summary, emailed: sent });
  } catch (error: any) {
    // No heartbeat: the daily watchdog reports a watch that keeps failing.
    console.error("[payment-watch] error:", error);
    return NextResponse.json({ error: error?.message ?? String(error) }, { status: 500 });
  }
}

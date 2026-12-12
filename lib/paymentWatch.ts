// The payment watch (/api/cron/payment-watch, hourly): emails John when
// Premium payments stop arriving, when a paid checkout has not unlocked, or
// when Stripe cannot deliver to the webhook. Added Dec 2026, after a webhook
// delivery ran to Vercel's time limit on Dec 8.
//
// Pure functions only, pinned by tests/payment-watch.test.cjs. The Stripe and
// Firestore reads are in the route.

import type { JobProblem } from "@/lib/ownerWatch";

const MINUTE = 60_000;

/** No paid checkout for this long is worth an email. */
export const NO_PAYMENT_HOURS = 24;
/** A paid checkout gets this long to unlock (Stripe retries a failed delivery within minutes). */
export const UNLOCK_GRACE_MINUTES = 30;
/** A delivery Stripe still reports as failed after this long is a problem, not a blip. */
export const FAILED_DELIVERY_GRACE_MINUTES = 15;
/** A problem that stays is emailed again after this long. */
export const PAYMENT_REPEAT_ALERT_DAYS = 1;

export interface WatchedCheckout {
  id: string;
  /** When Stripe created the session, in ms. */
  createdAt: number;
  paid: boolean;
  /** Gift checkouts are fulfilled as gifts, never as Premium on the buyer. */
  gift: boolean;
  /** Whether the webhook left fulfilledCheckouts/{id} (unlocked, or a refunded duplicate). */
  fulfilled: boolean;
}

export interface FailingDelivery {
  id: string;
  type: string;
  createdAt: number;
}

export interface PaymentWatchInput {
  now: number;
  /** Checkout sessions created in the last NO_PAYMENT_HOURS. */
  checkouts: WatchedCheckout[];
  /** Stripe events from the same window whose webhook delivery has not succeeded. */
  failing: FailingDelivery[];
}

const STRIPE_WEBHOOKS = "Stripe Dashboard, Developers, Webhooks";

export function paymentProblems({ now, checkouts, failing }: PaymentWatchInput): JobProblem[] {
  const out: JobProblem[] = [];
  const paid = checkouts.filter((c) => c.paid);
  if (paid.length === 0) {
    out.push({
      id: "no-payments",
      title: `No Premium payments in the last ${NO_PAYMENT_HOURS} hours`,
      detail: "It may just be a quiet day. If people are reaching the paywall, try a checkout on the site and look at the Vercel logs for /api/stripe/checkout.",
    });
  }
  const locked = paid.filter((c) => !c.gift && !c.fulfilled && now - c.createdAt > UNLOCK_GRACE_MINUTES * MINUTE);
  if (locked.length > 0) {
    out.push({
      id: "not-unlocked",
      title: `${locked.length} paid checkout${locked.length === 1 ? " has" : "s have"} not unlocked Premium`,
      detail: `Paid more than ${UNLOCK_GRACE_MINUTES} minutes ago with no fulfilledCheckouts record: ${locked.map((c) => c.id).join(", ")}. Check the webhook in the ${STRIPE_WEBHOOKS}, and /api/stripe/webhook in the Vercel logs.`,
    });
  }
  const stuck = failing.filter((e) => now - e.createdAt > FAILED_DELIVERY_GRACE_MINUTES * MINUTE);
  if (stuck.length > 0) {
    out.push({
      id: "webhook-failing",
      title: `Stripe could not deliver ${stuck.length} event${stuck.length === 1 ? "" : "s"} to the webhook`,
      detail: `Still failing after ${FAILED_DELIVERY_GRACE_MINUTES} minutes: ${stuck.map((e) => `${e.type} ${e.id}`).join(", ")}. Stripe keeps retrying for 3 days. Check the ${STRIPE_WEBHOOKS}, and /api/stripe/webhook in the Vercel logs.`,
    });
  }
  return out;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function paymentAlertEmail(problems: JobProblem[]): { subject: string; html: string } {
  const urgent = problems.some((p) => p.id !== "no-payments");
  const subject = `Tigertest payments: ${problems.length === 1 ? problems[0].title : `${problems.length} problems`}`;
  const html = `<p><strong>${urgent ? "Buyers may be waiting for Premium." : "Payments have gone quiet."}</strong></p><ul>${problems
    .map((p) => `<li><strong>${esc(p.title)}</strong>. ${esc(p.detail)}</li>`)
    .join("")}</ul><p>You will hear again in a day if this is still the case, or at once if something new goes wrong.</p>`;
  return { subject, html };
}

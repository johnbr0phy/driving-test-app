// Gift Premium on the server: the gift record in Firestore (gifts/{giftId},
// read and written only here, through the admin SDK), the emails, claiming
// and refunding. The rules and the flow are described in lib/gift.ts.

import { randomBytes, randomInt } from 'crypto';
import type Stripe from 'stripe';
import { getAdminDb } from '@/lib/firebase-admin';
import { getStripe } from '@/lib/stripe';
import { sendEmail } from '@/lib/resend';
import { SITE_URL } from '@/lib/siteUrl';
import { isLanguage, type Language } from '@/i18n';
import { emailLanguage } from '@/lib/emailLanguage';
import { recipientEmailLanguage } from '@/lib/server/recipientEmailLanguage';
import { GIFT_CODE_ALPHABET, GIFT_CODE_LENGTH, giftClaimUrl, giftDateLabel, giftDue, normalizeGiftCode, type GiftRequest, type GiftStatus } from '@/lib/gift';
import {
  giftReceiptEmail, giftReceiptSubject, giftRecipientEmail, giftRecipientSubject,
  giftRefundedEmail, giftRefundedSubject, type GiftEmailContent,
} from '@/lib/email-templates';
import type { GiftSource } from '@/lib/giftSource';

export const GIFTS = 'gifts';

export interface GiftRecord extends GiftRequest {
  status: GiftStatus;
  /** The gift code (lib/gift.ts): the only thing needed to claim it. */
  code: string;
  /** The buyer's IANA time zone, for the date in their receipt. */
  timeZone: string | null;
  /** Checkout language for the buyer, plus the recipient's language at first delivery. */
  buyerLanguage?: Language;
  recipientLanguage?: Language;
  /** Where the buyer came to /gift from (lib/giftSource.ts); missing on gifts before Dec 7 2026. */
  source?: GiftSource;
  /** Signed in when buying (optional). */
  buyerUid: string | null;
  buyerEmail: string | null;
  stripeSessionId: string | null;
  paymentIntentId: string | null;
  createdAt: string;
  paidAt?: string;
  receiptSentAt?: string;
  deliveredAt?: string | null;
  claimedBy?: string;
  claimedAt?: string;
  refundedAt?: string;
}

export function newGiftId(): string {
  return randomBytes(12).toString('hex');
}

export function newGiftCode(): string {
  let code = '';
  for (let i = 0; i < GIFT_CODE_LENGTH; i++) code += GIFT_CODE_ALPHABET[randomInt(GIFT_CODE_ALPHABET.length)];
  return code;
}

export function validTimeZone(tz: unknown): string | null {
  if (typeof tz !== 'string' || tz.length > 64) return null;
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: tz });
    return tz;
  } catch {
    return null;
  }
}

export function isGiftSession(session: Stripe.Checkout.Session): boolean {
  return session.metadata?.gift === '1' && typeof session.metadata?.giftId === 'string';
}

// Keep retries identical even when someone changes their site language. Never
// look up a recipient on the public checkout path or expose a match to the buyer.
async function withGiftLanguage(ref: FirebaseFirestore.DocumentReference, g: GiftRecord, field: 'buyerLanguage' | 'recipientLanguage'): Promise<GiftRecord> {
  if (isLanguage(g[field])) return g;
  const address = field === 'buyerLanguage' ? g.buyerEmail : g.recipientEmail;
  const fallback = emailLanguage(g.buyerLanguage);
  if (!address) return g;
  const language = await recipientEmailLanguage(address, fallback);
  return getAdminDb().runTransaction(async (tx) => {
    const current = (await tx.get(ref)).data() as GiftRecord | undefined;
    if (!current) throw new Error('Gift no longer available');
    if (isLanguage(current[field]) || (field === 'recipientLanguage' && !giftDue(current))) return current;
    tx.set(ref, { [field]: language }, { merge: true });
    return { ...current, [field]: language };
  });
}

function emailContent(g: GiftRecord, lang: Language = 'en'): GiftEmailContent {
  return {
    lang,
    fromName: g.fromName,
    recipientName: g.recipientName,
    recipientEmail: g.recipientEmail,
    message: g.message,
    occasion: g.occasion ?? null,
    claimUrl: giftClaimUrl(SITE_URL, g.code),
    code: g.code,
    sendDateLabel: g.sendNow ? null : giftDateLabel(g.sendAt, g.timeZone ?? undefined, lang),
  };
}

const REPLY_TO = process.env.EMAIL_REPLY_TO ?? 'john@tigertest.io';

/**
 * A paid gift checkout (webhook): marks the gift paid, records the payment
 * for /admin revenue, sends the buyer's receipt and, when due, the
 * recipient's email. Safe to run again: a Stripe retry finishes what is left.
 * Throws when an email could not be sent, so the webhook asks for a retry.
 */
export async function fulfillGift(session: Stripe.Checkout.Session, amountUsdCents: number | null): Promise<void> {
  const db = getAdminDb();
  const giftId = session.metadata!.giftId;
  const ref = db.collection(GIFTS).doc(giftId);
  const paymentIntentId = typeof session.payment_intent === 'string' ? session.payment_intent : session.payment_intent?.id ?? null;
  const buyerEmail = (session.customer_details?.email || session.customer_email || '').trim().toLowerCase() || null;
  const paymentRef = db.collection('payments').doc(paymentIntentId ?? session.id);

  await db.runTransaction(async (tx) => {
    const [snap, payment] = await Promise.all([tx.get(ref), tx.get(paymentRef)]);
    if (!snap.exists) throw new Error(`Gift ${giftId} not found for session ${session.id}`);
    const g = snap.data() as GiftRecord;
    if (g.stripeSessionId && g.stripeSessionId !== session.id) throw new Error(`Gift ${giftId} belongs to another session`);
    // Stripe can deliver charge.refunded first. Read before any writes, then
    // apply and consume the pending refund in the payment transaction.
    const pendingRef = paymentIntentId && !payment.exists ? db.collection('pendingStripeRefunds').doc(paymentIntentId) : null;
    const pendingRefund = pendingRef ? (await tx.get(pendingRef)).data() : undefined;
    if (g.status === 'pending') {
      tx.set(ref, { status: 'paid', paidAt: new Date().toISOString(), buyerEmail, paymentIntentId, stripeSessionId: session.id }, { merge: true });
    }
    if (!payment.exists) {
      // Revenue only: a gift grants no Premium to the buyer, so no userId.
      tx.set(paymentRef, {
        userId: null,
        gift: true,
        giftId,
        giftBuyerUid: g.buyerUid,
        stripeCustomerId: session.customer ?? null,
        stripeSessionId: session.id,
        stripePaymentIntentId: paymentIntentId,
        amount: session.amount_total,
        currency: session.currency,
        amountUsdCents,
        country: session.metadata?.country || null,
        status: 'succeeded',
        ...pendingRefund,
        email: buyerEmail,
        location: 'gift',
        exam: null,
        createdAt: new Date().toISOString(),
      });
      if (pendingRef && pendingRefund) tx.delete(pendingRef);
    }
  });

  const g = (await ref.get()).data() as GiftRecord;
  if (!g.receiptSentAt && g.buyerEmail) {
    const { buyerLanguage } = await withGiftLanguage(ref, g, 'buyerLanguage');
    const c = emailContent(g, buyerLanguage);
    const r = await sendEmail({
      to: g.buyerEmail, subject: giftReceiptSubject(c), html: giftReceiptEmail(c), replyTo: REPLY_TO,
      kind: 'transactional', idempotencyKey: `gift-receipt-${giftId}`,
    });
    if (!r.ok && !r.blockedDomain) throw new Error(`Gift receipt ${giftId} not sent: ${r.error}`);
    await ref.set({ receiptSentAt: new Date().toISOString() }, { merge: true });
  }
  if (giftDue(g)) await deliverGift(giftId);
}

/** Sends the recipient's email for a paid, due gift. Returns whether it went. */
export async function deliverGift(giftId: string): Promise<'sent' | 'not_due' | 'failed'> {
  const ref = getAdminDb().collection(GIFTS).doc(giftId);
  const gift = (await ref.get()).data() as GiftRecord | undefined;
  if (!gift || !giftDue(gift)) return 'not_due';
  const g = await withGiftLanguage(ref, gift, 'recipientLanguage');
  // The buyer may have handed over the code while we looked up the language.
  if (!giftDue(g)) return 'not_due';
  const c = emailContent(g, g.recipientLanguage);
  const r = await sendEmail({
    to: g.recipientEmail, subject: giftRecipientSubject(c), html: giftRecipientEmail(c), replyTo: REPLY_TO,
    kind: 'transactional', idempotencyKey: `gift-recipient-${giftId}`,
  });
  if (!r.ok && !r.blockedDomain) {
    console.error(`[gift] recipient email ${giftId} not sent: ${r.error}`);
    return 'failed';
  }
  // A blocked domain can never receive it: the buyer still has the link.
  await ref.set({ deliveredAt: new Date().toISOString(), ...(r.blockedDomain ? { deliveryBlocked: true } : {}) }, { merge: true });
  return 'sent';
}

/** Gifts whose email is due, oldest first (the hourly cron). */
export async function dueGiftIds(limit = 200): Promise<string[]> {
  const snap = await getAdminDb().collection(GIFTS).where('status', '==', 'paid').where('deliveredAt', '==', null).get();
  return snap.docs
    .filter((d) => giftDue(d.data()))
    .sort((a, b) => String(a.data().sendAt).localeCompare(String(b.data().sendAt)))
    .slice(0, limit)
    .map((d) => d.id);
}

async function readGift(rawCode: string): Promise<{ ref: FirebaseFirestore.DocumentReference; gift: GiftRecord } | null> {
  const code = normalizeGiftCode(rawCode);
  if (!code) return null;
  const snap = await getAdminDb().collection(GIFTS).where('code', '==', code).limit(1).get();
  const doc = snap.docs[0];
  const gift = doc?.data() as GiftRecord | undefined;
  if (!doc || !gift || gift.status === 'pending') return null;
  return { ref: doc.ref, gift };
}

/** What the claim page shows before anyone signs in. */
export async function giftPreview(code: string) {
  const found = await readGift(code);
  if (!found) return null;
  const { gift } = found;
  return {
    status: gift.status,
    fromName: gift.fromName,
    recipientName: gift.recipientName,
    message: gift.message,
    occasion: gift.occasion ?? null,
  };
}

export type ClaimOutcome = 'claimed' | 'already_yours' | 'already_premium' | 'claimed_by_other' | 'refunded' | 'not_found';

/** Puts Premium on the signed-in account, once per gift. */
export async function claimGift(uid: string, code: string): Promise<ClaimOutcome> {
  const found = await readGift(code);
  if (!found) return 'not_found';
  const db = getAdminDb();
  const userRef = db.collection('users').doc(uid);
  return db.runTransaction(async (tx) => {
    const [snap, user] = await Promise.all([tx.get(found.ref), tx.get(userRef)]);
    const g = snap.data() as GiftRecord;
    if (g.status === 'refunded') return 'refunded';
    if (g.status === 'claimed') return g.claimedBy === uid ? 'already_yours' : 'claimed_by_other';
    if (user.data()?.subscription?.isPremium === true) return 'already_premium';
    const now = new Date().toISOString();
    tx.set(userRef, { subscription: { isPremium: true, purchasedAt: now, giftId: found.ref.id } }, { merge: true });
    // A recipient who opened the buyer's copy before the email went out has
    // what they need: the scheduled email is no longer sent.
    tx.set(found.ref, { status: 'claimed', claimedBy: uid, claimedAt: now, deliveredAt: g.deliveredAt ?? now }, { merge: true });
    return 'claimed';
  });
}

/**
 * The recipient already has Premium and turns the gift down: refund the
 * buyer in full and tell them. Only someone signed in to a Premium account
 * with the link can do this, and only before the gift is claimed.
 */
export async function refundGift(uid: string, code: string): Promise<'refunded' | 'not_premium' | 'claimed' | 'not_found'> {
  const found = await readGift(code);
  if (!found) return 'not_found';
  const giftId = found.ref.id;
  const db = getAdminDb();
  const user = (await db.collection('users').doc(uid).get()).data();
  if (user?.subscription?.isPremium !== true) return 'not_premium';
  // Take the gift first, so a claim in another tab cannot land meanwhile.
  const taken = await db.runTransaction(async (tx) => {
    const g = (await tx.get(found.ref)).data() as GiftRecord;
    if (g.status !== 'paid') return g.status;
    tx.set(found.ref, { status: 'refunded', refundedAt: new Date().toISOString(), refundedFor: uid, deliveredAt: g.deliveredAt ?? new Date().toISOString() }, { merge: true });
    return 'taken' as const;
  });
  if (taken === 'claimed') return 'claimed';
  if (taken !== 'taken') return 'refunded';
  const { gift } = found;
  try {
    if (!gift.paymentIntentId) throw new Error(`Gift ${giftId} has no payment to refund`);
    await getStripe().refunds.create({ payment_intent: gift.paymentIntentId, reason: 'requested_by_customer' }, { idempotencyKey: `gift-refund-${giftId}` });
  } catch (err) {
    if ((err as { code?: string })?.code !== 'charge_already_refunded') {
      // Hand the gift back so it can be claimed or refunded again.
      await found.ref.set({ status: 'paid', refundedAt: null, refundedFor: null }, { merge: true });
      throw err;
    }
  }
  if (gift.buyerEmail) {
    const { buyerLanguage: lang } = await withGiftLanguage(found.ref, gift, 'buyerLanguage');
    const r = await sendEmail({
      to: gift.buyerEmail, subject: giftRefundedSubject(lang), html: giftRefundedEmail({ recipientEmail: gift.recipientEmail, lang }), replyTo: REPLY_TO,
      kind: 'transactional', idempotencyKey: `gift-refunded-${giftId}`,
    });
    if (!r.ok) console.error(`[gift] refund email ${giftId} not sent: ${r.error}`);
  }
  return 'refunded';
}

/** A new, unpaid gift from the /gift form. */
export async function createGiftDraft(req: GiftRequest, opts: { timeZone: string | null; language?: unknown; buyerUid: string | null; source?: GiftSource }): Promise<{ giftId: string }> {
  const giftId = newGiftId();
  const record: GiftRecord = {
    ...req,
    status: 'pending',
    code: newGiftCode(),
    timeZone: opts.timeZone,
    ...(isLanguage(opts.language) && { buyerLanguage: opts.language }),
    buyerUid: opts.buyerUid,
    source: opts.source ?? 'other',
    buyerEmail: null,
    stripeSessionId: null,
    paymentIntentId: null,
    deliveredAt: null,
    createdAt: new Date().toISOString(),
  };
  await getAdminDb().collection(GIFTS).doc(giftId).set(record);
  return { giftId };
}

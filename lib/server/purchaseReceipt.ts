/**
 * The purchase receipt: service mail sent once a checkout has granted Premium.
 *
 * The Stripe webhook acknowledges as soon as Premium and the `payments` row are
 * written, then sends this after the response (`after()` in
 * app/api/stripe/webhook/route.ts), so a slow mail provider can never hold a
 * buyer's unlock. A receipt that did not go out is sent again by the hourly
 * backstop (`retryUnsentReceipts()`, run from /api/cron/welcome-backstop),
 * which replays exactly what a Stripe retry used to: the same dedupe key and
 * payload, so a receipt can never go twice.
 */
import Stripe from 'stripe';
import { FieldValue } from 'firebase-admin/firestore';
import { getAdminDb, getAdminAuth } from '@/lib/firebase-admin';
import { getStripe } from '@/lib/stripe';
import { sendDurableEmail } from '@/lib/server/durableEmail';
import { makePurchaseRetryPolicy } from '@/lib/server/emailRetryPolicy';
import { isLanguage } from '@/i18n';
import { purchaseInbox } from '@/lib/checkoutEmailCopy';
import { emailLanguageForUser } from '@/lib/emailLanguage';
import { purchaseWelcomeHtml } from '@/lib/email-templates';
import { voiceFor } from '@/lib/email-voice';
import { guestSignInLink, isGuestSession, resolveGuestBuyer, type GuestBuyer } from '@/lib/server/guestCheckout';
import { SITE_URL } from '@/lib/siteUrl';

/** The key a sent receipt leaves in users/{uid}.emailsSent. */
export const receiptEmailKey = (sessionId: string) => `purchaseWelcome:${sessionId}`;

/**
 * Sends the receipt for a fulfilled checkout. Resolves when the provider has
 * accepted it (or it was already sent); throws otherwise, so the caller can
 * leave it for the backstop.
 */
export async function sendPurchaseReceipt(session: Stripe.Checkout.Session, userId: string, guestBuyer: GuestBuyer | null): Promise<void> {
  const adminDb = getAdminDb();
  const userRef = adminDb.collection('users').doc(userId);
  const checkoutRef = adminDb.collection('fulfilledCheckouts').doc(session.id);
  // This receipt is service mail: consent, campaign spacing and campaign
  // budget do not apply. Retries keep the session's immutable payload.
  const buyer = await getAdminAuth().getUser(userId);
  if (!buyer.email) throw new Error('Buyer account has no email');
  const fulfillment = (await checkoutRef.get()).data();
  const account = (await userRef.get()).data();
  const lang = isLanguage(session.locale) ? session.locale : emailLanguageForUser(account);
  const voice = voiceFor(fulfillment?.examId);
  const outcome = await sendDurableEmail({
    uid: userId, dedupeKey: `purchase/${session.id}`, emailKey: receiptEmailKey(session.id),
    payload: { to: buyer.email, subject: purchaseInbox(voice, lang).subject,
      replyTo: process.env.EMAIL_REPLY_TO ?? 'john@tigertest.io',
      html: purchaseWelcomeHtml(voice, { lang, guest: guestBuyer ? {
        ...guestBuyer,
        // One-tap sign-in on another device, for accounts made here.
        signInLink: guestBuyer.createdForGuest ? await guestSignInLink(session.id, guestBuyer, SITE_URL) : undefined,
      } : undefined }), kind: 'transactional' },
    retryPolicy: makePurchaseRetryPolicy(account?.subscription),
    eligible: data => data.subscription?.isPremium === true,
  });
  if (!['sent', 'already_sent'].includes(outcome)) {
    throw new Error(`Receipt pending reconciliation: ${outcome}`);
  }
  // A guest-made account's receipt is its welcome: the hourly backstop
  // must not follow it with a "pick your test" signup email.
  if (guestBuyer?.createdForGuest) {
    await userRef.set({ emailsSent: FieldValue.arrayUnion('welcome'), emailConsent: (await userRef.get()).data()?.emailConsent ?? false }, { merge: true });
  }
}

// The webhook's own attempt gets this long before the backstop looks; the
// backstop stops before the receipt's 23-hour retry window
// (makePurchaseRetryPolicy) closes, so a run never races its end.
export const RECEIPT_BACKSTOP_MIN_AGE_MS = 15 * 60_000;
export const RECEIPT_BACKSTOP_MAX_AGE_MS = 22 * 60 * 60_000;
const MAX_RECEIPTS_PER_RUN = 25;

export interface ReceiptBackstopSummary { checked: number; unsent: number; sent: number; failed: number }

/**
 * Sends every receipt a recent checkout granted but did not get out: the
 * webhook's after-response send failed, timed out or never ran. Duplicate and
 * legacy checkouts never had a receipt and are skipped.
 */
export async function retryUnsentReceipts(now = Date.now()): Promise<ReceiptBackstopSummary> {
  const db = getAdminDb();
  const since = new Date(now - RECEIPT_BACKSTOP_MAX_AGE_MS).toISOString();
  const until = now - RECEIPT_BACKSTOP_MIN_AGE_MS;
  const snap = await db.collection('fulfilledCheckouts').where('fulfilledAt', '>=', since).get();
  const candidates = snap.docs.filter(doc => {
    const d = doc.data();
    if (d.duplicatePurchase === true || d.duplicateGuestPurchase === true || d.legacyProcessed === true) return false;
    const at = Date.parse(d.fulfilledAt);
    return typeof d.userId === 'string' && Number.isFinite(at) && at <= until;
  });
  const summary: ReceiptBackstopSummary = { checked: candidates.length, unsent: 0, sent: 0, failed: 0 };
  const stripe = getStripe();
  for (const doc of candidates) {
    if (summary.sent + summary.failed >= MAX_RECEIPTS_PER_RUN) break;
    const userId = doc.data().userId as string;
    const user = (await db.collection('users').doc(userId).get()).data();
    if (user?.emailsSent?.includes(receiptEmailKey(doc.id))) continue;
    summary.unsent++;
    try {
      const session = await stripe.checkout.sessions.retrieve(doc.id);
      if (session.payment_status !== 'paid') continue;
      // The same account the webhook found: pinned in guestCheckouts.
      const guestBuyer = !session.metadata?.userId && isGuestSession(session) ? await resolveGuestBuyer(session) : null;
      if (guestBuyer && guestBuyer.uid !== userId) throw new Error('Guest checkout owner changed');
      await sendPurchaseReceipt(session, userId, guestBuyer);
      summary.sent++;
    } catch (err) {
      summary.failed++;
      console.error(`[receipt-backstop] receipt for ${doc.id} still pending:`, err);
    }
  }
  return summary;
}

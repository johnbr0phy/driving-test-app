import { NextRequest, NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe';
import { getAdminDb, getAdminAuth } from '@/lib/firebase-admin';
import { isLanguage } from '@/i18n';
import { recoveryInbox } from '@/lib/checkoutEmailCopy';
import { emailLanguage, emailLanguageForUser } from '@/lib/emailLanguage';
import { voiceFor, isKnownExamId } from '@/lib/email-voice';
import Stripe from 'stripe';
import { checkoutDimensions } from '@/lib/server/checkoutDimensions';
import { isInternalEmail } from '@/lib/internal';
import { isCohortPaywallTest } from '@/lib/paywallPreviewTestIds';
import { PRICE_TESTS } from '@/lib/server/usPremiumPrice';
import { LANDING_CHECKOUTS, LANDING_PREMIUM_TEST } from '@/lib/server/landingPremium';
import { paywallPurchaseFields } from '@/lib/server/paywallExperiment';
import { purchaseExam } from '@/lib/purchaseAttribution';
import { fulfillGift, isGiftSession } from '@/lib/server/gifts';
import { isGuestSession, resolveGuestBuyer, type GuestBuyer } from '@/lib/server/guestCheckout';
import { checkoutRecoveryEmail } from '@/lib/email-templates';
import { buildHtml, sendCronEmail } from '@/lib/cron-email';
import { QuotaExhaustedError } from '@/lib/email-quota';
import { CHECKOUT_RECOVERY_GAP_MS, CHECKOUT_RECOVERY_KEY, recoveryEligible, recoveryUrl } from '@/lib/checkoutRecovery';
import { sendPurchaseReceipt } from '@/lib/server/purchaseReceipt';
import { afterResponse, DeadlineError, withDeadline } from '@/lib/server/afterResponse';
import { trackPremiumPurchase } from '@/lib/server/premiumEvent';

// Stripe waits only a short time for an answer and retries for days, so a hung
// step fails fast with a 503 (every write below is idempotent, so the retry is
// safe) instead of running to Vercel's limit, as one did on Dec 8 2026. Only
// the receipt, sent after the response, may use the rest of maxDuration.
export const maxDuration = 60;
const GRANT_DEADLINE_MS = 20_000;
const SETTLED_AMOUNT_DEADLINE_MS = 5_000;
const LEDGER_DEADLINE_MS = 15_000;

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get('stripe-signature');

  if (!signature) {
    return NextResponse.json(
      { error: 'Missing stripe-signature header' },
      { status: 400 }
    );
  }

  const stripe = getStripe();
  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error('Webhook signature verification failed:', err);
    return NextResponse.json(
      { error: 'Invalid signature' },
      { status: 400 }
    );
  }

  // Handle the event
  switch (event.type) {
    case 'checkout.session.completed':
    case 'checkout.session.async_payment_succeeded': {
      const session = event.data.object as Stripe.Checkout.Session;

      if (session.payment_status !== 'paid') return NextResponse.json({ received: true, skipped: 'unpaid' });

      // A gift (lib/gift.ts): Premium goes to whoever claims it, not the buyer.
      if (isGiftSession(session)) {
        let giftUsdCents: number | null = session.currency === 'usd' ? session.amount_total : null;
        if (giftUsdCents === null && typeof session.payment_intent === 'string') {
          try {
            const pi = await stripe.paymentIntents.retrieve(session.payment_intent, { expand: ['latest_charge.balance_transaction'] });
            const tx = (pi.latest_charge as Stripe.Charge | null)?.balance_transaction as Stripe.BalanceTransaction | null;
            if (tx && tx.currency === 'usd') giftUsdCents = tx.amount;
          } catch (err) {
            console.error(`[webhook] no settled amount for gift ${session.payment_intent}:`, err);
          }
        }
        try {
          await fulfillGift(session, giftUsdCents);
        } catch (err) {
          console.error(`[webhook] gift ${session.metadata?.giftId} pending:`, err);
          return NextResponse.json({ error: 'Gift pending; retry required' }, { status: 503 });
        }
        return NextResponse.json({ received: true, gift: true });
      }

      // The buyer's account: in the metadata when they were signed in, or
      // found or made from the email they typed into Stripe as a guest.
      let userId = session.metadata?.userId;
      let guestBuyer: GuestBuyer | null = null;
      if (!userId && isGuestSession(session)) {
        try {
          guestBuyer = await withDeadline(resolveGuestBuyer(session), GRANT_DEADLINE_MS, 'guest account');
          userId = guestBuyer.uid;
        } catch (err) {
          console.error(`[webhook] guest checkout ${session.id} has no account yet:`, err);
          return NextResponse.json({ error: 'Guest account pending; retry required' }, { status: 503 });
        }
      }
      if (!userId) {
        console.error('No userId in session metadata');
        return NextResponse.json(
          { error: 'No userId in metadata' },
          { status: 400 }
        );
      }

      // Update user's premium status in Firestore
      const adminDb = getAdminDb();
      const userRef = adminDb.collection('users').doc(userId);
      const checkoutRef = adminDb.collection('fulfilledCheckouts').doc(session.id);
      const paymentIntentId = typeof session.payment_intent === 'string' ? session.payment_intent : session.payment_intent?.id;
      const paymentRef = adminDb.collection('payments').doc(paymentIntentId ?? session.id);
      const location = session.metadata?.location;
      // purchaseExam historically defaults unknown locations to DMV. Accept DMV
      // only for explicit legacy DMV paywalls; never guess from a missing field.
      const attributed = purchaseExam(location);
      const knownDmv = !!location && ['training_set_4', 'practice_test_4', 'stats_page', 'full_stats', 'results_page', 'test_hub', 'drill'].includes(location);
      const checkoutExam = attributed !== 'dmv' || knownDmv ? attributed : null;
      const grant = adminDb.runTransaction(async tx => {
        const [fulfilled, user, payment] = await Promise.all([tx.get(checkoutRef), tx.get(userRef), tx.get(paymentRef)]);
        if (fulfilled.exists) {
          if (fulfilled.data()?.userId !== userId) throw new Error('Checkout ownership mismatch');
          if (fulfilled.data()?.duplicateGuestPurchase === true || fulfilled.data()?.duplicatePurchase === true) return 'duplicate';
          return fulfilled.data()?.legacyProcessed === true ? 'legacy' : 'current';
        }
        const data = user.data() ?? {};
        const paymentData = payment.data();
        if (payment.exists && paymentData?.userId !== userId) throw new Error('Payment ownership mismatch');
        const priorPayment = payment.exists && ['succeeded', 'refunded', 'partially_refunded'].includes(paymentData?.status);
        const priorEntitlement = !!paymentIntentId && data.subscription?.stripePaymentId === paymentIntentId;
        if (priorPayment || priorEntitlement) {
          // Migration fence: the old webhook already handled this payment.
          // Do not regrant revoked Premium, rewrite purchasedAt, or backfill a
          // receipt whose old provider outcome cannot be established safely.
          tx.set(checkoutRef, { userId, eventId: event.id, legacyProcessed: true,
            stripePaymentIntentId: paymentIntentId ?? null,
            receiptDisposition: data.emailsSent?.includes('purchaseWelcome') ? 'legacy_receipt_marked' : 'legacy_outcome_unknown_no_backfill',
            reconciledAt: new Date().toISOString() });
          return 'legacy';
        }
        // An account that already has Premium from another payment or grant
        // bought nothing new: refunded below, never granted twice, and its
        // purchasedAt is left alone. A guest who paid with that account's
        // email, or a signed-in buyer paying a second session (a wallet
        // session left open in another tab, or wallet and card both used).
        // The fences above already caught this payment's own entitlement, and
        // the client never writes subscription, so a first purchase always
        // finds isPremium unset here and is granted below.
        if (data.subscription?.isPremium === true) {
          tx.set(checkoutRef, { userId, eventId: event.id,
            ...(guestBuyer ? { duplicateGuestPurchase: true } : { duplicatePurchase: true }),
            stripePaymentIntentId: paymentIntentId ?? null, fulfilledAt: new Date().toISOString() });
          return 'duplicate';
        }
        const receiptExam = checkoutExam ?? (isKnownExamId(data.firstSignupExamId) ? data.firstSignupExamId : null);
        tx.set(userRef, {
          ...(guestBuyer?.createdForGuest && isLanguage(session.locale) && !isLanguage(data.emailLanguage)
            ? { emailLanguage: session.locale } : {}),
          subscription: { isPremium: true, purchasedAt: new Date().toISOString(),
            stripeCustomerId: typeof session.customer === 'string' ? session.customer : null,
            stripePaymentId: typeof session.payment_intent === 'string' ? session.payment_intent : null },
          lastUpdated: new Date().toISOString(),
        }, { merge: true });
        tx.set(checkoutRef, { userId, eventId: event.id, examId: receiptExam, checkoutExamId: checkoutExam,
          examSource: checkoutExam ? 'stripe_checkout_location' : receiptExam ? 'first_signup' : 'unknown',
          fulfilledAt: new Date().toISOString() });
        return 'current';
      });
      let fulfillmentStatus: Awaited<typeof grant>;
      try {
        fulfillmentStatus = await withDeadline(grant, GRANT_DEADLINE_MS, 'Premium grant');
      } catch (err) {
        if (!(err instanceof DeadlineError)) throw err;
        console.error(`[webhook] ${session.id}:`, err);
        return NextResponse.json({ error: 'Grant pending; retry required' }, { status: 503 });
      }
      if (fulfillmentStatus === 'legacy') return NextResponse.json({ received: true, skipped: 'legacy_processed' });
      if (fulfillmentStatus === 'duplicate') {
        // Idempotent: a retried event refunds nothing twice.
        const buyerKind = guestBuyer ? 'guest' : 'account';
        if (paymentIntentId) {
          try {
            await stripe.refunds.create({ payment_intent: paymentIntentId, reason: 'duplicate' }, { idempotencyKey: `${buyerKind}-duplicate-${session.id}` });
          } catch (err) {
            const code = (err as { code?: string; type?: string })?.code;
            const type = (err as { type?: string })?.type;
            // Refunded by hand already: done.
            if (code !== 'charge_already_refunded') {
              // A request Stripe will always refuse (Stripe also replays it for
              // this idempotency key for a day) is recorded for a person to
              // refund by hand; retrying it would only loop for days.
              if (type === 'StripeInvalidRequestError') {
                console.error(`[webhook] duplicate ${buyerKind} purchase ${session.id} cannot be refunded:`, err);
                await adminDb.collection('guestCheckoutProblems').doc(session.id).set({
                  problem: 'duplicate_refund_failed', userId, paymentIntentId,
                  error: String((err as Error)?.message ?? err).slice(0, 300), at: new Date().toISOString(),
                }, { merge: true });
                return NextResponse.json({ received: true, skipped: 'duplicate_refund_failed' });
              }
              console.error(`[webhook] duplicate ${buyerKind} purchase ${session.id} not refunded yet:`, err);
              return NextResponse.json({ error: 'Refund pending; retry required' }, { status: 503 });
            }
          }
        }
        console.log(`Duplicate ${buyerKind} purchase ${session.id} refunded: account ${userId} already had Premium`);
        return NextResponse.json({ received: true, skipped: 'already_premium_refunded' });
      }

      // What Stripe settled in dollars, for /admin revenue when the buyer paid
      // in another currency (lib/pricing.ts). Best-effort: a failed lookup
      // must not fail a purchase we already granted.
      let amountUsdCents: number | null = session.currency === 'usd' ? session.amount_total : null;
      if (amountUsdCents === null && typeof session.payment_intent === 'string') {
        try {
          const pi = await withDeadline(stripe.paymentIntents.retrieve(session.payment_intent, {
            expand: ['latest_charge.balance_transaction'],
          }), SETTLED_AMOUNT_DEADLINE_MS, 'settled amount');
          const charge = pi.latest_charge as Stripe.Charge | null;
          const tx = charge?.balance_transaction as Stripe.BalanceTransaction | null;
          if (tx && tx.currency === 'usd') amountUsdCents = tx.amount;
        } catch (err) {
          console.error(`[webhook] no settled amount for ${session.payment_intent}:`, err);
        }
      }

      // Create payment record for audit trail
      // True only on the delivery that writes the row, so a retried event
      // sends no second analytics event.
      const ledger = adminDb.runTransaction(async tx => {
        if ((await tx.get(paymentRef)).exists) return false;
        const pendingRefundRef = paymentIntentId ? adminDb.collection('pendingStripeRefunds').doc(paymentIntentId) : null;
        const pendingRefund = pendingRefundRef ? (await tx.get(pendingRefundRef)).data() : undefined;
        const buyerEmail = session.metadata?.email || session.customer_email || session.customer_details?.email || null;
        const priceTest = session.metadata?.priceTest;
        const measuredPrice = (priceTest === PRICE_TESTS.baseline || priceTest === PRICE_TESTS.split)
          && session.livemode !== false && !isInternalEmail(buyerEmail);
        // Recovery can omit the original metadata. Only include such a
        // session when its original checkout has an eligible link.
        const measuredLanding = session.livemode !== false && !isInternalEmail(buyerEmail) &&
          (session.metadata?.landingTest === LANDING_PREMIUM_TEST ||
            (session.recovered_from && (await tx.get(adminDb.collection(LANDING_CHECKOUTS).doc(session.recovered_from))).exists));
        const version = session.metadata?.paywallPreviewTest;
        const markedTest = isCohortPaywallTest(version) ? version : undefined;
        const attribution = (markedTest || session.recovered_from) && session.livemode !== false && !isInternalEmail(buyerEmail)
          ? await paywallPurchaseFields(adminDb, tx, session.recovered_from ?? session.id, paymentIntentId ?? session.id, event.created, markedTest)
          : {};
        tx.set(paymentRef, {
        userId,
        stripeCustomerId: session.customer,
        stripeSessionId: session.id,
        stripePaymentIntentId: session.payment_intent,
        amount: session.amount_total,
        currency: session.currency,
        amountUsdCents,
        country: session.metadata?.country || null,
        status: 'succeeded',
        ...pendingRefund,
        email: buyerEmail,
        ...attribution,
        ...(measuredLanding && {
          landingTest: LANDING_PREMIUM_TEST,
          landingCheckoutId: session.recovered_from ?? session.id,
          landingPaidAt: new Date(event.created * 1000).toISOString(),
        }),
        ...(measuredPrice && {
          priceTest,
          priceCheckoutId: session.recovered_from ?? session.id,
          pricePaidAt: new Date(event.created * 1000).toISOString(),
        }),
        // Paid without being signed in (lib/server/guestCheckout.ts).
        guestCheckout: guestBuyer ? (guestBuyer.createdForGuest ? 'new_account' : 'existing_account') : null,
        // What the buyer paid from, for revenue by exam and paywall on the /admin Today tab.
        location: session.metadata?.location || null,
        exam: checkoutExam,
        ...checkoutDimensions(session.metadata),
        // Keep the retired English paywall fields on sessions created before retirement.
        paywallVariant: session.metadata?.paywallVariant || null,
        // And which paywall message (1 first visit, 2 second, 3 third on).
        paywallHit: Number(session.metadata?.paywallHit) || null,
        paywallReturn: session.metadata?.paywallReturn || null,
        // The v1 lock share test's arm (lib/lockTest.ts), when the buyer was in it.
        lockArm: session.metadata?.lockArm || null,
        // The buyer's first visit (lib/funnel.ts): channel and landing page.
        source: session.metadata?.source || null,
        landing: session.metadata?.landing || null,
        createdAt: new Date().toISOString(),
        });
        if (pendingRefundRef && pendingRefund) tx.delete(pendingRefundRef);
        return true;
      });
      let ledgerWrote = false;
      try {
        ledgerWrote = await withDeadline(ledger, LEDGER_DEADLINE_MS, 'payment record');
      } catch (err) {
        if (!(err instanceof DeadlineError)) throw err;
        // Premium is already on; the retry writes the row exactly once.
        console.error(`[webhook] ${session.id}:`, err);
        return NextResponse.json({ error: 'Payment record pending; retry required' }, { status: 503 });
      }

      console.log(
        `Premium activated for user ${userId} (location ${session.metadata?.location || 'none'}, paywall ${session.metadata?.paywallVariant || 'none'})`
      );

      // Premium and the payment row are written: acknowledge now. The receipt
      // goes after the response (lib/server/purchaseReceipt.ts), so a slow
      // mail provider never holds the webhook past Stripe's or Vercel's
      // limit; one that did not go out is resent by the hourly backstop.
      const buyerId = userId;
      const receiptGuest = guestBuyer;
      if (ledgerWrote) {
        // One anonymous "premium" event with the exam id (lib/server/premiumEvent.ts).
        const eventEmail = session.metadata?.email || session.customer_email || session.customer_details?.email || null;
        const eventHeaders = request.headers;
        await afterResponse(() => trackPremiumPurchase(checkoutExam, { livemode: session.livemode, email: eventEmail, headers: eventHeaders }));
      }
      await afterResponse(async () => {
        try {
          await sendPurchaseReceipt(session, buyerId, receiptGuest);
        } catch (mailErr) {
          console.error(`[webhook] receipt pending for ${session.id}, backstop will retry:`, mailErr);
        }
      });
      break;
    }

    case 'charge.refunded': {
      // Recorded for revenue and refund rate only. Premium is left on: taking
      // it away is a call made by hand in Stripe and Firestore, not here.
      const charge = event.data.object as Stripe.Charge;
      const paymentIntentId = typeof charge.payment_intent === 'string' ? charge.payment_intent : charge.payment_intent?.id;
      if (paymentIntentId) {
        const db = getAdminDb();
        const paymentRef = db.collection('payments').doc(paymentIntentId);
        const pendingRef = db.collection('pendingStripeRefunds').doc(paymentIntentId);
        await db.runTransaction(async tx => {
          const payment = await tx.get(paymentRef);
          // Stripe can deliver the refund before completion. Keep it separate
          // until the payment ledger entry exists, including on webhook retries.
          const current = payment.exists ? payment.data() : (await tx.get(pendingRef)).data();
          if (current?.status === 'refunded' || current?.refundedCents >= charge.amount_refunded) return;
          tx.set(payment.exists ? paymentRef : pendingRef, {
            status: charge.amount_refunded >= charge.amount ? 'refunded' : 'partially_refunded',
            refundedCents: charge.amount_refunded,
            refundedAt: new Date(event.created * 1000).toISOString(),
          }, { merge: true });
        });
      }
      break;
    }

    case 'payment_intent.payment_failed': {
      const paymentIntent = event.data.object as Stripe.PaymentIntent;
      console.error('Payment failed:', paymentIntent.id);
      // Could send notification email here
      break;
    }

    case 'checkout.session.expired': {
      // Left checkout without paying: email Stripe's recovery link once
      // (lib/checkoutRecovery.ts). Never fails the webhook.
      const session = event.data.object as Stripe.Checkout.Session;
      const userId = session.metadata?.userId;
      const url = recoveryUrl(session);
      if (!userId || !url) break;
      try {
        const user = (await getAdminDb().collection('users').doc(userId).get()).data();
        const email = (await getAdminAuth().getUser(userId)).email ?? null;
        if (!email || !recoveryEligible(user, email)) break;
        const voice = voiceFor(purchaseExam(session.metadata?.location));
        const fallback = emailLanguage(session.locale);
        const lang = emailLanguageForUser(user, fallback);
        const outcome = await sendCronEmail(
          userId,
          email,
          recoveryInbox(voice, lang).subject,
          buildHtml(checkoutRecoveryEmail(voice, url, lang), userId),
          CHECKOUT_RECOVERY_KEY,
          { checkoutRecovery: { sessionId: session.id, examId: voice.id, at: new Date().toISOString() } },
          undefined,
          {
            lang,
            gapMs: CHECKOUT_RECOVERY_GAP_MS,
            eligible: (fresh) => recoveryEligible(fresh, email) && emailLanguageForUser(fresh, fallback) === lang,
          }
        );
        console.log(`[webhook] checkout recovery for ${session.id}: ${outcome}`);
      } catch (err) {
        if (err instanceof QuotaExhaustedError) console.warn('[webhook] checkout recovery skipped: email budget used');
        else console.error(`[webhook] checkout recovery for ${session.id} failed:`, err);
      }
      break;
    }

    default:
      console.log(`Unhandled event type: ${event.type}`);
  }

  return NextResponse.json({ received: true });
}

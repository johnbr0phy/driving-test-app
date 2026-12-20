// POST /api/gift/checkout: the /gift form. Saves the gift (unpaid) and opens
// a Stripe Checkout for the normal Premium price in the buyer's currency.
// The buyer needs no account; Stripe asks for their email for the receipt.
// Fulfilment is the webhook (lib/server/gifts.ts fulfillGift).

import { NextRequest, NextResponse } from 'next/server';
import { getStripe, getPremiumProductId } from '@/lib/stripe';
import { getAdminAuth, getAdminDb } from '@/lib/firebase-admin';
import { premiumPriceFor, stripeUnitAmount } from '@/lib/pricing';
import { visitorCountry } from '@/lib/server/visitorCountry';
import { allowGuestCheckout } from '@/lib/server/guestCheckout';
import { requestIp } from '@/lib/server/answerRateLimit';
import { SITE_URL } from '@/lib/siteUrl';
import { parseGiftRequest } from '@/lib/gift';
import { isGiftSource } from '@/lib/giftSource';
import { isLanguage } from '@/i18n';
import { giftEmailCopy } from '@/lib/giftEmailCopy';
import { createGiftDraft, GIFTS, validTimeZone } from '@/lib/server/gifts';

export async function POST(request: NextRequest) {
  if (!process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json({ error: 'Payments are not set up here.' }, { status: 500 });
  }
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  }
  const parsed = parseGiftRequest(body);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

  // Optional: a signed-in buyer's email is filled in on Stripe for them.
  let buyerUid: string | null = null;
  let buyerEmail: string | null = null;
  const authHeader = request.headers.get('authorization');
  if (authHeader?.startsWith('Bearer ')) {
    try {
      const t = await getAdminAuth().verifyIdToken(authHeader.slice(7));
      buyerUid = t.uid;
      buyerEmail = t.email ?? null;
    } catch {
      // Buying a gift needs no account: carry on as a guest.
    }
  }
  if (!(await allowGuestCheckout(requestIp(request), 'hosted'))) {
    return NextResponse.json({ error: 'Too many checkouts from this network today. Please try again tomorrow.' }, { status: 429 });
  }

  try {
    const language = isLanguage(body.language) ? body.language : undefined;
    const copy = giftEmailCopy(language);
    const { giftId } = await createGiftDraft(parsed.gift, {
      timeZone: validTimeZone(body.timeZone), language, buyerUid,
      source: isGiftSource(body.source) ? body.source : 'other',
    });
    const country = visitorCountry(request);
    const price = premiumPriceFor(country);
    const productId = await getPremiumProductId();
    const origin = request.nextUrl.origin === new URL(SITE_URL).origin ? SITE_URL : request.nextUrl.origin;
    const session = await getStripe().checkout.sessions.create({
      mode: 'payment',
      ...(language && { locale: language }),
      customer_creation: 'always',
      ...(buyerEmail && { customer_email: buyerEmail }),
      line_items: [{
        price_data: {
          currency: price.currency,
          unit_amount: stripeUnitAmount(price),
          ...(productId ? { product: productId } : { product_data: { name: 'Tigertest Premium (gift)' } }),
        },
        quantity: 1,
      }],
      payment_intent_data: { description: `Tigertest Premium gift for ${parsed.gift.recipientEmail}` },
      custom_text: { submit: { message: copy?.checkout(parsed.gift.recipientEmail) ?? `A Tigertest Premium gift for ${parsed.gift.recipientEmail}. We email them a link to claim it.` } },
      success_url: `${origin}/gift?sent=${parsed.gift.sendNow ? "now" : "date"}${parsed.gift.occasion ? `&occasion=${parsed.gift.occasion}` : ""}`,
      cancel_url: `${origin}/gift?canceled=1`,
      metadata: { gift: '1', giftId, ...(country && { country }), ...(buyerUid && { giftBuyerUid: buyerUid }) },
    });
    await getAdminDb().collection(GIFTS).doc(giftId).set({ stripeSessionId: session.id }, { merge: true });
    return NextResponse.json({ checkoutUrl: session.url }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (err) {
    console.error('[gift] checkout failed:', err);
    return NextResponse.json({ error: 'Could not start checkout. Please try again.' }, { status: 500 });
  }
}

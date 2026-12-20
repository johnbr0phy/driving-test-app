import { after, NextRequest, NextResponse } from 'next/server';
import { isLanguage } from '@/i18n';
import { getStripe, getPremiumProductId, PREMIUM_PRICE_ID, PREMIUM_PRODUCT } from '@/lib/stripe';
import { getAdminDb, getAdminAuth } from '@/lib/firebase-admin';
import { isLockArm } from '@/lib/lockTestIds';
import { premiumPriceFor, priceFromStripe, stripeUnitAmount } from '@/lib/pricing';
import { checkoutDimensions, checkoutMeasurementAllowed } from '@/lib/server/checkoutDimensions';
import { activePriceTest, linkPriceCheckout, priceAssignment } from '@/lib/server/usPremiumPrice';
import { LANDING_CHECKOUTS, LANDING_PREMIUM_TEST, landingCheckoutLink } from '@/lib/server/landingPremium';
import { visitorCountry } from '@/lib/server/visitorCountry';
import { SITE_URL } from '@/lib/siteUrl';
import { allowGuestCheckout, guestKeyCookie, GUEST_SIGN_IN_WINDOW_MS, newGuestKey, walletGuestKey } from '@/lib/server/guestCheckout';
import { requestIp } from '@/lib/server/answerRateLimit';
import { childPreviewContext } from '@/lib/paywallPreviewContext';
import { APPLE_PAY_PAYWALL_TEST_ID, isPaywallPreviewId } from '@/lib/paywallPreviewTestIds';
import { preparePaywallWallet, paywallMeasurementAllowed, recordPaywallCheckout } from '@/lib/server/paywallExperiment';

export async function POST(request: NextRequest) {
  try {
    // Check if Stripe is configured
    if (!process.env.STRIPE_SECRET_KEY) {
      return NextResponse.json(
        { error: 'Stripe is not configured. Please add STRIPE_SECRET_KEY to environment variables.' },
        { status: 500 }
      );
    }

    // A signed-in buyer sends their Firebase ID token. A guest sends none:
    // Stripe asks for their email and the webhook makes or finds the account
    // (lib/server/guestCheckout.ts).
    const authHeader = request.headers.get('authorization');
    let decodedToken: Awaited<ReturnType<ReturnType<typeof getAdminAuth>['verifyIdToken']>> | null = null;
    if (authHeader?.startsWith('Bearer ')) {
      try {
        decodedToken = await getAdminAuth().verifyIdToken(authHeader.split('Bearer ')[1]);
      } catch {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
    }
    const isGuest = decodedToken === null;
    const body = await request.json();
    // Tabs opened before Google Pay support still request the original Apple Pay mode.
    const wallet = body.checkoutMode === 'wallet' || body.checkoutMode === 'apple_pay';
    if (isGuest && !(await allowGuestCheckout(requestIp(request), wallet ? 'wallet' : 'hosted'))) {
      return NextResponse.json({ error: 'Too many checkouts from this network today. Please sign in to buy, or try again tomorrow.' }, { status: 429 });
    }

    const { returnUrl, returnPath: rawReturnPath, location, lockArm, source: bodySource, landing: bodyLanding } = body;
    // The account's own address when it has one: an address from the body
    // would attach this checkout to someone else's Stripe customer. A guest
    // types theirs into Stripe instead.
    const email = decodedToken
      ? decodedToken.email || (await getAdminAuth().getUser(decodedToken.uid)).email || null
      : null;
    // Where the buyer lands afterwards (and where the purchase is verified).
    // Same-site paths only: "/sat", never "//evil.com" or a full URL.
    // A simple query may ride along ("/cdl/stats?tab=community") so a guest
    // comes back to the tab they paid from.
    const returnPath =
      typeof rawReturnPath === 'string' && /^\/[A-Za-z0-9/_-]*(\?[A-Za-z0-9=&_-]{1,80})?$/.test(rawReturnPath) && !rawReturnPath.startsWith('//')
        ? rawReturnPath
        : '/dmv/dashboard';
    const returnJoin = returnPath.includes('?') ? '&' : '?';
    const userId: string | null = decodedToken?.uid ?? null;

    // Validate required fields
    if (!isGuest && !email) {
      return NextResponse.json(
        { error: 'Missing required field: email' },
        { status: 400 }
      );
    }

    // Check if user already has premium
    const adminDb = getAdminDb();
    let classMember = false;
    if (userId) {
      const userDoc = await adminDb.collection('users').doc(userId).get();
      const account = userDoc.data();
      classMember = Array.isArray(account?.classMemberships) && account.classMemberships.length > 0;
      if (account?.subscription?.isPremium) {
        return NextResponse.json(
          { error: 'User already has premium access' },
          { status: 400 }
        );
      }
    }

    // Where this buyer first came from (lib/funnel.ts): the browser's own
    // first visit, else the one saved with the account at signup. Stored on
    // the payment so revenue can be read by landing page and channel.
    let source: string | null = typeof bodySource === 'string' && /^[a-z_]{2,20}$/.test(bodySource) ? bodySource : null;
    let landing: string | null = typeof bodyLanding === 'string' && /^\/[A-Za-z0-9/_.-]{0,120}$/.test(bodyLanding) ? bodyLanding : null;
    if (userId && (!source || !landing)) {
      try {
        const origin = await adminDb.collection('signupOrigins').doc(userId).get();
        const o = origin.data();
        if (!source && typeof o?.source === 'string') source = o.source;
        if (!landing && typeof o?.landing === 'string') landing = o.landing.slice(0, 120);
      } catch {
        // Attribution is best-effort: never block a checkout on it.
      }
    }

    const stripe = getStripe();

    // A guest's browser gets a random key (httpOnly cookie, hash in the
    // metadata): only this browser can be signed in from the success page.
    const walletKey = isGuest && wallet ? walletGuestKey(request.cookies.getAll()) : null;
    const guestKey = isGuest ? walletKey ?? newGuestKey() : null;

    // Create or retrieve Stripe customer (signed in). A guest's customer is
    // made by Checkout from the email they type there.
    let customerId: string | null = null;
    if (!isGuest && email && userId) {
      const existingCustomers = await stripe.customers.list({
        email,
        limit: 1,
      });

      if (existingCustomers.data.length > 0) {
        customerId = existingCustomers.data[0].id;
      } else if (!wallet) {
        const customer = await stripe.customers.create({
          email,
          metadata: {
            firebaseUserId: userId,
          },
        });
        customerId = customer.id;
      }
    }

    // Determine the base URL for redirects
    // Stripe sends the buyer back to the site they came from: this host or the
    // public one, never an address taken from the request body as it stands.
    const ownOrigin = request.nextUrl.origin;
    let returnOrigin = '';
    try {
      returnOrigin = typeof returnUrl === 'string' ? new URL(returnUrl).origin : '';
    } catch {
      returnOrigin = '';
    }
    const baseUrl = returnOrigin === ownOrigin || returnOrigin === new URL(SITE_URL).origin ? returnOrigin : ownOrigin;

    // Charge in the buyer's currency, the price the paywall showed them
    // (lib/pricing.ts, both from the IP country). Dollars keep the Stripe price.
    const country = visitorCountry(request);
    const dimensions = body.checkoutDevice && checkoutMeasurementAllowed(request, returnPath, country, email, classMember)
      ? checkoutDimensions(body) : {};
    const referer = request.headers.get('referer');
    const sourcePage = referer && URL.canParse(referer) ? new URL(referer) : null;
    const sourceAllowed = !sourcePage || (sourcePage.origin === request.nextUrl.origin && !childPreviewContext(sourcePage.pathname, sourcePage.search));
    const landingLink = sourceAllowed && body.landingExposure && paywallMeasurementAllowed(request, returnPath, email, classMember)
      ? landingCheckoutLink(body.landingExposure) : null;
    const experimentId = sourceAllowed && body.paywallTest === APPLE_PAY_PAYWALL_TEST_ID &&
      isPaywallPreviewId(body.paywallPreviewId) && paywallMeasurementAllowed(request, returnPath, email, classMember)
      ? body.paywallPreviewId : null;
    const offer = body.priceOffer;
    const test = offer && paywallMeasurementAllowed(request, returnPath, email, classMember)
      ? activePriceTest(request, email, classMember) : null;
    const assigned = test && test === offer.test ? priceAssignment(test, offer.browserId) : null;
    const price = assigned?.price ?? premiumPriceFor(country);
    const displayed = body.displayedPrice;
    if ((offer && (!assigned || !displayed)) ||
        (displayed && (displayed.currency !== price.currency || displayed.amount !== price.amount))) {
      return NextResponse.json({ error: 'The offer has changed. Refresh the page to see the current price.' }, { status: 409 });
    }
    const useListPrice = !assigned && price.currency === 'usd';
    const productId = useListPrice ? null : await getPremiumProductId();

    const successUrl = `${baseUrl}${returnPath}${returnJoin}session_id={CHECKOUT_SESSION_ID}&success=true`;
    const session = await stripe.checkout.sessions.create({
      // A guest may have no account preference. Stripe keeps this locale
      // on the session for the receipt, including a later backstop attempt.
      ...(isLanguage(body.language) && { locale: body.language }),
      ...(customerId ? { customer: customerId } : {
        // A wallet may be prepared without a purchase. Let Stripe make a new
        // Customer when the buyer pays and use an authenticated address only.
        customer_creation: 'always' as const,
        ...(email && { customer_email: email }),
      }),
      mode: 'payment',
      // Both experimental arms use the same product and an explicit server-set
      // amount. The configured USD Stripe price is only for standard checkout.
      line_items: [
        PREMIUM_PRICE_ID && useListPrice
          ? { price: PREMIUM_PRICE_ID, quantity: 1 }
          : {
              price_data: {
                currency: price.currency,
                unit_amount: stripeUnitAmount(price),
                ...(productId ? { product: productId } : { product_data: PREMIUM_PRODUCT }),
              },
              quantity: 1,
            },
      ],
      ...(wallet ? {
        ui_mode: 'custom' as const,
        payment_method_types: ['card' as const],
        return_url: successUrl,
        // A wallet session is made for an open paywall, not a tap on Buy.
        // Expire it soon (Stripe's minimum is 30 minutes; one more absorbs
        // clock skew) so a forgotten tab cannot be paid hours later.
        expires_at: Math.floor(Date.now() / 1000) + 31 * 60,
        // The public price shown on the paywall already uses the visitor's currency.
        adaptive_pricing: { enabled: false },
      } : {
        ...(assigned && { adaptive_pricing: { enabled: false } }),
        // Only an intentional hosted checkout gets an abandoned checkout email.
        ...(isGuest ? {} : { after_expiration: { recovery: { enabled: true } } }),
        success_url: successUrl,
        cancel_url: `${baseUrl}${returnPath}${returnJoin}canceled=true`,
      }),
      metadata: {
        ...(userId && email ? { userId, email } : { guest: '1', guestKey: guestKey!.hash }),
        ...(walletKey && { walletGuestSalt: walletKey.salt }),
        ...(location && { location }),
        ...dimensions,
        ...(assigned && { priceTest: assigned.test }),
        ...(landingLink && { landingTest: LANDING_PREMIUM_TEST }),
        ...(experimentId && { paywallPreviewTest: APPLE_PAY_PAYWALL_TEST_ID }),
        ...(country && { country }),
        ...(source && { source }),
        ...(landing && { landing }),
        // Which arm of the v1 lock share test (lib/lockTest.ts) the buyer was in.
        ...(isLockArm(lockArm) && { lockArm }),
      },
    });

    if (wallet && !session.client_secret) {
      return NextResponse.json({ error: 'Wallet checkout is unavailable' }, { status: 503 });
    }
    if (assigned && session.livemode !== false) {
      after(async () => {
        try {
          await linkPriceCheckout(adminDb, session.id, assigned);
        } catch (error) {
          console.error('Could not link US price checkout', error);
        }
      });
    }
    if (landingLink && session.livemode !== false) {
      after(async () => {
        try {
          await adminDb.collection(LANDING_CHECKOUTS).doc(session.id).set(landingLink);
        } catch (error) {
          console.error('Could not link landing checkout', error);
        }
      });
    }
    if (wallet && experimentId && session.livemode !== false) {
      // Finish linking before the wallet can be clicked. A passive mount is not a checkout start.
      try {
        await preparePaywallWallet(adminDb, session.id, experimentId);
      } catch (error) {
        console.error('Could not attribute Premium wallet checkout', error);
      }
    } else if (!wallet && experimentId && session.url && session.livemode !== false) {
      const startedAt = new Date();
      // A slow analytics write must never hold the Stripe redirect.
      after(async () => {
        try {
          await recordPaywallCheckout(adminDb, session.id, experimentId, startedAt);
        } catch (error) {
          console.error('Could not attribute paywall checkout', error);
        }
      });
    }
    // The browser's quote can be missing or stale. A checkout is still unpaid.
    const checkoutPrice = session.currency && session.amount_total != null
      ? priceFromStripe(session.currency, session.amount_total) : undefined;
    const res = NextResponse.json(wallet ? {
      checkoutPrice,
      clientSecret: session.client_secret,
      returnUrl: successUrl.replace('{CHECKOUT_SESSION_ID}', session.id),
      sessionId: session.id,
    } : { checkoutUrl: session.url, checkoutPrice }, { headers: { 'Cache-Control': 'no-store' } });
    if (guestKey) {
      res.cookies.set(walletKey?.cookieName ?? guestKeyCookie(session.id), guestKey.key, {
        httpOnly: true,
        secure: !!walletKey || process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: walletKey ? '/' : '/api/stripe',
        maxAge: GUEST_SIGN_IN_WINDOW_MS / 1000,
      });
    }
    return res;
  } catch (error) {
    console.error('Checkout error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { error: `Failed to create checkout session: ${errorMessage}` },
      { status: 500 }
    );
  }
}

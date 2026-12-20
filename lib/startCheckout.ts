"use client";

import { knownPremiumPrice, priceCheckoutFields } from "@/lib/localPrice";
import { stripeUnitAmount } from "@/lib/pricing";
import { rememberCheckout } from "@/lib/checkoutRetry";
import { auth } from "@/lib/firebase";
import { getAccountDoc } from "@/lib/accountLoad";
import { checkoutContext, trackCheckoutStep } from "@/lib/analytics";
import { checkoutHttpFailure, type CheckoutBuyer, type CheckoutFailure } from "@/lib/checkoutSteps";
import { checkoutAttribution, layoutActivityExposure } from "@/lib/funnel";
import { getBrowserId } from "@/lib/enrollment";
import { isNativeApp } from "@/lib/native-app";
import { childPreviewContext } from "@/lib/paywallPreviewContext";
import { checkoutMeasurementAllowed } from "@/lib/checkoutEligibility";
import { interfaceLanguage } from "@/lib/language";
import { useStore } from "@/store/useStore";

export interface CheckoutOptions {
  location: string;
  returnPath?: string | null;
  /** What GA4 records as the item; defaults to the location. */
  feature?: string;
  itemId?: string;
  originExamId?: string;
}

function landingCheckoutExposure(opts: CheckoutOptions) {
  try {
    const exposure = layoutActivityExposure();
    const { pathname, search } = window.location;
    if (!exposure || !checkoutMeasurementAllowed(pathname, auth.currentUser?.email) || isNativeApp() ||
        childPreviewContext(pathname, search, opts.originExamId) || childPreviewContext(opts.returnPath ?? "")) return;
    const browserId = getBrowserId();
    if (browserId) return { group: exposure.group, at: exposure.at, browserId };
  } catch { /* Optional attribution must never stop a checkout. */ }
}

/** Both payment interfaces use the same identity, return path, price and attribution. */
function requestSession(opts: CheckoutOptions, token: string | null, email: string | null | undefined, wallet: boolean) {
  const measurement = checkoutContext(opts.location, opts.itemId, token ? "signed_in" : "guest");
  return fetch("/api/stripe/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(token && { Authorization: `Bearer ${token}` }) },
    body: JSON.stringify({
      email: email ?? undefined,
      language: interfaceLanguage(useStore.getState()),
      returnUrl: window.location.origin,
      ...checkoutAttribution(),
      ...priceCheckoutFields(opts.originExamId),
      landingExposure: landingCheckoutExposure(opts),
      ...(opts.returnPath ? { returnPath: opts.returnPath } : {}),
      location: opts.location,
      ...(wallet && { checkoutMode: "wallet" }),
      ...(measurement && { checkoutDevice: measurement.checkout_device, checkoutItem: measurement.checkout_item }),
    }),
  });
}

export type WalletMethod = "apple_pay" | "google_pay";

export interface WalletCheckout {
  clientSecret: string;
  sessionId: string;
  returnUrl: string;
  quote: { currency: string; minorUnitsAmount: number } | null;
  isGuest: boolean;
  isCurrentBuyer: () => boolean;
  isCurrentOffer: () => boolean;
  /** The buyer used the wallet (cancel or confirm): one `checkout_click`. */
  onClick: (method?: WalletMethod) => void;
  /** The buyer approved the payment: `begin_checkout`. */
  onConfirm: (method: WalletMethod) => void;
  onError: (method: WalletMethod) => void;
  /** Whether the signed-in account already holds Premium (bought in another tab or device). */
  alreadyPremium: () => Promise<boolean>;
}

const PREMIUM_CHECK_MS = 2500;

/** One account read before the wallet charges. A slow or failed read never blocks the purchase: the webhook refunds a duplicate. */
async function accountHasPremium(uid: string): Promise<boolean> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const read = getAccountDoc(uid).then(snap => snap.data()?.subscription?.isPremium === true);
    const timeout = new Promise<boolean>(resolve => { timer = setTimeout(() => resolve(false), PREMIUM_CHECK_MS); });
    return await Promise.race([read, timeout]);
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

/** Prepare the wallet without counting a checkout until the buyer uses it. */
export async function prepareWalletCheckout(opts: CheckoutOptions): Promise<WalletCheckout> {
  const price = knownPremiumPrice(opts.originExamId);
  const quote = price && { currency: price.currency, minorUnitsAmount: stripeUnitAmount(price) };
  await auth.authStateReady();
  const user = auth.currentUser;
  // A second tab can change the account, consent or class membership while the
  // wallet sheet is open. Only the buyer and offer that prepared it can confirm.
  const isCurrentBuyer = () => (auth.currentUser?.uid ?? null) === (user?.uid ?? null);
  const isCurrentOffer = () => knownPremiumPrice(opts.originExamId) === price;
  const token = user ? await user.getIdToken() : null;
  const response = await requestSession(opts, token, user?.email, true);
  if (!response.ok) throw new Error("Wallet unavailable");
  const { clientSecret, sessionId, returnUrl, checkoutPrice } = await response.json();
  if (!isCurrentBuyer() || !isCurrentOffer() || typeof clientSecret !== "string" || !clientSecret || typeof sessionId !== "string" ||
      typeof returnUrl !== "string" || new URL(returnUrl).origin !== window.location.origin) {
    throw new Error("Invalid wallet session");
  }
  const context = (method?: WalletMethod) => {
    const base = checkoutContext(opts.location, opts.itemId, user ? "signed_in" : "guest");
    return base && method ? { ...base, payment_type: method } : base;
  };
  const feature = opts.feature ?? opts.location;
  return {
    clientSecret, sessionId, returnUrl, quote, isCurrentBuyer, isCurrentOffer, isGuest: !user,
    onClick(method) {
      if (!isCurrentBuyer()) return;
      trackCheckoutStep("checkout_click", context(method), feature);
    },
    onConfirm(method) {
      if (!isCurrentBuyer()) return;
      trackCheckoutStep("begin_checkout", context(method), feature, checkoutPrice);
    },
    onError(method) {
      if (!isCurrentBuyer()) return;
      trackCheckoutStep("checkout_error", context(method), feature, "rejected");
    },
    alreadyPremium: () => (user && isCurrentBuyer() ? accountHasPremium(user.uid) : Promise.resolve(false)),
  };
}

/**
 * Sends the buyer to Stripe Checkout for Premium. Signed in, the purchase
 * goes to their account. Signed out, Stripe asks for their email and the
 * account is found or made from it (lib/server/guestCheckout.ts); the page
 * they come back to signs them in (components/GuestPurchaseReturn.tsx).
 *
 * returnPath is where Stripe sends them back and the purchase is verified;
 * the server falls back to the DMV dashboard when it is left out.
 */
export async function startCheckout(opts: CheckoutOptions): Promise<void> {
  const feature = opts.feature ?? opts.location;
  let buyer: CheckoutBuyer = "unknown";
  let failure: CheckoutFailure = "auth_restore";
  const context = () => checkoutContext(opts.location, opts.itemId, buyer);
  try {
    // Wait for Firebase to restore a session: a signed-in buyer tapping
    // during page load must not go down the guest path.
    await auth.authStateReady();
    const current = auth.currentUser;
    buyer = current ? "signed_in" : "guest";
    trackCheckoutStep("checkout_click", context(), feature);
    failure = "auth_token";
    const idToken = current ? await current.getIdToken() : null;
    failure = "network";
    const response = await requestSession(opts, idToken, current?.email, false);
    failure = response.ok ? "invalid_response" : checkoutHttpFailure(response.status);
    const data = await response.json();
    if (!response.ok || data?.error) {
      trackCheckoutStep("checkout_error", context(), feature, failure);
      console.error("Checkout error:", data?.error);
      alert(data?.error ? `Error: ${data.error}` : "Failed to start checkout. Please try again.");
      return;
    }
    if (typeof data?.checkoutUrl === "string" && data.checkoutUrl) {
      trackCheckoutStep("begin_checkout", context(), feature, data.checkoutPrice);
      failure = "redirect";
      rememberCheckout(opts, !current);
      window.location.href = data.checkoutUrl;
    } else {
      trackCheckoutStep("checkout_error", context(), feature, "invalid_response");
      console.error("No checkout URL returned:", data);
      alert("Failed to start checkout. Please try again.");
    }
  } catch (error) {
    if (failure === "auth_restore") trackCheckoutStep("checkout_click", context(), feature);
    trackCheckoutStep("checkout_error", context(), feature, failure);
    console.error("Checkout error:", error);
    alert("Failed to start checkout. Please check your connection and try again.");
  }
}

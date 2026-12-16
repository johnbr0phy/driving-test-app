import { loadStripe } from "@stripe/stripe-js/pure";
import type { Stripe } from "@stripe/stripe-js";
import { availableWallets, canOfferWallet, WALLET_BUTTON_HEIGHT, walletOptions } from "@/lib/paywallWallet";

let stripe: Promise<Stripe | null> | undefined;

/** Reuse the Stripe.js instance. Buyer-specific sessions stay inside each open paywall. */
export function loadPaywallStripe(): Promise<Stripe | null> {
  const key = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
  if (!key) return Promise.resolve(null);
  stripe ??= loadStripe(key).catch(() => {
    stripe = undefined;
    return null;
  });
  return stripe;
}

const PROBE_TIMEOUT_MS = 8000;
let probe: Promise<boolean> | undefined;
let measuredHeight: number | undefined;

/** Reserve one row on a cold open, none for a known card-only browser. */
export function walletPlaceholderHeight(): number {
  return measuredHeight ?? WALLET_BUTTON_HEIGHT;
}

/**
 * Whether Stripe would show Apple Pay or Google Pay, asked with a
 * session-free Express Checkout Element (deferred amount, never confirmed) so
 * a device whose Wallet has no card never creates a Checkout Session. The
 * answer is kept for the page; a timeout or load error is asked again later.
 */
export function probePaywallWallet(stripe: Stripe): Promise<boolean> {
  if (typeof document === "undefined") return Promise.resolve(false);
  probe ??= new Promise<boolean | null>(resolve => {
    const host = document.createElement("div");
    host.setAttribute("aria-hidden", "true");
    host.style.cssText = "position:fixed;left:0;top:0;width:320px;visibility:hidden;pointer-events:none";
    // This deferred element is never shown, confirmed or used to price the order.
    const element = stripe.elements({ mode: "payment", amount: 999, currency: "usd" })
      .create("expressCheckout", walletOptions());
    document.body.appendChild(host);
    let done = false;
    const finish = (value: boolean | null) => {
      if (done) return;
      done = true;
      window.clearTimeout(timer);
      element.destroy();
      host.remove();
      resolve(value);
    };
    const timer = window.setTimeout(() => finish(null), PROBE_TIMEOUT_MS);
    element.on("ready", ({ availablePaymentMethods }) => {
      if (done) return;
      const rows = availableWallets(availablePaymentMethods).length;
      measuredHeight = rows ? Math.max(rows * WALLET_BUTTON_HEIGHT, host.offsetHeight || 0) : 0;
      finish(rows > 0);
    });
    element.on("loaderror", () => finish(null));
    element.mount(host);
  }).then(answer => {
    if (answer === null) probe = undefined;
    return answer === true;
  }, () => {
    probe = undefined;
    return false;
  });
  return probe;
}

/** Share this check between a visible Premium control and the open offer. No checkout session. */
export function warmPaywallWallet(): void {
  if (!canOfferWallet()) return;
  void loadPaywallStripe().then(stripe => { if (stripe) void probePaywallWallet(stripe); });
}

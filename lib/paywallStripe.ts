import { loadStripe } from "@stripe/stripe-js/pure";
import type { Stripe } from "@stripe/stripe-js";
import { canOfferApplePay } from "@/lib/paywallApplePay";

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

/**
 * Whether Stripe would show Apple Pay in this browser, asked with a
 * session-free Express Checkout Element (deferred amount, never confirmed) so
 * a device whose Wallet has no card never creates a Checkout Session. The
 * answer is kept for the page; a timeout or load error is asked again later.
 */
export function probePaywallApplePay(stripe: Stripe): Promise<boolean> {
  if (typeof document === "undefined") return Promise.resolve(false);
  probe ??= new Promise<boolean | null>(resolve => {
    const host = document.createElement("div");
    host.setAttribute("aria-hidden", "true");
    host.style.cssText = "position:fixed;left:0;top:0;width:320px;height:48px;visibility:hidden;pointer-events:none";
    document.body.appendChild(host);
    const element = stripe.elements({ mode: "payment", amount: 999, currency: "usd" }).create("expressCheckout", {
      paymentMethodOrder: ["apple_pay"],
      paymentMethods: {
        applePay: "auto", googlePay: "never", link: "never",
        paypal: "never", amazonPay: "never", klarna: "never",
      },
    });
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
    element.on("ready", ({ availablePaymentMethods }) => finish(availablePaymentMethods?.applePay === true));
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

/** Called on a real paywall open, while identity and experiment assignment settle. */
export function warmPaywallApplePay(): void {
  if (!canOfferApplePay()) return;
  // Start the wallet check too, so the button waits on it as little as possible.
  void loadPaywallStripe().then(stripe => { if (stripe) void probePaywallApplePay(stripe); });
}

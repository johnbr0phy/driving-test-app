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

/** Called on a real paywall open, while identity and experiment assignment settle. */
export function warmPaywallApplePay(): void {
  if (canOfferApplePay()) void loadPaywallStripe();
}

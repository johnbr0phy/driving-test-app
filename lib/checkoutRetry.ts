import { checkoutExamId, checkoutItemId } from "@/lib/checkoutSteps";
import type { CheckoutOptions } from "@/lib/startCheckout";

// Allow one retry prompt in the tab returning from hosted checkout. No payment
// URL, account information, price, or Stripe credentials are saved.
const KEY = "tigertest-checkout-retry";
const MAX_AGE = 24 * 60 * 60 * 1000;

export function rememberCheckout(opts: CheckoutOptions, guest: boolean): void {
  try {
    sessionStorage.removeItem(KEY);
    if (!checkoutExamId(opts.location)) return;
    const returnPath = opts.returnPath || "/dmv/dashboard";
    if (!/^\/[a-zA-Z0-9/_-]+(?:\?tab=community)?$/.test(returnPath) || returnPath.startsWith("//")) return;
    sessionStorage.setItem(KEY, JSON.stringify({
      at: Date.now(), guest, returnPath, location: opts.location,
      itemId: checkoutItemId(opts.itemId, opts.location),
    }));
  } catch {
    // Stripe still works if this browser blocks session storage.
  }
}

export function takeCheckoutRetry(destination: string, guest: boolean): CheckoutOptions | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw);
    if (!Number.isFinite(saved.at) || saved.at > Date.now() || Date.now() - saved.at > MAX_AGE ||
        saved.guest !== guest || saved.returnPath !== destination ||
        typeof saved.location !== "string" || !checkoutExamId(saved.location)) return null;
    return {
      location: saved.location, returnPath: destination,
      itemId: checkoutItemId(saved.itemId, saved.location),
    };
  } catch {
    return null;
  }
}

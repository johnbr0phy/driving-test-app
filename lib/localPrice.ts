// One offer per page load. Never reuse an experimental amount from a previous
// deployment, account, country or browser tab. Gifts always use the base price.
import { auth } from "@/lib/firebase";
import { checkoutMeasurementAllowed } from "@/lib/checkoutEligibility";
import { getBrowserId } from "@/lib/enrollment";
import { isNativeApp } from "@/lib/native-app";
import { childPreviewContext } from "@/lib/paywallPreviewContext";
import { PRICE_COUNTRY_COOKIE, USD_PRICE, type PremiumPrice } from "@/lib/pricing";

type BasePrice = PremiumPrice & { test?: string };
type Offer = PremiumPrice & { experiment?: { test: string; browserId: string } };
let base: Promise<BasePrice> | undefined;
let pending: Promise<Offer> | undefined;
let cached: Offer | null = null;
let exposureSent = false;

function isPrice(v: unknown): v is PremiumPrice {
  return !!v && typeof (v as PremiumPrice).currency === "string" && typeof (v as PremiumPrice).amount === "number";
}

export function knownPremiumPrice(examId?: string): Offer | null {
  // Eligibility can change without a reload, e.g. consent withdrawal or a class join.
  if (cached?.experiment && !eligible(examId)) return USD_PRICE;
  return cached;
}

async function localPrice(): Promise<BasePrice> {
  try {
    const country = new URLSearchParams(window.location.search).get("country");
    if (country && /^[A-Za-z]{2}$/.test(country)) {
      document.cookie = `${PRICE_COUNTRY_COOKIE}=${country.toUpperCase()}; path=/; max-age=86400; samesite=lax`;
    }
    const res = await fetch("/api/price", { cache: "no-store", signal: AbortSignal.timeout(5000) });
    const data = await res.json();
    if (res.ok && isPrice(data)) return data;
  } catch {
    // No assignment is possible without a server quote.
  }
  return USD_PRICE;
}

function eligible(examId?: string) {
  const { pathname, search } = window.location;
  return !/^\/(gift|g|admin|upgrade)(\/|$)/.test(pathname) && !isNativeApp() && !childPreviewContext(pathname, search, examId) &&
    checkoutMeasurementAllowed(pathname, auth.currentUser?.email);
}

async function priceRequest(experiment: NonNullable<Offer["experiment"]>, exposed: boolean) {
  const token = await auth.currentUser?.getIdToken();
  return fetch("/api/price", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(token && { Authorization: `Bearer ${token}` }) },
    body: JSON.stringify({ ...experiment, exposed }),
    keepalive: exposed,
    signal: AbortSignal.timeout(5000),
  });
}

async function quote(standard: BasePrice): Promise<Offer> {
  const { test, currency, amount } = standard;
  if (test) {
    try {
      await auth.authStateReady();
      const browserId = eligible() && getBrowserId();
      if (browserId) {
        const experiment = { test, browserId };
        const res = await priceRequest(experiment, false);
        const data = await res.json();
        if (res.ok && data?.test === test && isPrice(data)) {
          return { currency: data.currency, amount: data.amount, experiment };
        }
      }
    } catch {
      // Pricing, storage or measurement failures leave ordinary checkout available.
    }
  }
  return { currency, amount };
}

export function loadPremiumPrice(gift = false): Promise<PremiumPrice> {
  if (gift) return localPrice();
  base ??= localPrice();
  pending ??= base.then(async standard => {
    // Firebase identity restoration and token refresh can stall independently of fetch.
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      const fallback = new Promise<PremiumPrice>(resolve => {
        timer = setTimeout(() => resolve({ currency: standard.currency, amount: standard.amount }), 5000);
      });
      cached = await Promise.race([quote(standard), fallback]);
      return cached;
    } finally {
      clearTimeout(timer);
    }
  });
  return pending;
}

// Called after the visible modal has rendered the actual price, never for a
// hidden mount, a preloaded wallet, a design preview or the passive upgrade page.
export async function recordVisiblePrice(examId?: string): Promise<void> {
  if (!cached?.experiment || exposureSent || !eligible(examId)) return;
  exposureSent = true;
  try {
    const res = await priceRequest(cached.experiment, true);
    if (!res.ok) exposureSent = false;
  } catch {
    exposureSent = false;
  }
}

export function priceCheckoutFields(examId?: string) {
  const price = knownPremiumPrice(examId);
  if (!price) return {};
  return {
    displayedPrice: { currency: price.currency, amount: price.amount },
    ...(price.experiment && { priceOffer: price.experiment }),
  };
}

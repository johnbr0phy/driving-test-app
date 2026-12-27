// Premium's price in the buyer's own currency. One table, read by the paywall
// (through /api/price and hooks/usePremiumPrice.ts) and by the Stripe checkout
// route, both from Vercel's x-vercel-ip-country header, so the price a person
// sees is the price they are charged. A country missing here pays US dollars.
//
// Prices are hand-set "local" numbers, not live conversions: about $10 where
// that is a normal price, about $5 where $10 is a lot of money (marked "ppp").
// Change a number here and both the paywall and checkout follow. Only currencies
// the Stripe account accepts (a US account takes no Ghanaian cedi, for one).
// Left on dollars on purpose: three-decimal Gulf currencies (KWD, BHD, OMR,
// JOD, all pegged to the dollar), Stripe's special cases (ISK, UGX) and
// currencies too unstable to hand-price (ARS).

export interface PremiumPrice {
  /** ISO 4217, lowercase, as Stripe takes it. */
  currency: string;
  /** In whole units of the currency (9.99, 499, 13000). */
  amount: number;
}

export const PRICE_COUNTRY_COOKIE = "tt-price-country";
export const USD_PRICE: PremiumPrice = { currency: "usd", amount: 9.99 };
export const US_TEST_PRICE: PremiumPrice = { currency: "usd", amount: 16.99 };

// Public copy names the US price through usPremiumPriceText(). In the 50/50
// price test (US_PREMIUM_PRICE_TEST=split) a US buyer sees $9.99 or $16.99, so
// the copy names both. next.config.ts passes the mode to server and client
// bundles as NEXT_PUBLIC_US_PRICE_SPLIT, so both render the same text. In
// every other mode the copy stays the single $9.99 price.
export function usPriceSplit(): boolean {
  return process.env.NEXT_PUBLIC_US_PRICE_SPLIT === "1";
}

const OR_WORD: Record<string, string> = {
  en: "or", de: "oder", es: "o", pt: "ou", fr: "ou", it: "o",
  nl: "of", pl: "lub", vi: "hoặc", ko: "또는", zh: "或",
  sv: "eller", da: "eller", ja: "または", nb: "eller", fi: "tai", hu: "vagy", ro: "sau", el: "ή",
};

/** "$9.99", or "$9.99 or $16.99" during the US price split, in the copy's language. */
export function usPremiumPriceText(lang = "en"): string {
  const standard = formatPrice(USD_PRICE);
  if (!usPriceSplit()) return standard;
  return `${standard} ${OR_WORD[lang] ?? OR_WORD.en} ${formatPrice(US_TEST_PRICE)}`;
}

/** Price by currency. */
const PRICES: Record<string, number> = {
  usd: 9.99,
  gbp: 7.99,
  eur: 8.99,
  cad: 12.99,
  aud: 14.99,
  nzd: 16.99,
  chf: 8.99,
  sek: 99,
  nok: 99,
  dkk: 69,
  pln: 39.99,
  czk: 229,
  huf: 3490,
  ron: 44.99,
  jpy: 1500,
  krw: 13000,
  sgd: 12.99,
  hkd: 78,
  twd: 299,
  aed: 36.99,
  sar: 37.99,
  qar: 36.99,
  ils: 36.99,
  mxn: 179,
  brl: 49.9,
  // ppp: priced at about $5.
  inr: 499,
  php: 299,
  myr: 24.9,
  zar: 99,
  ngn: 7500,
  kes: 650,
  pkr: 1400,
  idr: 79000,
  thb: 179,
  vnd: 129000,
  egp: 249,
  bdt: 599,
  lkr: 1500,
  try: 199,
  cop: 19900,
  clp: 4990,
  pen: 19.9,
  dop: 299,
  jmd: 799,
  ttd: 34.99,
  npr: 649,
  kzt: 2490,
  uah: 199,
  rsd: 549,
  gel: 14.99,
  mad: 49,
  tzs: 12900,
};

const EURO = ["AT", "BE", "CY", "DE", "EE", "ES", "FI", "FR", "GR", "HR", "BG", "IE", "IT", "LT", "LU", "LV", "MT", "NL", "PT", "SI", "SK", "AD", "MC", "SM", "VA", "ME", "XK"];

/** Country (ISO 3166-1 alpha-2) to currency. */
const CURRENCY_BY_COUNTRY: Record<string, string> = {
  ...Object.fromEntries(EURO.map((c) => [c, "eur"])),
  US: "usd", PR: "usd", GU: "usd", VI: "usd", AS: "usd", MP: "usd",
  GB: "gbp", IM: "gbp", JE: "gbp", GG: "gbp",
  CA: "cad", AU: "aud", NZ: "nzd", CH: "chf", LI: "chf",
  SE: "sek", NO: "nok", DK: "dkk", FO: "dkk", GL: "dkk",
  PL: "pln", CZ: "czk", HU: "huf", RO: "ron",
  JP: "jpy", KR: "krw", SG: "sgd", HK: "hkd", TW: "twd",
  AE: "aed", SA: "sar", QA: "qar", IL: "ils",
  MX: "mxn", BR: "brl",
  IN: "inr", PH: "php", MY: "myr", ZA: "zar", NG: "ngn", KE: "kes", PK: "pkr",
  ID: "idr", TH: "thb", VN: "vnd", EG: "egp", BD: "bdt", LK: "lkr", TR: "try",
  CO: "cop", CL: "clp", PE: "pen", DO: "dop", JM: "jmd", TT: "ttd",
  NP: "npr", KZ: "kzt", UA: "uah", RS: "rsd", GE: "gel", MA: "mad", TZ: "tzs",
};

/** Currencies Stripe counts in whole units (no cents). */
const ZERO_DECIMAL = new Set(["jpy", "krw", "vnd", "clp"]);

export function premiumPriceFor(country: string | null | undefined): PremiumPrice {
  const currency = country ? CURRENCY_BY_COUNTRY[country.toUpperCase()] : undefined;
  const amount = currency ? PRICES[currency] : undefined;
  return currency && amount !== undefined ? { currency, amount } : USD_PRICE;
}

/** The Premium price in a currency ("GBP"), dollars when we have none for it. For structured data. */
export function premiumPriceInCurrency(currency: string): PremiumPrice {
  const amount = PRICES[currency.toLowerCase()];
  return amount !== undefined ? { currency: currency.toLowerCase(), amount } : USD_PRICE;
}

/** The amount in Stripe's smallest unit (cents, or whole yen). */
export function stripeUnitAmount(price: PremiumPrice): number {
  return ZERO_DECIMAL.has(price.currency) ? Math.round(price.amount) : Math.round(price.amount * 100);
}

/** A Stripe amount (smallest unit) back to a price, for showing what someone paid. */
export function priceFromStripe(currency: string, unitAmount: number): PremiumPrice {
  const c = currency.toLowerCase();
  return { currency: c, amount: ZERO_DECIMAL.has(c) ? unitAmount : unitAmount / 100 };
}

/**
 * "$9.99", "£7.99", "₹499", "CA$12.99", "kr 99": the local symbol, except
 * where it would be a bare "$" for a currency that is not the US dollar.
 * Always en-US number style, so a US reader of a Spanish page still sees $9.99.
 */
export function formatPrice(price: PremiumPrice): string {
  const whole = Number.isInteger(price.amount);
  const code = price.currency.toUpperCase();
  const format = (currencyDisplay: "symbol" | "narrowSymbol") =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: code,
      currencyDisplay,
      minimumFractionDigits: whole ? 0 : 2,
      maximumFractionDigits: whole ? 0 : 2,
    }).format(price.amount);
  try {
    if (code === "SGD") return format("narrowSymbol").replace(/^\$/, "S$");
    const narrow = format("narrowSymbol");
    return narrow.startsWith("$") && code !== "USD" ? format("symbol") : narrow;
  } catch {
    return `${price.amount} ${code}`;
  }
}

export type ReportPayment = {
  amount?: unknown; currency?: unknown; amountUsdCents?: unknown; settlementMismatch?: unknown;
  refundedCents?: unknown; refundedUsdCents?: unknown; status?: unknown;
};

const valid = (n: unknown): n is number => typeof n === "number" && Number.isSafeInteger(n) && n >= 0;

export function paymentGrossUsdCents(p: ReportPayment): number | null {
  if (p.settlementMismatch || typeof p.currency !== "string" || !p.currency) return null;
  const gross = p.currency.toLowerCase() === "usd" ? p.amount : p.amountUsdCents;
  return valid(gross) ? gross : null;
}

/** Revenue before fees. A refund can settle at a different FX rate, even on a full refund. */
export function paymentNetUsdCents(p: ReportPayment): number | null {
  const gross = paymentGrossUsdCents(p);
  if (gross === null) return null;
  const local = p.status === "refunded" ? p.amount : p.refundedCents ?? 0;
  if (!valid(local) || (p.status === "partially_refunded" && !local)) return null;
  if (!local) return gross;
  const refund = String(p.currency).toLowerCase() === "usd" ? local : p.refundedUsdCents;
  return valid(refund) ? gross - refund : null;
}

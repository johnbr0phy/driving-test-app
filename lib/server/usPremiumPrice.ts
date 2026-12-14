import { createHash } from "node:crypto";
import type { Firestore } from "firebase-admin/firestore";
import type { NextRequest } from "next/server";
import { childPreviewContext } from "@/lib/paywallPreviewContext";
import { USD_PRICE, US_TEST_PRICE } from "@/lib/pricing";
import { paywallMeasurementAllowed } from "@/lib/server/paywallExperiment";
import { visitorCountry } from "@/lib/server/visitorCountry";

// Distinct cohorts prevent a $9.99-only measurement period from diluting the control.
export const PRICE_TESTS = { baseline: "usPriceBaseline1", split: "usPriceSplit1" } as const;
export type PriceTest = (typeof PRICE_TESTS)[keyof typeof PRICE_TESTS];
export const PRICE_EXPOSURES = "premiumPriceExposures";
export const PRICE_CHECKOUTS = "premiumPriceCheckouts";

export function activePriceTest(request: NextRequest, email: string | null = null, classMember = false): PriceTest | null {
  const mode = process.env.US_PREMIUM_PRICE_TEST;
  if (mode !== "baseline" && mode !== "split") return null;
  if (visitorCountry(request) !== "US") return null;
  const referer = request.headers.get("referer");
  if (!referer || !URL.canParse(referer)) return null;
  const page = new URL(referer);
  if (page.origin !== request.nextUrl.origin || /^\/(gift|g|admin|upgrade)(\/|$)/.test(page.pathname) ||
      childPreviewContext(page.pathname, page.search) || !paywallMeasurementAllowed(request, page.pathname, email, classMember)) return null;
  return PRICE_TESTS[mode];
}

// A version-specific hash of the existing first-party browser ID. The server
// recomputes both the arm and the Stripe amount, never taking either on trust.
export function priceAssignment(test: PriceTest, browserId: unknown) {
  if (typeof browserId !== "string" || !/^[a-zA-Z0-9-]{8,64}$/.test(browserId)) return null;
  const id = createHash("sha256").update(test + ":" + browserId).digest("hex");
  const higher = test === PRICE_TESTS.split && parseInt(id[0], 16) >= 8;
  return { test, id, arm: higher ? "higher" as const : "control" as const, price: higher ? US_TEST_PRICE : USD_PRICE };
}

type Assignment = NonNullable<ReturnType<typeof priceAssignment>>;

export async function recordPriceExposure(db: Firestore, assignment: Assignment, when = new Date()) {
  const { id, test, arm } = assignment;
  try {
    // Create, never overwrite: simultaneous tabs and retries keep the original seven-day window.
    await db.collection(PRICE_EXPOSURES).doc(id).create({ test, arm, exposedAt: when.toISOString() });
  } catch (error) {
    if ((error as { code?: number }).code !== 6) throw error; // ALREADY_EXISTS
  }
}

// Link on our side only. The report joins by the original session ID after
// settlement, so a prepared wallet or an unpaid redirect cannot count as a sale.
export async function linkPriceCheckout(db: Firestore, sessionId: string, { test, id }: Assignment) {
  await db.collection(PRICE_CHECKOUTS).doc(sessionId).set({ test, id });
}

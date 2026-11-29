// The ended Preview cohort and the fresh John vs Classic cohort use separate browser keys.
export const PAYWALL_PREVIEW_TEST_ID = "paywallPreview1";
export const APPLE_PAY_PAYWALL_TEST_ID = "paywallJohnClassicApplePay1";
export type CohortPaywallTest = typeof PAYWALL_PREVIEW_TEST_ID | typeof APPLE_PAY_PAYWALL_TEST_ID;
export type ApplePayPaywallArm = "classic" | "john";
export const PAYWALL_PREVIEW_WINDOW_MS = 7 * 86_400_000;
export type PaywallPreviewArm = "classic" | "preview";

export function isPaywallPreviewId(value: unknown): value is string {
  return typeof value === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(value);
}

// The first random hex digit of a v4 UUID gives each arm exactly half the space.
export function paywallPreviewArm(id: string): PaywallPreviewArm {
  return parseInt(id[0], 16) < 8 ? "classic" : "preview";
}

export function applePayPaywallArm(id: string): ApplePayPaywallArm {
  return parseInt(id[0], 16) < 8 ? "classic" : "john";
}

export function isCohortPaywallTest(value: unknown): value is CohortPaywallTest {
  return value === PAYWALL_PREVIEW_TEST_ID || value === APPLE_PAY_PAYWALL_TEST_ID;
}

// First-party experiment identifiers. The random browser key is scoped to this test.
export const PAYWALL_PREVIEW_TEST_ID = "paywallPreview1";
export const PAYWALL_PREVIEW_WINDOW_MS = 7 * 86_400_000;
export type PaywallPreviewArm = "classic" | "preview";

export function isPaywallPreviewId(value: unknown): value is string {
  return typeof value === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(value);
}

// The first random hex digit of a v4 UUID gives each arm exactly half the space.
export function paywallPreviewArm(id: string): PaywallPreviewArm {
  return parseInt(id[0], 16) < 8 ? "classic" : "preview";
}

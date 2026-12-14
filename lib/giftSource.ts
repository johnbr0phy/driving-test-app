// Where a /gift visit came from, for the Gift sales card on /admin
// (lib/giftAdmin.ts). Links on the site say so with ?from= (the footer's
// "Send a gift", the gift-season homepage tiger); the season emails carry
// utm_medium=email. Anything else is "other" (typed, shared, search).

export const GIFT_SOURCES = ["footer", "home", "email", "welcome", "settings", "other"] as const;
export type GiftSource = (typeof GIFT_SOURCES)[number];

export const GIFT_SOURCE_LABELS: Record<GiftSource, string> = {
  footer: "Footer link",
  home: "Homepage tiger",
  email: "Email",
  welcome: "Premium thank-you",
  settings: "Account settings",
  other: "Other (direct, shared, search)",
};

/** The Firestore doc the /gift visit counter writes (app/api/analytics/gift-visit). */
export const GIFT_VISITS_DOC = "analytics/giftVisits";

export function isGiftSource(v: unknown): v is GiftSource {
  return typeof v === "string" && (GIFT_SOURCES as readonly string[]).includes(v);
}

/** The source a /gift URL's query names. */
export function giftSourceFromParams(params: { get(name: string): string | null }): GiftSource {
  const from = params.get("from");
  if (from === "footer" || from === "home" || from === "welcome" || from === "settings") return from;
  if (params.get("utm_medium") === "email") return "email";
  return "other";
}

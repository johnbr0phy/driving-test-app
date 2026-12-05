// Gift Premium (Dec 2026): one person pays for Premium and another person
// gets it. Pure rules shared by the /gift form, the API routes and tests.
// The server side (Firestore, Stripe, email) is lib/server/gifts.ts.
//
// Flow: the buyer fills in /gift (recipient email, their own name, a short
// note, send now or on a date) and pays the normal Premium price through
// Stripe. The webhook marks the gift paid and emails the buyer a receipt with
// a copy of the claim link. The recipient's email goes out at once, or at
// 8am on the chosen date in the buyer's time zone (/api/cron/gift-delivery).
// The recipient opens /gift/claim, signs in or makes a free account and
// claims Premium onto it. Someone who already has Premium can refund the
// gift instead of claiming it.

/** The longest note a buyer can write. */
export const GIFT_MESSAGE_MAX = 300;
/** Names: the buyer's own (shown as "from"), the recipient's (optional greeting). */
export const GIFT_NAME_MAX = 60;
/** How far ahead a delivery date may be. */
export const GIFT_MAX_DAYS_AHEAD = 90;
/** The local hour the email goes out on a picked date. */
export const GIFT_SEND_HOUR = 8;

const DAY_MS = 24 * 60 * 60 * 1000;

export type GiftStatus = "pending" | "paid" | "claimed" | "refunded";

export interface GiftRequest {
  recipientEmail: string;
  recipientName: string;
  fromName: string;
  message: string;
  /** ISO time the recipient email goes out; now or a future date. */
  sendAt: string;
  sendNow: boolean;
}

const EMAIL_RE = /^[^\s@<>"]{1,64}@[^\s@<>"]{1,190}\.[A-Za-z]{2,}$/;

export function isGiftEmail(v: unknown): v is string {
  return typeof v === "string" && v.length <= 254 && EMAIL_RE.test(v.trim());
}

/** One line of plain text: no control characters or angle brackets, trimmed. */
export function cleanGiftText(v: unknown, max: number, multiline = false): string {
  if (typeof v !== "string") return "";
  const noControl = multiline
    ? v.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, "")
    : v.replace(/[\u0000-\u001F\u007F]/g, " ");
  return noControl
    .replace(/[<>]/g, "")
    .replace(multiline ? /\n{3,}/g : /\s+/g, multiline ? "\n\n" : " ")
    .trim()
    .slice(0, max);
}

/**
 * Checks a gift form body. `sendAt` is the ISO time the browser worked out
 * (8am on the picked day, its own time zone), or absent for "send now".
 * Returns the cleaned request or an error message for the form.
 */
export function parseGiftRequest(body: unknown, now = Date.now()): { ok: true; gift: GiftRequest } | { ok: false; error: string } {
  const b = (body ?? {}) as Record<string, unknown>;
  if (!isGiftEmail(b.recipientEmail)) return { ok: false, error: "Enter the email address the gift should go to." };
  const fromName = cleanGiftText(b.fromName, GIFT_NAME_MAX);
  if (!fromName) return { ok: false, error: "Add your name so they know who it is from." };
  const recipientName = cleanGiftText(b.recipientName, GIFT_NAME_MAX);
  const message = cleanGiftText(b.message, GIFT_MESSAGE_MAX, true);
  const sendNow = b.sendNow !== false || b.sendAt == null || b.sendAt === "";
  let sendAt = new Date(now).toISOString();
  if (!sendNow) {
    const at = typeof b.sendAt === "string" ? Date.parse(b.sendAt) : NaN;
    if (Number.isNaN(at)) return { ok: false, error: "Pick a delivery date." };
    if (at > now + GIFT_MAX_DAYS_AHEAD * DAY_MS) return { ok: false, error: `Pick a date within ${GIFT_MAX_DAYS_AHEAD} days.` };
    // A date in the past (today after 8am, say) simply sends right away.
    sendAt = new Date(Math.max(at, now)).toISOString();
  }
  return {
    ok: true,
    gift: { recipientEmail: (b.recipientEmail as string).trim().toLowerCase(), recipientName, fromName, message, sendAt, sendNow },
  };
}

/** 8am local time on a YYYY-MM-DD date picked in the browser, as an ISO string. */
export function localSendAt(day: string): string | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(day);
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), GIFT_SEND_HOUR, 0, 0, 0);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}

/**
 * The claim link. The id and token ride in the fragment, so they never reach
 * a server log or analytics; the claim page posts them to the API.
 */
export function giftClaimUrl(site: string, giftId: string, token: string): string {
  return `${site}/gift/claim#g=${encodeURIComponent(giftId)}&t=${encodeURIComponent(token)}`;
}

export function parseGiftFragment(hash: string): { giftId: string; token: string } | null {
  const params = new URLSearchParams(hash.replace(/^#/, ""));
  const giftId = params.get("g");
  const token = params.get("t");
  if (!giftId || !token || !/^[a-f0-9]{24}$/.test(giftId) || !/^[A-Za-z0-9_-]{20,80}$/.test(token)) return null;
  return { giftId, token };
}

/** Whether a paid gift's recipient email is due. */
export function giftDue(gift: { status?: string; sendAt?: string; deliveredAt?: string | null }, now = Date.now()): boolean {
  return gift.status === "paid" && !gift.deliveredAt && typeof gift.sendAt === "string" && Date.parse(gift.sendAt) <= now;
}

/** "Thursday, December 25" in English, for emails and the form. */
export function giftDateLabel(iso: string, timeZone?: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", ...(timeZone ? { timeZone } : {}) });
  } catch {
    return new Date(iso).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  }
}

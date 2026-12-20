// Gift Premium (Dec 2026): one person pays for Premium and another person
// gets it. Pure rules shared by the /gift form, the API routes and tests.
// The server side (Firestore, Stripe, email) is lib/server/gifts.ts.
//
// Flow: the buyer fills in /gift (recipient email, their own name, a short
// note, send now or on a date) and pays the normal Premium price through
// Stripe. The webhook marks the gift paid and emails the buyer a receipt with
// the gift code. The recipient's email goes out at once, or at
// 8am on the chosen date in the buyer's time zone (/api/cron/gift-delivery).
// The recipient opens /g (the link, or the code typed in), signs in or makes a free account and
// claims Premium onto it. Someone who already has Premium can refund the
// gift instead of claiming it.

import { giftOccasion } from "@/lib/giftOccasions";
import type { Language } from "@/i18n";

/** The /gift intro, also the season email's opening line. */
export const GIFT_PITCH = "Give someone you care about extra help getting ready for the exam they're studying for.";

/**
 * What a Premium gift opens, in the paywall's terms (lib/examPaywallCopy.ts,
 * docs/claude/premium.md), on /gift and in the season email. Update together.
 */
export const GIFT_UNLOCKS = [
  "The later training sets and practice tests on every exam",
  "Timed mock exams, where a test has them",
  "Full stats: accuracy on every question and what they keep getting wrong",
  "Full access to all exams (600+), from permit tests to licenses and certifications",
  "One payment, theirs to keep. No subscription.",
];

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
  /** lib/giftOccasions.ts id, or null for no particular occasion. */
  occasion: string | null;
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
    gift: { occasion: giftOccasion(b.occasion)?.id ?? null, recipientEmail: (b.recipientEmail as string).trim().toLowerCase(), recipientName, fromName, message, sendAt, sendNow },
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
 * Gift codes: 12 characters from an alphabet with no look-alikes (no 0/O,
 * 1/I/L), shown as K7QM-9XPD-RT3W, about 59 bits: unguessable, short enough
 * to print in a card or type by hand. The code alone claims the gift.
 */
export const GIFT_CODE_ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
export const GIFT_CODE_LENGTH = 12;

/** Upper case, spaces and dashes dropped; null when not a code. */
export function normalizeGiftCode(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const s = raw.toUpperCase().replace(/[\s-]/g, "");
  if (s.length !== GIFT_CODE_LENGTH) return null;
  for (const ch of s) if (!GIFT_CODE_ALPHABET.includes(ch)) return null;
  return s;
}

/** K7QM9XPDRT3W -> K7QM-9XPD-RT3W */
export function formatGiftCode(code: string): string {
  return code.match(/.{1,4}/g)?.join("-") ?? code;
}

/**
 * The claim link: https://www.tigertest.io/g#K7QM-9XPD-RT3W. The code rides
 * in the fragment, so it never reaches a server log or analytics.
 */
export function giftClaimUrl(site: string, code: string): string {
  return `${site}/g#${formatGiftCode(code)}`;
}

export function parseGiftHash(hash: string): string | null {
  let raw = hash.replace(/^#/, "");
  try {
    raw = decodeURIComponent(raw);
  } catch {
    return null;
  }
  return normalizeGiftCode(raw);
}

/** Whether a paid gift's recipient email is due. */
export function giftDue(gift: { status?: string; sendAt?: string; deliveredAt?: string | null }, now = Date.now()): boolean {
  return gift.status === "paid" && !gift.deliveredAt && typeof gift.sendAt === "string" && Date.parse(gift.sendAt) <= now;
}

/** Show the day the buyer picked in their time zone and language. */
export function giftDateLabel(iso: string, timeZone?: string, lang: Language = "en"): string {
  const locale = lang === "en" ? "en-US" : lang;
  const options: Intl.DateTimeFormatOptions = { weekday: "long", month: "long", day: "numeric" };
  try {
    return new Date(iso).toLocaleDateString(locale, { ...options, timeZone });
  } catch {
    return new Date(iso).toLocaleDateString(locale, options);
  }
}

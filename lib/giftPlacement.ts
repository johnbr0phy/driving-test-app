// Places to test a gift link for recent Premium buyers. The control sees
// only the usual links, including the footer. Nothing here sends an email.
export const GIFT_ARMS = ["control", "welcome", "settings"] as const;
export type GiftArm = (typeof GIFT_ARMS)[number];
export type GiftPosition = Exclude<GiftArm, "control">;
export interface GiftAssignment { arm: GiftArm; startedAt: string }
export const GIFT_WINDOW_MS = 7 * 86400_000;

// Start with professional certifications only. Check all recorded study
// choices too, so switching to a school test suppresses an existing offer.
const CAREER_EXAMS = new Set([
  "realestate", "insurance", "pnc", "nmls", "notary", "sie", "series7", "series63", "series65",
  "cpafar", "cpareg", "cpaaud", "cpabar", "cpaisc", "nclex", "nclexpn", "emt", "ptcb", "cna",
  "ccma", "cma", "cpc", "cca", "ccs", "rbt", "arrt", "aswb", "aswbclin", "nce", "ncmhce",
]);
export function giftCareerExam(id: unknown): id is string {
  return typeof id === "string" && CAREER_EXAMS.has(id);
}

type Account = {
  subscription?: { isPremium?: boolean; stripePaymentId?: string; giftId?: string };
  classMemberships?: unknown;
  signupOrigin?: { teacher?: boolean };
  primaryExam?: unknown;
  firstSignupExamId?: unknown;
  startedExams?: unknown;
  language?: unknown;
};

export function giftPlacementEligible(user: Account | undefined): boolean {
  if (!user || !user.subscription?.isPremium || user.subscription.giftId || user.signupOrigin?.teacher) return false;
  if (user.language && user.language !== "en") return false;
  if (user.classMemberships && (!Array.isArray(user.classMemberships) || user.classMemberships.length)) return false;
  if (user.primaryExam && !giftCareerExam(user.primaryExam)) return false;
  if (user.firstSignupExamId && !giftCareerExam(user.firstSignupExamId)) return false;
  return !user.startedExams || (Array.isArray(user.startedExams) && user.startedExams.every(giftCareerExam));
}

export function isGiftAssignment(value: unknown): value is GiftAssignment {
  const a = value as Partial<GiftAssignment> | null;
  return !!a?.arm && GIFT_ARMS.includes(a.arm) && typeof a.startedAt === "string" && Number.isFinite(Date.parse(a.startedAt));
}

/** Enrol only on a recent purchase return. Settings can never create an assignment. */
export function giftAssignment(
  existing: unknown, position: GiftPosition, purchasedAt: string, now: number, draw: () => GiftArm,
): GiftAssignment | null {
  if (existing != null) {
    if (!isGiftAssignment(existing)) return null;
    const age = now - Date.parse(existing.startedAt);
    return age >= 0 && age < GIFT_WINDOW_MS ? existing : null;
  }
  const elapsed = now - Date.parse(purchasedAt);
  if (position !== "welcome" || !(elapsed >= 0 && elapsed < 3600_000)) return null;
  return { arm: draw(), startedAt: new Date(now).toISOString() };
}

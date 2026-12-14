// Only offer a gift on the Premium thank-you for professional exams.
const CAREER_EXAMS = new Set([
  "realestate", "insurance", "pnc", "nmls", "notary", "sie", "series7", "series63", "series65",
  "cpafar", "cpareg", "cpaaud", "cpabar", "cpaisc", "nclex", "nclexpn", "emt", "ptcb", "cna",
  "ccma", "cma", "cpc", "cca", "ccs", "rbt", "arrt", "aswb", "aswbclin", "nce", "ncmhce",
]);
export function giftCareerExam(id: unknown): id is string {
  return typeof id === "string" && CAREER_EXAMS.has(id);
}

type Account = {
  subscription?: { isPremium?: boolean; giftId?: string };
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

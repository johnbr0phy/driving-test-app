// The in-training sign-up step's message test, ended Dec 6 2026. From Nov 12
// English readers saw one of ten designs each time the step came up (v02, v05,
// v09 and v10 dropped out on Nov 16, v03 and v07 on Nov 21). John picked v06,
// the missed-question list, and components/GuestPromptStep now shows it to
// everyone. Nothing counts any more: the final counts stay in Firestore
// (analytics/guestPromptTest) and the A/B tests tab on /admin shows them.

export const GUEST_PROMPT_TEST_ID = "guestPrompt10";
export const GUEST_PROMPT_WINNER = "v06";

export const GUEST_PROMPT_VARIANTS = ["v01", "v02", "v03", "v04", "v05", "v06", "v07", "v08", "v09", "v10"] as const;
export type GuestPromptVariant = (typeof GUEST_PROMPT_VARIANTS)[number];

/** What each design tries, for the admin table. v01 is the control. */
export const GUEST_PROMPT_VARIANT_NAMES: Record<GuestPromptVariant, string> = {
  v01: "Streak card (control): \"You're on a roll. Don't lose it.\"",
  v02: "Big number: your N answers could vanish",
  v03: "One tap: a single big Google button",
  v04: "Pass first time: practice that counts",
  v05: "Note from John, with his face",
  v06: "Your missed questions, saved (stats preview)",
  v07: "Start here, finish on your phone",
  v08: "Guest vs free account table",
  v09: "Compact: one line, Save or Not now",
  v10: "Celebration: claim your streak",
};

export type GuestPromptCounts = Partial<Record<"shown" | "skipped" | "google" | "email" | "signup", number>>;

/** Two-sided p-value for two proportions (pooled z test); 1 when either side is empty. */
export function twoProportionP(x1: number, n1: number, x2: number, n2: number): number {
  if (!n1 || !n2) return 1;
  const p = (x1 + x2) / (n1 + n2);
  const se = Math.sqrt(p * (1 - p) * (1 / n1 + 1 / n2));
  if (!se) return 1;
  const z = Math.abs(x1 / n1 - x2 / n2) / se;
  // Normal tail via the Abramowitz-Stegun erfc approximation.
  const t = 1 / (1 + 0.3275911 * (z / Math.SQRT2));
  const erfc =
    t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429)))) * Math.exp(-(z * z) / 2);
  return Math.min(1, Math.max(0, erfc));
}

// One bit of presentation state, independent of any earlier landing experiments.
// The marker script runs while the static HTML is being parsed. Next.js client
// navigation skips inline scripts, so applyLandingLayout also runs before paint.
const ARM_KEY = "tigertest-question-dashboard-2";
export const LAYOUT_SEEN = "tigertest-answer-first-1:seen";
// Measure the actual heading, including the translated name and year.
// The short name passed to the CTA can be just an exam code.
const LONG_HEADING = 52;
const PREVIEW_PARAM = "layoutTest";
export const LANDING_LAYOUT_DOC = "analytics/answerFirst1";
// Only impressions from clients that count practice volume can be in this denominator.
export const LANDING_ACTIVITY_DOC = "analytics/answerFirst1Activity";
export const LAYOUT_WINDOW_MS = 24 * 60 * 60 * 1000;
// Return visits by the day the browser was first enrolled (UTC), for impressions since Dec 18.
export const LANDING_RETURNS_DOC = "analytics/answerFirst1Returns";
// A (start2) against D, started together on Dec 22 2026. D is C with the
// sign-up card back on the dashboard, as A always had it. Both runs are free of
// the v2 goal question that only A used to meet. Browsers and open tabs from
// the A/C run (start, c) and the A/B run keep their original docs and groups.
export const DASHBOARD_LAYOUT_DOC = "analytics/questionDashboard2";
export const AC_LAYOUT_DOC = "analytics/questionDashboard1";
export const LAYOUT_SCREENS = ["mobile", "desktop"] as const;
export type LayoutArm = "a" | "b" | "start" | "c" | "start2" | "d";
export type LayoutScreen = (typeof LAYOUT_SCREENS)[number];
export type LayoutGroup = `${LayoutArm}_${LayoutScreen}`;
export type LayoutTotals = Record<"shown" | "card" | "answered" | "dashboard" | "signup" | "completed", number>;
export type LayoutActivity = Record<"shown" | "questions" | "premium", number>;
/** Browsers enrolled, then for each return window the browsers old enough to judge and those that came back. */
export type LayoutReturnTotals = Record<"shown" | "day1" | "back1" | "day3" | "back3" | "day7" | "back7", number>;
type LayoutBreakdown<T> = { since: string | null; groups: Partial<Record<LayoutGroup, Partial<T>>> };
export type LayoutReport = LayoutBreakdown<LayoutTotals> & {
  activity?: LayoutBreakdown<LayoutActivity>;
  returns?: LayoutBreakdown<LayoutReturnTotals>;
};
export type LayoutReports = LayoutReport & { current?: LayoutReport };

// A return is any page view on this browser in the window after the first
// landing, measured from the original impression time. Day 1 is hours 24 to
// 48; "within 3 days" and "within 7 days" run from hour 24 to day 3 or 7, so
// one view can count for several. Same-day repeat views never count.
const DAY_MS = 24 * 60 * 60 * 1000;
export const LAYOUT_RETURNS = [
  { key: "back1", base: "day1", from: DAY_MS, to: 2 * DAY_MS },
  { key: "back3", base: "day3", from: DAY_MS, to: 3 * DAY_MS },
  { key: "back7", base: "day7", from: DAY_MS, to: 7 * DAY_MS },
] as const;
export type LayoutReturnKey = (typeof LAYOUT_RETURNS)[number]["key"];
type CohortCounts = Partial<Record<"shown" | LayoutReturnKey, number>>;
export type LayoutReturnDays = Record<string, Partial<Record<LayoutGroup, CohortCounts>>>;

/** UTC day of the first impression. Both the enrollment and the return posts use it. */
export function layoutCohort(at: number) {
  return new Date(at).toISOString().slice(0, 10);
}

/** A cohort day the server accepts: a real date, not ahead of today, at most `maxDays` back. */
export function isLayoutCohort(day: unknown, now: number, maxDays: number): day is string {
  if (typeof day !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return false;
  const start = Date.parse(`${day}T00:00:00Z`);
  if (!Number.isFinite(start) || layoutCohort(start) !== day) return false;
  const today = Date.parse(`${layoutCohort(now)}T00:00:00Z`);
  return start <= today + DAY_MS && start >= today - maxDays * DAY_MS;
}

// Only whole cohort days whose last browser has passed the window count, so
// the share is never diluted by browsers that have not had the chance to come back.
export function matureReturns(days: LayoutReturnDays | undefined, now: number) {
  const groups: Partial<Record<LayoutGroup, LayoutReturnTotals>> = {};
  for (const [day, byGroup] of Object.entries(days ?? {})) {
    const start = Date.parse(`${day}T00:00:00Z`);
    if (!Number.isFinite(start)) continue;
    for (const [group, counts] of Object.entries(byGroup ?? {})) {
      if (!isLayoutGroup(group) || !counts) continue;
      const total = groups[group] ??= { shown: 0, day1: 0, back1: 0, day3: 0, back3: 0, day7: 0, back7: 0 };
      const shown = counts.shown ?? 0;
      total.shown += shown;
      for (const w of LAYOUT_RETURNS) {
        if (start + DAY_MS + w.to > now) continue;
        total[w.base] += shown;
        total[w.key] += counts[w.key] ?? 0;
      }
    }
  }
  return groups;
}

export function isLayoutGroup(group: unknown): group is LayoutGroup {
  return group === "a_mobile" || group === "a_desktop" || group === "b_mobile" || group === "b_desktop" ||
    isDashboardGroup(group);
}

type DashboardGroup = `${"start" | "c" | "start2" | "d"}_${LayoutScreen}`;

export function isDashboardGroup(group: unknown): group is DashboardGroup {
  return typeof group === "string" && /^(start2?|c|d)_(mobile|desktop)$/.test(group);
}

/** The A/C and A/D runs count in their own docs, chosen by the enrolled group. */
export function dashboardLayoutDoc(group: DashboardGroup) {
  return /^(start2|d)_/.test(group) ? DASHBOARD_LAYOUT_DOC : AC_LAYOUT_DOC;
}

/** The landing design an arm shows: D uses the C page, both controls use A. */
function armDesign(arm: string) {
  return arm.startsWith("start") ? "a" : arm.startsWith("d") ? "c" : arm.charAt(0);
}

export const LANDING_LAYOUT_SCRIPT = `(function () {
  try {
    if (!CSS.supports("selector(:has(*))")) return;
    var preview = new URLSearchParams(location.search).get("${PREVIEW_PARAM}");
    var marker = document.currentScript;
    var heading = marker.parentElement && marker.parentElement.querySelector(":scope > h1");
    if (heading && heading.textContent.trim().length >= ${LONG_HEADING}) marker.dataset.longHeading = "";
    if (preview === "a" || preview === "b" || preview === "c" || preview === "d") {
      marker.dataset.landingLayout = preview === "d" ? "c" : preview;
      return;
    }
    var seen = JSON.parse(localStorage.getItem("${LAYOUT_SEEN}") || "null");
    var arm = seen && typeof seen.group === "string" ? seen.group.split("_")[0] : localStorage.getItem("${ARM_KEY}");
    if (!/^(a|b|c|d|start2?)$/.test(arm)) {
      arm = Math.random() < 0.5 ? "start2" : "d";
      localStorage.setItem("${ARM_KEY}", arm);
    }
    marker.dataset.landingLayout = arm.indexOf("start") === 0 ? "a" : arm === "d" ? "c" : arm;
  } catch (e) {}
})();`;

export function layoutPreview() {
  const preview = new URLSearchParams(location.search).get(PREVIEW_PARAM);
  return preview === "a" || preview === "b" || preview === "c" || preview === "d" ? preview : null;
}

// null keeps the fallback or forced preview out of the comparison.
export function applyLandingLayout(marker: HTMLScriptElement): LayoutArm | null {
  try {
    if (!CSS.supports("selector(:has(*))")) return null;
    const heading = marker.parentElement?.querySelector(":scope > h1");
    if (heading) marker.toggleAttribute("data-long-heading", (heading.textContent?.trim().length ?? 0) >= LONG_HEADING);
    const preview = layoutPreview();
    if (preview) {
      marker.dataset.landingLayout = armDesign(preview);
      return null;
    }
    const seen = JSON.parse(localStorage.getItem(LAYOUT_SEEN) || "null");
    if (isLayoutGroup(seen?.group)) {
      marker.dataset.landingLayout = armDesign(seen.group);
      return null;
    }
    const saved = localStorage.getItem(ARM_KEY);
    const arm = saved === "start2" || saved === "d" ? saved : Math.random() < 0.5 ? "start2" : "d";
    if (saved !== arm) localStorage.setItem(ARM_KEY, arm);
    marker.dataset.landingLayout = armDesign(arm);
    return arm;
  } catch {
    marker.dataset.landingLayout = "a";
    return null;
  }
}

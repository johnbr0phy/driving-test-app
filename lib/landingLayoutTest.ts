// One bit of presentation state, independent of any earlier landing experiments.
// The marker script runs while the static HTML is being parsed. Next.js client
// navigation skips inline scripts, so applyLandingLayout also runs before paint.
const ARM_KEY = "tigertest-answer-first-1";
// Measure the actual heading, including the translated name and year.
// The short name passed to the CTA can be just an exam code.
const LONG_HEADING = 52;
const PREVIEW_PARAM = "layoutTest";
export const LANDING_LAYOUT_DOC = "analytics/answerFirst1";
// Only impressions from clients that count practice volume can be in this denominator.
export const LANDING_ACTIVITY_DOC = "analytics/answerFirst1Activity";
export const LAYOUT_WINDOW_MS = 24 * 60 * 60 * 1000;
export const LAYOUT_SCREENS = ["mobile", "desktop"] as const;
export type LayoutArm = "a" | "b";
export type LayoutScreen = (typeof LAYOUT_SCREENS)[number];
export type LayoutGroup = `${LayoutArm}_${LayoutScreen}`;
export type LayoutTotals = Record<"shown" | "card" | "answered" | "dashboard" | "signup", number>;
export type LayoutActivity = Record<"shown" | "questions" | "premium", number>;
type LayoutBreakdown<T> = { since: string | null; groups: Partial<Record<LayoutGroup, Partial<T>>> };
export type LayoutReport = LayoutBreakdown<LayoutTotals> & { activity?: LayoutBreakdown<LayoutActivity> };

export function isLayoutGroup(group: unknown): group is LayoutGroup {
  return group === "a_mobile" || group === "a_desktop" || group === "b_mobile" || group === "b_desktop";
}

export const LANDING_LAYOUT_SCRIPT = `(function () {
  try {
    if (!CSS.supports("selector(:has(*))")) return;
    var preview = new URLSearchParams(location.search).get("${PREVIEW_PARAM}");
    var marker = document.currentScript;
    var heading = marker.parentElement && marker.parentElement.querySelector(":scope > h1");
    if (heading && heading.textContent.trim().length >= ${LONG_HEADING}) marker.dataset.longHeading = "";
    if (preview === "a" || preview === "b") {
      marker.dataset.landingLayout = preview;
      return;
    }
    var arm = localStorage.getItem("${ARM_KEY}");
    if (arm !== "a" && arm !== "b") {
      arm = Math.random() < 0.5 ? "a" : "b";
      localStorage.setItem("${ARM_KEY}", arm);
    }
    marker.dataset.landingLayout = arm;
  } catch (e) {}
})();`;

export function layoutPreview() {
  const preview = new URLSearchParams(location.search).get(PREVIEW_PARAM);
  return preview === "a" || preview === "b" ? preview : null;
}

// null keeps the fallback or forced preview out of the comparison.
export function applyLandingLayout(marker: HTMLScriptElement): LayoutArm | null {
  try {
    if (!CSS.supports("selector(:has(*))")) return null;
    const heading = marker.parentElement?.querySelector(":scope > h1");
    if (heading) marker.toggleAttribute("data-long-heading", (heading.textContent?.trim().length ?? 0) >= LONG_HEADING);
    const preview = layoutPreview();
    if (preview) {
      marker.dataset.landingLayout = preview;
      return null;
    }
    const saved = localStorage.getItem(ARM_KEY);
    const arm = saved === "a" || saved === "b" ? saved : Math.random() < 0.5 ? "a" : "b";
    if (saved !== arm) localStorage.setItem(ARM_KEY, arm);
    marker.dataset.landingLayout = arm;
    return arm;
  } catch {
    marker.dataset.landingLayout = "a";
    return null;
  }
}

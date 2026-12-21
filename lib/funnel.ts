import { auth } from "@/lib/firebase";
import { isInternalBrowser } from "@/lib/internal";
import { checkoutMeasurementAllowed } from "@/lib/checkoutEligibility";
import { isBotUserAgent, isCrawlerBrowser } from "@/lib/botUserAgent";
import { inClassOnThisBrowser, isChildPath } from "@/lib/privacyRegion";
import { isDashboardGroup, isLayoutGroup, layoutCohort, layoutPreview, LAYOUT_RETURNS, LAYOUT_SEEN, LAYOUT_WINDOW_MS, type LayoutArm, type LayoutGroup, type LayoutReturnKey } from "@/lib/landingLayoutTest";

// ─── Visitor funnel ──────────────────────────────────────────────────────────
// The account funnel on the /admin Growth tab starts at "Created an account", so it can't
// see anyone who left before signing up. These steps count browsers, not
// accounts, from the first page view on: each step fires at most once per
// browser (a localStorage flag), into the analytics/funnel aggregate.
//
//   visit        first page view while signed out, also counted by source
//   answered     first question answered while signed out (tried it first)
//   signup_view  first time the signup page is opened while signed out
//   dmv_picker   the DMV dashboard's state picker shown (no state yet, not
//                arriving with a ?state= link from a state landing)
//   dmv_state    a state chosen in that picker; dmv_picker minus dmv_state is
//                the browsers that met the picker and never chose a state
//   dashboard    first view of any dashboard (DMV, v1, v2, quiz), where people
//                see the steps they turn green; also counted by the day of the
//                browser's first visit (dashboard_by_visit), so /admin can
//                chart the share of each day's new visitors who ever got there
//   signup       account created; also stamps signupOrigins/{uid} with
//                whether it practiced first and the first visit's source and
//                landing page (kept from the visit step in localStorage)
//
// Browsers that block storage count on every page load; that's rare enough to
// ignore, and the alternative (no dedupe) is far worse.

export type FunnelStep = "visit" | "answered" | "signup_view" | "dmv_picker" | "dmv_state" | "dashboard" | "signup";

// Where a first visit came from, so the /admin Growth tab can show how many new visitors
// AI answer engines send. Read from utm_source first (ChatGPT tags its links
// utm_source=chatgpt.com), then the referrer. Android apps send an
// android-app://<package>/ referrer, so the AI apps' package names are listed
// beside their sites. Claude's and Gemini's apps often send no referrer at all,
// so a referrer-less first visit is also flagged when it lands on a deep page
// (not the home page): nobody types tigertest.io/cdl-practice-test, but a
// link from an answer engine, a chat or a bookmark lands there.
export const VISIT_SOURCES = ["chatgpt", "perplexity", "gemini", "copilot", "claude", "ai_other", "search", "friend", "direct", "other"] as const;
export type VisitSource = (typeof VISIT_SOURCES)[number];

const SOURCE_HOSTS: [VisitSource, RegExp][] = [
  ["chatgpt", /(^|\.)(chatgpt\.com|openai\.com|com\.openai\.chatgpt)$/],
  ["perplexity", /(^|\.)(perplexity\.ai|pplx\.ai|ai\.perplexity\.app\.android)$/],
  ["gemini", /(^|\.)(gemini\.google\.com|bard\.google\.com|com\.google\.android\.apps\.bard)$/],
  // Copilot in the Edge sidebar refers from edgeservices.bing.com; Copilot on
  // bing.com itself can't be told from Bing search.
  ["copilot", /(^|\.)(copilot\.microsoft\.com|copilot\.cloud\.microsoft|copilot\.com|edgeservices\.bing\.com|com\.microsoft\.copilot)$/],
  ["claude", /(^|\.)(claude\.ai|claude\.com|com\.anthropic\.claude)$/],
  ["ai_other", /(^|\.)(deepseek\.com|grok\.com|x\.ai|meta\.ai|you\.com|phind\.com|chat\.mistral\.ai|poe\.com|kimi\.com|chat\.qwen\.ai|duck\.ai)$/],
  ["search", /(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com|search\.yahoo\.com|search\.brave\.com|ecosia\.org|com\.google\.android\.googlequicksearchbox)$/],
];

// utm_source values without a domain (utm_source=perplexity, =copilot).
const UTM_NAMES: [VisitSource, RegExp][] = [
  ["chatgpt", /^(chatgpt|openai)/],
  ["perplexity", /^perplexity/],
  ["gemini", /^gemini/],
  ["copilot", /^copilot/],
  ["claude", /^claude/],
  ["ai_other", /^(deepseek|grok|meta\.?ai|you|phind|mistral|poe)/],
  // John's "tell a friend" share link (components/SharePromptStep).
  ["friend", /^friend$/],
];

function hostSource(host: string): VisitSource | null {
  const h = host.toLowerCase().replace(/^www\./, "");
  return SOURCE_HOSTS.find(([, re]) => re.test(h))?.[0] ?? null;
}

function utmSource(utm: string): VisitSource | null {
  const u = utm.toLowerCase().trim();
  return hostSource(u) ?? UTM_NAMES.find(([, re]) => re.test(u))?.[0] ?? null;
}

export function visitSource(): VisitSource {
  try {
    const utm = new URLSearchParams(window.location.search).get("utm_source");
    const fromUtm = utm ? utmSource(utm) : null;
    if (fromUtm) return fromUtm;
    if (!document.referrer) return "direct";
    const host = new URL(document.referrer).hostname;
    if (host === window.location.hostname) return "direct";
    return hostSource(host) ?? "other";
  } catch {
    return "other";
  }
}

/** A referrer-less first visit that landed somewhere other than the home page. */
function isDeepDirect(source: VisitSource): boolean {
  return source === "direct" && window.location.pathname !== "/";
}

const FLAG_PREFIX = "tigertest-funnel:";
const FIRST_VISIT_KEY = "tigertest-funnel-first-visit";

type FirstVisit = { source: VisitSource; landing: string };

function saveFirstVisit(visit: FirstVisit) {
  try {
    localStorage.setItem(FIRST_VISIT_KEY, JSON.stringify(visit));
  } catch {
    // Storage blocked: the signup is counted without a source.
  }
}

/**
 * This browser's first visit (source and landing path), sent with a checkout
 * so the payment can be credited to the page and channel that found the buyer.
 */
export function checkoutAttribution(): { source?: VisitSource; landing?: string } {
  if (typeof window === "undefined") return {};
  const first = readFirstVisit();
  return first ? { source: first.source, landing: first.landing } : {};
}

function readFirstVisit(): FirstVisit | null {
  try {
    const raw = localStorage.getItem(FIRST_VISIT_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (parsed && (VISIT_SOURCES as readonly string[]).includes(parsed.source) && typeof parsed.landing === "string") {
      return { source: parsed.source, landing: parsed.landing };
    }
  } catch {
    // Unreadable: no source.
  }
  return null;
}

function hasFlag(step: FunnelStep): boolean {
  try {
    return localStorage.getItem(FLAG_PREFIX + step) !== null;
  } catch {
    return false;
  }
}

/**
 * UTC day of this browser's first visit, from the visit step's flag. No flag
 * yet means the visit is being counted right now (a dashboard's effect runs
 * before the visit effect in Providers on a first page load), so today.
 */
function firstVisitDay(): string | undefined {
  try {
    const at = localStorage.getItem(FLAG_PREFIX + "visit");
    if (at && /^\d{4}-\d{2}-\d{2}/.test(at)) return at.slice(0, 10);
    return new Date().toISOString().slice(0, 10);
  } catch {
    return undefined;
  }
}

function setFlag(step: FunnelStep) {
  try {
    localStorage.setItem(FLAG_PREFIX + step, new Date().toISOString());
  } catch {
    // Storage blocked; see the note above.
  }
}

/** Steps before signup: counted only while nobody is signed in. */
export function trackFunnelStep(step: Exclude<FunnelStep, "signup">, firstCard = false) {
  if (typeof window === "undefined" || auth.currentUser || hasFlag(step) || isInternalBrowser() || isCrawlerBrowser()) return;
  setFlag(step);
  // A first answer carries the first visit's landing page, for the funnel by
  // landing page on /admin (lib/funnelLanding.ts).
  if (step === "answered") return void post({ step, landing: readFirstVisit()?.landing, card: firstCard || undefined });
  if (step === "dashboard") return void post({ step, visitDay: firstVisitDay() });
  if (step !== "visit") return void post({ step });
  const source = visitSource();
  // The path only, never the query string, which can carry personal data.
  saveFirstVisit({ source, landing: window.location.pathname.slice(0, 120) });
  void post({ step, source, deep: isDeepDirect(source) || undefined, landing: window.location.pathname.slice(0, 120) });
}

/** A brand-new account. Tags it with whether this browser practiced first. */
export function trackFunnelSignup() {
  if (typeof window === "undefined" || hasFlag("signup") || isInternalBrowser(auth.currentUser?.email)) return;
  setFlag("signup");
  // GA user sequences can follow a guest_stats_click through to signup or purchase.
  try {
    if (checkoutMeasurementAllowed(window.location.pathname, auth.currentUser?.email)) window.gtag?.("event", "sign_up");
  } catch { /* Keep the first-party funnel independent of GA. */ }
  const firstVisit = readFirstVisit();
  void post({ step: "signup", triedFirst: hasFlag("answered"), source: firstVisit?.source, landing: firstVisit?.landing });
}

// Anonymous layout comparison. No identifier, question, path or grade is
// attached to its counters. Like the rest of this funnel, opt-outs never count.
type Exposure = { group: LayoutGroup; at: number };
export type LayoutAnswerExposure = Exposure & { ready?: Promise<void> };
let restoring: LayoutAnswerExposure | undefined;

function layoutEligible() {
  return !isInternalBrowser(auth.currentUser?.email) && !isBotUserAgent(navigator.userAgent) &&
    !layoutPreview() && !isChildPath(location.pathname) && !inClassOnThisBrowser(true);
}

type SeenRecord = Exposure & { activity?: boolean; returns?: boolean; completed?: boolean } & Partial<Record<LayoutReturnKey, boolean>>;

function layoutExposure(): SeenRecord | undefined {
  try {
    const seen = JSON.parse(localStorage.getItem(LAYOUT_SEEN) || "null");
    if (isLayoutGroup(seen?.group) && Number.isSafeInteger(seen.at) && layoutEligible()) return seen;
  } catch { /* No assignment or storage blocked. */ }
}

function layoutOutcome() {
  const seen = layoutExposure();
  const now = Date.now();
  if (seen && now >= seen.at && now < seen.at + LAYOUT_WINDOW_MS) return seen;
}

/** An older impression can still earn its original outcomes, but has no volume denominator. */
export function layoutActivityExposure(): Exposure | undefined {
  const seen = layoutOutcome();
  if (seen?.activity === true) return { group: seen.group, at: seen.at };
}

// Check the clock on each answer. A tab may flush a minute later, after the cutoff.
export function layoutForAnswers(): LayoutAnswerExposure | undefined {
  if (!restoring) return layoutActivityExposure();
  try {
    const now = Date.now();
    if (!auth.currentUser && now >= restoring.at && now < restoring.at + LAYOUT_WINDOW_MS && layoutEligible()) return restoring;
  } catch { /* Storage may have become unavailable. */ }
}

/** Recheck the original enrollment and consent immediately before sending a batch. */
export function canSendLayoutAnswers(exposure: Exposure) {
  const seen = layoutExposure();
  return seen?.activity === true && seen.group === exposure.group && seen.at === exposure.at;
}

// Count the first eligible landing whether or not the visitor scrolls far
// enough to see the choices. Waiting for the card to enter the viewport
// would throw away the very difference the experiment is trying to measure.
export function beginLandingComparison(arm: LayoutArm, loading: boolean) {
  try {
    if (!layoutEligible() || auth.currentUser || restoring || localStorage.getItem(LAYOUT_SEEN) ||
        hasFlag("answered") || hasFlag("dashboard") || hasFlag("signup")) return;
    const group: LayoutGroup = `${arm}_${window.matchMedia("(max-width: 840px)").matches ? "mobile" : "desktop"}`;
    const at = Date.now();
    let enrolled = false;
    let answeredHere = false;
    const enroll = () => {
      // A tap may precede Firebase readiness. Fold those early steps into
      // this impression only after confirming it belongs to a signed-out guest.
      if (auth.currentUser || !layoutEligible() || localStorage.getItem(LAYOUT_SEEN)) return;
      localStorage.setItem(LAYOUT_SEEN, JSON.stringify({ group, at, activity: true, returns: true }));
      enrolled = true;
      void post({ step: "layout_shown", layout: group, activity: true, card: answeredHere,
        answered: hasFlag("answered"), dashboard: hasFlag("dashboard"), returns: true, cohort: layoutCohort(at) });
    };
    if (loading) {
      const ready = auth.authStateReady().then(() => {
        try { enroll(); } finally { restoring = undefined; }
      }).catch(() => { restoring = undefined; });
      restoring = { group, at, ready };
    } else enroll();
    return () => {
      if (answeredHere || auth.currentUser || hasFlag("answered")) return;
      answeredHere = true;
      // Send card and first-answer credit together. The normal store call
      // to trackFunnelStep immediately afterwards sees the same dedupe flag.
      if (enrolled && layoutOutcome()?.group === group) trackFunnelStep("answered", true);
    };
  } catch { /* Unavailable storage must never stop practice. */ }
}

// One newly mastered training part or drill per browser. Never count a
// dashboard visit, a single correct answer or reopening a finished set.
export async function trackLayoutCompletion() {
  try {
    if (restoring) await restoring.ready;
    const seen = layoutOutcome();
    if (!seen?.activity || seen.completed || !isDashboardGroup(seen.group)) return;
    localStorage.setItem(LAYOUT_SEEN, JSON.stringify({ ...seen, completed: true }));
    await post({ step: "layout_completed", layout: seen.group });
  } catch { /* Analytics must never stop practice. */ }
}

/**
 * Did this enrolled browser come back? Runs on every page view and when a tab
 * becomes visible again, signed in or not, and reports each return window
 * once. Only impressions enrolled since return tracking began (returns: true)
 * report, because only they are in the per-day denominator.
 */
export function trackLayoutReturn() {
  try {
    const seen = layoutExposure();
    if (!seen || seen.activity !== true || seen.returns !== true) return;
    const elapsed = Date.now() - seen.at;
    const back = LAYOUT_RETURNS.filter(w => !seen[w.key] && elapsed >= w.from && elapsed < w.to).map(w => w.key);
    if (!back.length) return;
    const next: SeenRecord = { ...seen };
    for (const key of back) next[key] = true;
    localStorage.setItem(LAYOUT_SEEN, JSON.stringify(next));
    void post({ step: "layout_return", layout: seen.group, cohort: layoutCohort(seen.at), back });
  } catch { /* Storage blocked: no return to report. */ }
}

type PostBody = { step: FunnelStep; card?: boolean; visitDay?: string; triedFirst?: boolean; source?: VisitSource; deep?: boolean; landing?: string }
  | { step: "layout_shown"; layout: LayoutGroup; activity: true; card?: boolean; answered?: boolean; dashboard?: boolean; returns: true; cohort: string }
  | { step: "layout_completed"; layout: LayoutGroup }
  | { step: "layout_return"; layout: LayoutGroup; cohort: string; back: LayoutReturnKey[] };

async function post(body: PostBody) {
  try {
    const layout = body.step === "answered" || body.step === "dashboard" || body.step === "signup" ? layoutOutcome()?.group : undefined;
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    const user = auth.currentUser;
    if (body.step === "signup" && user) {
      try {
        headers.Authorization = `Bearer ${await user.getIdToken()}`;
      } catch {
        // Count it without the per-account stamp.
      }
    }
    await fetch("/api/analytics/funnel", {
      method: "POST",
      headers,
      body: JSON.stringify(layout ? { ...body, layout } : body),
      keepalive: true,
    });
  } catch {
    // Analytics must never surface errors to the user.
  }
}

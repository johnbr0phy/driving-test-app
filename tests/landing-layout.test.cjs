require("tsx/cjs");
const assert = require("node:assert/strict");
const { test, beforeEach } = require("node:test");
const { NextRequest } = require("next/server");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
global.React = React;

function mock(path, exports) {
  const id = require.resolve(path);
  require.cache[id] = { id, filename: id, loaded: true, exports };
}
const auth = { currentUser: null };
const writes = [];
mock("../lib/firebase.ts", { auth });
mock("../lib/firebase-admin.ts", {
  getAdminDb: () => ({ doc: (id) => ({ set: async data => { writes.push({ id, data }); } }) }),
});
mock("../contexts/AuthContext.tsx", { useAuth: () => ({ user: null }) });
const { POST } = require("../app/api/analytics/funnel/route.ts");
const { LANDING_LAYOUT_SCRIPT, applyLandingLayout, DASHBOARD_LAYOUT_DOC, AC_LAYOUT_DOC, LANDING_LAYOUT_DOC } = require("../lib/landingLayoutTest.ts");
const { beginLandingComparison, trackFunnelStep, trackFunnelSignup } = require("../lib/funnel.ts");
const { LandingLayoutCard } = require("../components/admin/LandingLayoutCard.tsx");

const posts = [];
const ua = "Mozilla/5.0 (iPhone) AppleWebKit/605.1.15 Mobile/15E148";
beforeEach(() => {
  const store = new Map();
  global.localStorage = { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) };
  global.location = new URL("https://www.tigertest.io/pmp-practice-test");
  global.window = { location, matchMedia: () => ({ matches: true }) };
  global.document = { cookie: "" };
  global.CSS = { supports: () => true };
  Object.defineProperty(global, "navigator", { configurable: true, value: { userAgent: ua } });
  auth.currentUser = null;
  auth.authStateReady = async () => {};
  posts.length = writes.length = 0;
  global.fetch = async (url, options) => { posts.push(JSON.parse(options.body)); };
});

test("first paint and client navigation agree, overrides never enroll or replace the saved layout", () => {
  const run = new Function("Math", LANDING_LAYOUT_SCRIPT);
  const marker = document.currentScript = { dataset: { landingLayout: "a" } };
  run({ random: () => 0.51 });
  assert.equal(marker.dataset.landingLayout, "c");
  run({ random: () => 0.02 });
  assert.equal(applyLandingLayout(marker), "d");
  location.search = "?layoutTest=a";
  assert.equal(applyLandingLayout(marker), null);
  assert.equal(marker.dataset.landingLayout, "a");
  location.search = "";
  assert.equal(applyLandingLayout(marker), "d");
  CSS.supports = () => false;
  marker.dataset.landingLayout = "a";
  run();
  assert.equal(applyLandingLayout(marker), null);
  assert.equal(marker.dataset.landingLayout, "a");
});

test("new controls are separate from A/B and old visitors keep their layout and return windows", () => {
  const run = new Function("Math", LANDING_LAYOUT_SCRIPT);
  const marker = document.currentScript = { dataset: {} };
  run({ random: () => 0.1 });
  assert.equal(marker.dataset.landingLayout, "a");
  assert.equal(applyLandingLayout(marker), "start2");
  location.search = "?layoutTest=c";
  run();
  assert.equal(marker.dataset.landingLayout, "c");
  assert.equal(applyLandingLayout(marker), null);
  assert.equal(beginLandingComparison("d", false), undefined);
  location.search = "";
  for (const [group, layout] of [["a_mobile", "a"], ["b_desktop", "b"], ["start_mobile", "a"], ["c_desktop", "c"], ["start2_desktop", "a"], ["d_mobile", "c"]]) {
    localStorage.setItem("tigertest-answer-first-1:seen", JSON.stringify({group, at: Date.now()}));
    run();
    assert.equal(marker.dataset.landingLayout, layout);
    assert.equal(applyLandingLayout(marker), null);
    assert.equal(marker.dataset.landingLayout, layout);
    assert.equal(beginLandingComparison("start2", false), undefined);
  }
  assert.deepEqual(posts, []);
});

test("one eligible browser, first card only and original screen throughout the funnel", () => {
  const record = beginLandingComparison("b", false);
  assert.equal(beginLandingComparison("a", false), undefined);
  record();
  record();
  trackFunnelStep("answered");
  trackFunnelStep("answered");
  window.matchMedia = () => ({ matches: false });
  trackFunnelStep("dashboard");
  trackFunnelSignup();
  assert.deepEqual(posts.map(p => p.step), ["layout_shown", "answered", "dashboard", "signup"]);
  assert.equal(posts[1].card, true);
  assert.ok(posts.every(p => p.layout === "b_mobile"));
});

test("a quick answer is credited after auth settles", async () => {
  const record = beginLandingComparison("a", true);
  record();
  trackFunnelStep("answered");
  assert.equal(posts[0].layout, undefined);
  await Promise.resolve();
  const { cohort, ...shown } = posts[1];
  assert.match(cohort, /^\d{4}-\d{2}-\d{2}$/);
  assert.deepEqual(shown, { step: "layout_shown", layout: "a_mobile", activity: true,
    card: true, answered: true, dashboard: false, returns: true });
  assert.equal(posts.length, 2);
});

test("restoring an account prevents exposure and early answer credit", async () => {
  beginLandingComparison("b", true)();
  auth.currentUser = { email: "example@example.org" };
  await Promise.resolve();
  assert.deepEqual(posts, []);
});

test("a later card cannot claim the original answer and outcomes expire after one day", t => {
  const now = Date.now();
  const record = beginLandingComparison("a", false);
  trackFunnelStep("answered");
  record();
  t.mock.method(Date, "now", () => now + 25 * 3600000);
  trackFunnelStep("dashboard");
  assert.deepEqual(posts.map(p => p.step), ["layout_shown", "answered", "dashboard"]);
  assert.equal(posts[1].layout, "a_mobile");
  assert.equal(posts[1].card, undefined);
  assert.equal(posts[2].layout, undefined);
});

test("exclude declined, QA, crawler, school, internal, previously active and blocked browsers", () => {
  const skip = () => assert.equal(beginLandingComparison("a", false), undefined);
  document.cookie = "tt-consent=denied"; skip(); document.cookie = "";
  location.search = "?layoutTest=b"; skip(); location.search = "";
  navigator.webdriver = true; skip(); navigator.webdriver = false;
  navigator.userAgent = "Googlebot crawler for web search"; skip(); navigator.userAgent = ua;
  location.pathname = "/times-tables"; skip(); location.pathname = "/pmp-practice-test";
  localStorage.setItem("tigertest-classes", "[{}]"); skip(); localStorage.setItem("tigertest-classes", "[]");
  localStorage.setItem("tigertest-internal", "1"); skip(); localStorage.setItem("tigertest-internal", "0");
  localStorage.setItem("tigertest-funnel:answered", "2026-01-01"); skip();
  localStorage.getItem = () => { throw new Error("denied"); }; skip();
  assert.deepEqual(posts, []);
});

test("endpoint keeps only known groups, separate from the normal funnel, and rejects bot counts", async () => {
  const send = (step, layout, agent = ua, cookie = "", card = false) => POST(new NextRequest("https://www.tigertest.io/api/analytics/funnel", {
    method: "POST", headers: { "user-agent": agent, cookie }, body: JSON.stringify({ step, layout, card }),
  }));
  assert.equal((await send("layout_shown", "bad.key")).status, 400);
  await send("layout_shown", "a_mobile", "Googlebot");
  await send("layout_shown", "a_mobile", ua, "tt-consent=denied");
  assert.equal(writes.length, 0);
  await send("layout_shown", "a_mobile");
  await send("answered", "a_mobile", ua, "", true);
  assert.deepEqual(writes.map(w => w.id), [LANDING_LAYOUT_DOC, LANDING_LAYOUT_DOC, "analytics/funnel"]);
  assert.deepEqual(Object.keys(writes[0].data.groups.a_mobile), ["shown"]);
  assert.deepEqual(Object.keys(writes[1].data.groups.a_mobile), ["answered", "card"]);
});

test("the A/D run never mixes with the A/C run", async () => {
  const send = body => POST(new NextRequest("https://www.tigertest.io/api/analytics/funnel", {
    method: "POST", headers: { "user-agent": ua }, body: JSON.stringify(body),
  }));
  for (const arm of ["start", "c", "start2", "d"]) for (const step of ["layout_shown", "layout_completed"]) {
    await send({ step, layout: `${arm}_mobile` });
  }
  for (const write of writes) {
    const [group] = Object.keys(write.data.groups);
    assert.equal(write.id, /^(start2|d)_/.test(group) ? DASHBOARD_LAYOUT_DOC : AC_LAYOUT_DOC);
  }
  assert.equal(writes.length, 8);
  // A layout saved in the first run but never enrolled is drawn again.
  localStorage.setItem("tigertest-question-dashboard-1", "c");
  assert.match(applyLandingLayout({ dataset: {} }), /^(start2|d)$/);
});

test("admin uses a weighted browser denominator and handles empty groups", () => {
  const render = groups => renderToStaticMarkup(React.createElement(LandingLayoutCard, { report: { groups } }));
  assert.doesNotMatch(render({}), /NaN|Infinity/);
  const html = render({ a_mobile: { shown: 90, card: 30 }, a_desktop: { shown: 10, card: 10 }, b_mobile: { shown: 20, card: 14 } });
  assert.match(html, /40 \(40\.0%\)/);
  assert.match(html, /14 \(70\.0%\)/);
  assert.match(html, /\+30\.0 pp/);
});

require("tsx/cjs");
const { test, beforeEach } = require("node:test");
const assert = require("node:assert/strict");
const { NextRequest } = require("next/server");
const { FieldValue } = require("firebase-admin/firestore");
const { LANDING_RETURNS_DOC, isLayoutCohort, layoutCohort, matureReturns } = require("../lib/landingLayoutTest.ts");

function mock(path, exports) {
  const id = require.resolve(path);
  require.cache[id] = { id, filename: id, loaded: true, exports };
}
const auth = { currentUser: null, authStateReady: async () => {} };
const writes = [];
const db = {
  doc: id => ({ id, set: async data => { writes.push({ id, data }); } }),
  batch: () => ({ set: ({ id }, data) => writes.push({ id, data }), commit: async () => {} }),
};
mock("../lib/firebase.ts", { auth });
mock("../lib/firebase-admin.ts", { getAdminDb: () => db, getAdminAuth: () => ({}) });

const { POST: funnel } = require("../app/api/analytics/funnel/route.ts");
const { beginLandingComparison, trackLayoutReturn } = require("../lib/funnel.ts");
const DAY = 24 * 60 * 60 * 1000;
const ua = "Mozilla/5.0 (iPhone) AppleWebKit/605.1.15 Mobile/15E148";
const seen = "tigertest-answer-first-1:seen";
const posts = [];

beforeEach(() => {
  const store = new Map();
  global.localStorage = { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) };
  global.location = new URL("https://www.tigertest.io/cdl-practice-test");
  global.window = { location, matchMedia: () => ({ matches: false }) };
  Object.defineProperty(global, "navigator", { configurable: true, value: { userAgent: ua } });
  global.document = { cookie: "" };
  auth.currentUser = null;
  posts.length = writes.length = 0;
  global.fetch = async (url, options) => {
    posts.push(JSON.parse(options.body));
    return { ok: true, json: async () => ({}) };
  };
});

const send = (body, headers = {}) => funnel(new NextRequest("https://www.tigertest.io/api/analytics/funnel", {
  method: "POST", headers: { "user-agent": ua, ...headers }, body: JSON.stringify(body),
}));

test("an enrolled browser reports each return window once, signed in or not, filed under its first day", async t => {
  const start = Date.parse("2026-12-20T23:30:00Z");
  let now = start;
  t.mock.method(Date, "now", () => now);
  beginLandingComparison("a", false);
  const shown = posts[0];
  assert.equal(shown.cohort, "2026-12-20");
  assert.equal(shown.returns, true);
  await send(shown);
  assert.deepEqual(writes.find(w => w.id === LANDING_RETURNS_DOC).data,
    { days: { "2026-12-20": { a_desktop: { shown: FieldValue.increment(1) } } } });

  now += 2 * 60 * 60 * 1000; // Same session, next UTC day: not a return.
  trackLayoutReturn();
  assert.equal(posts.length, 1);
  now = start + DAY + 1000;
  auth.currentUser = { email: "student@example.org" };
  trackLayoutReturn();
  trackLayoutReturn();
  assert.equal(posts.length, 2);
  assert.deepEqual(posts[1], { step: "layout_return", layout: "a_desktop", cohort: "2026-12-20", back: ["back1", "back3", "back7"] });
  now = start + 5 * DAY;
  trackLayoutReturn();
  assert.equal(posts.length, 2);

  writes.length = 0;
  await send(posts[1]);
  assert.deepEqual(writes[0], { id: LANDING_RETURNS_DOC, data: { days: { "2026-12-20": { a_desktop: {
    back1: FieldValue.increment(1), back3: FieldValue.increment(1), back7: FieldValue.increment(1),
  } } } } });
});

test("later returns count only for the windows still open", t => {
  const start = Date.now();
  let now = start;
  t.mock.method(Date, "now", () => now);
  beginLandingComparison("b", false);
  now = start + 2 * DAY + 1000;
  trackLayoutReturn();
  now = start + 3 * DAY;
  trackLayoutReturn();
  now = start + 8 * DAY;
  trackLayoutReturn();
  assert.deepEqual(posts.slice(1).map(p => p.back), [["back3", "back7"]]);
});

test("a return only after day 3 counts for the week alone", t => {
  const start = Date.now();
  let now = start;
  t.mock.method(Date, "now", () => now);
  beginLandingComparison("b", false);
  now = start + 4 * DAY;
  trackLayoutReturn();
  assert.deepEqual(posts.slice(1).map(p => p.back), [["back7"]]);
});

test("impressions from before return tracking, opt-outs and internal browsers report nothing", t => {
  const at = Date.now() - DAY - 1000;
  localStorage.setItem(seen, JSON.stringify({ group: "b_mobile", at, activity: true }));
  trackLayoutReturn();
  localStorage.setItem(seen, JSON.stringify({ group: "b_mobile", at, activity: true, returns: true }));
  document.cookie = "tt-consent=denied";
  trackLayoutReturn();
  document.cookie = "";
  location.search = "?layoutTest=b";
  trackLayoutReturn();
  assert.equal(posts.length, 0);
  location.search = "";
  trackLayoutReturn();
  assert.equal(posts.length, 1);
});

test("the server rejects bad groups, days and windows, and skips opted-out or old-client posts", async () => {
  const today = layoutCohort(Date.now());
  const ok = { step: "layout_return", layout: "b_mobile", cohort: today, back: ["back7"] };
  assert.equal((await send({ ...ok, layout: "b_mobile.shown" })).status, 400);
  assert.equal((await send({ ...ok, cohort: "2026-02-30" })).status, 400);
  assert.equal((await send({ ...ok, cohort: layoutCohort(Date.now() - 9 * DAY) })).status, 400);
  assert.equal((await send({ ...ok, back: ["shown"] })).status, 400);
  await send(ok, { cookie: "tt-consent=denied" });
  await send(ok, { "user-agent": "Googlebot" });
  assert.equal(writes.length, 0);
  await send({ step: "layout_shown", layout: "a_mobile", activity: true });
  assert.ok(writes.every(w => w.id !== LANDING_RETURNS_DOC));
  await send(ok);
  assert.deepEqual(writes.at(-1).data, { days: { [today]: { b_mobile: { back7: FieldValue.increment(1) } } } });
});

test("cohort days must be real, recent and not in the future", () => {
  const now = Date.parse("2026-12-18T12:00:00Z");
  assert.ok(isLayoutCohort("2026-12-18", now, 1));
  assert.ok(isLayoutCohort("2026-12-19", now, 1)); // A client clock just past midnight.
  assert.ok(!isLayoutCohort("2026-12-20", now, 1));
  assert.ok(isLayoutCohort("2026-12-10", now, 8));
  assert.ok(!isLayoutCohort("2026-12-09", now, 8));
  assert.ok(!isLayoutCohort("2026-13-01", now, 8));
  assert.ok(!isLayoutCohort(20261218, now, 8));
});

test("rates count only cohort days fully past each window", () => {
  const days = {
    "2026-12-01": { a_mobile: { shown: 10, back1: 2, back3: 3, back7: 4 }, b_mobile: { shown: 20, back1: 1, back3: 2, back7: 3 } },
    "2026-12-05": { a_mobile: { shown: 5, back1: 1, back3: 1, back7: 1 } },
    "2026-12-06": { a_mobile: { shown: 7, back1: 3, back3: 3 } },
    "2026-12-07": { a_mobile: { shown: 4, back1: 2 } },
    nonsense: { a_mobile: { shown: 99 } },
  };
  // At Dec 9 00:00: days up to Dec 6 are 2 days past their end, up to Dec 5 are 3, and only Dec 1 is 7.
  const out = matureReturns(days, Date.parse("2026-12-09T00:00:00Z"));
  assert.deepEqual(out.a_mobile, { shown: 26, day1: 22, back1: 6, day3: 15, back3: 4, day7: 10, back7: 4 });
  assert.deepEqual(out.b_mobile, { shown: 20, day1: 20, back1: 1, day3: 20, back3: 2, day7: 20, back7: 3 });
  assert.deepEqual(matureReturns(undefined, Date.now()), {});
});

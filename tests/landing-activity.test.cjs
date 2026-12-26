require("tsx/cjs");
const { test, beforeEach } = require("node:test");
const assert = require("node:assert/strict");
const { NextRequest } = require("next/server");
const { FieldValue } = require("firebase-admin/firestore");
const { ADMIN_EMAILS } = require("../lib/admin.ts");
const { LANDING_LAYOUT_DOC, LANDING_ACTIVITY_DOC, LANDING_RETURNS_DOC, LAYOUT_WINDOW_MS } = require("../lib/landingLayoutTest.ts");

function mock(path, exports) {
  const id = require.resolve(path);
  require.cache[id] = { id, filename: id, loaded: true, exports };
}
const auth = { currentUser: null, authStateReady: async () => {} };
const writes = [];
const db = {
  doc: id => ({ id, set: async data => { writes.push({ id, data }); } }),
  batch: () => ({
    set: ({ id }, data) => writes.push({ id, data }),
    commit: async () => {},
  }),
};
mock("../lib/firebase.ts", { auth });
mock("../lib/firebase-admin.ts", {
  getAdminDb: () => db,
  getAdminAuth: () => ({ verifyIdToken: async () => ({ email: ADMIN_EMAILS[0] }) }),
});
mock("../lib/server/answerRateLimit.ts", { grantAnswers: async (_, __, n) => Math.min(10, n), requestIp: () => "" });
mock("../lib/server/millionth.ts", { advanceMillionth: async () => null });
mock("../lib/enrollment.ts", { getBrowserId: () => null, trackEnrollment: () => {} });

const { POST: funnel } = require("../app/api/analytics/funnel/route.ts");
const { POST: questions } = require("../app/api/analytics/questions/route.ts");
const { beginLandingComparison, layoutActivityExposure, trackLayoutCompletion, trackLayoutReturn } = require("../lib/funnel.ts");
const { DASHBOARD_LAYOUT_DOC } = require("../lib/landingLayoutTest.ts");
let flush;
global.document = { visibilityState: "hidden", addEventListener: (event, cb) => {
  if (event === "visibilitychange") flush = cb;
} };
const { trackQuestionsAnswered } = require("../lib/analytics.ts");
const posts = [];
const ua = "Mozilla/5.0 (iPhone) AppleWebKit/605.1.15 Mobile/15E148";
const seen = "tigertest-answer-first-1:seen";
const tick = () => new Promise(resolve => setImmediate(resolve));

beforeEach(() => {
  const store = new Map();
  global.localStorage = { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) };
  global.location = new URL("https://www.tigertest.io/cdl-practice-test");
  global.window = { location, matchMedia: () => ({ matches: true }) };
  Object.defineProperty(global, "navigator", { configurable: true, value: { userAgent: ua } });
  document.cookie = "";
  auth.currentUser = null;
  posts.length = writes.length = 0;
  global.fetch = async (url, options) => {
    posts.push({ url, ...JSON.parse(options.body) });
    return { ok: true, json: async () => ({}) };
  };
});

function send(handler, body, headers = {}) {
  return handler(new NextRequest("https://www.tigertest.io/api/analytics", {
    method: "POST", headers: { "user-agent": ua, ...headers }, body: JSON.stringify(body),
  }));
}

test("D enrollment, questions, first set and returns use one new document without a dashboard impression", async t => {
  // Start late in UTC so the return crosses two date boundaries in 25 hours.
  const now = Date.parse("2026-12-26T23:30:00Z");
  t.mock.method(Date, "now", () => now);
  beginLandingComparison("d", false)();
  trackQuestionsAnswered(1, "cdl");
  flush();
  await tick();
  window.matchMedia = () => ({ matches: false });
  await trackLayoutCompletion();
  await trackLayoutCompletion();
  // Process enrollment on its own day, before the server's one-day window closes.
  for (const p of posts) await send(p.step ? funnel : questions, { ...p, wal: false });
  Date.now.mock.mockImplementation(() => now + 25 * 3600000);
  trackLayoutReturn();
  assert.deepEqual(posts.map(p => p.step), ["layout_shown", "answered", undefined, "layout_completed", "layout_return"]);
  assert.ok(posts.every(p => p.layout === "d_mobile"));
  assert.deepEqual(Object.keys(posts[3]).sort(), ["layout", "step", "url"]);
  await send(funnel, { ...posts[4], wal: false });
  const fresh = writes.filter(w => w.id === DASHBOARD_LAYOUT_DOC).map(w => w.data);
  const inc = FieldValue.increment(1);
  assert.equal(fresh.length, 5);
  assert.deepEqual(fresh[0].groups.d_mobile, { shown: inc });
  assert.deepEqual(fresh[0].days[posts[0].cohort].d_mobile, { shown: inc });
  assert.deepEqual(fresh[1].groups.d_mobile, { answered: inc, card: inc });
  assert.deepEqual(fresh[2].groups.d_mobile, { questions: inc });
  assert.deepEqual(fresh[3].groups.d_mobile, { completed: inc });
  assert.deepEqual(fresh[4].days[posts[0].cohort].d_mobile, { back1: inc, back3: inc, back7: inc });
  assert.ok(!writes.some(w => [LANDING_LAYOUT_DOC, LANDING_ACTIVITY_DOC, LANDING_RETURNS_DOC].includes(w.id)));
});

test("completion excludes previews, opt-outs, expired windows, and legacy groups", async () => {
  const attempt = (group, at = Date.now()) => {
    localStorage.setItem(seen, JSON.stringify({ group, at, activity: true }));
    return trackLayoutCompletion();
  };
  location.search = "?layoutTest=c";
  await attempt("d_mobile");
  location.search = "";
  document.cookie = "tt-consent=denied";
  await attempt("start2_mobile");
  document.cookie = "";
  await attempt("start2_mobile", Date.now() - LAYOUT_WINDOW_MS);
  await attempt("b_desktop");
  assert.equal(posts.length, 0);
  await attempt("start2_mobile");
  assert.equal(posts[0].layout, "start2_mobile");
  assert.equal((await send(funnel, {step:"layout_completed", layout:"a_mobile"})).status, 400);
  await send(funnel, posts[0], {cookie:"tt-consent=denied"});
  assert.equal(writes.length, 0);
});

test("the original card, later practice and signed-in answers count once, with the original screen", async () => {
  beginLandingComparison("a", false)();
  trackQuestionsAnswered(1, "cdl");
  window.matchMedia = () => ({ matches: false });
  auth.currentUser = { email: "student@example.org", getIdToken: async () => "token" };
  trackQuestionsAnswered(2, "sat");
  trackQuestionsAnswered(4, "cdl", 0); // Four skipped on submit, retained only in site totals.
  flush();
  await tick();
  const [shown, first, batch] = posts;
  assert.equal(first.card, true);
  assert.equal(batch.count, 7);
  assert.equal(batch.layout, "a_mobile");
  assert.equal(batch.layoutQuestions, 3);
  assert.deepEqual(batch.byExam, { cdl: 5, sat: 2 });
  await send(funnel, shown);
  await send(questions, { ...batch, wal: false });
  assert.deepEqual(writes.map(w => w.id), [LANDING_LAYOUT_DOC, LANDING_ACTIVITY_DOC, LANDING_RETURNS_DOC, "analytics/questions", LANDING_ACTIVITY_DOC]);
  assert.deepEqual(writes[1].data.groups.a_mobile, { shown: FieldValue.increment(1) });
  assert.deepEqual(writes[4].data.groups.a_mobile, { questions: FieldValue.increment(3) });
});

test("an answer before auth settles earns volume once, only if a guest was restored", async () => {
  beginLandingComparison("b", true)();
  trackQuestionsAnswered();
  flush();
  await tick();
  const shown = posts.find(p => p.step === "layout_shown");
  assert.equal(shown.answered, true);
  assert.equal(posts.at(-1).layout, "b_mobile");
  assert.equal(posts.at(-1).layoutQuestions, 1);
  await send(funnel, { ...shown, questions: 300 });
  assert.deepEqual(writes[1].data.groups.b_mobile, { shown: FieldValue.increment(1) });
});

test("a restored account cannot earn early answer volume", async () => {
  beginLandingComparison("b", true)();
  trackQuestionsAnswered();
  auth.currentUser = { email: "returning@example.org" };
  flush();
  await tick();
  assert.ok(posts.every(p => !p.layout));
});

test("the 24-hour cutoff applies at answer time, even when a batch straddles it", t => {
  const start = Date.now();
  let now = start;
  t.mock.method(Date, "now", () => now);
  beginLandingComparison("b", false);
  now += LAYOUT_WINDOW_MS - 1;
  trackQuestionsAnswered(2);
  now++;
  trackQuestionsAnswered(3);
  flush();
  assert.equal(layoutActivityExposure(), undefined);
  assert.equal(posts.at(-1).count, 5);
  assert.equal(posts.at(-1).layoutQuestions, 2);
});

test("old impressions, opt-outs, children, classes and preview links earn no activity", () => {
  localStorage.setItem(seen, JSON.stringify({ at: Date.now(), group: "b_mobile" }));
  assert.equal(beginLandingComparison("a", false), undefined);
  assert.equal(layoutActivityExposure(), undefined);
  trackQuestionsAnswered();
  flush();
  assert.equal(posts.at(-1).layout, undefined);
  localStorage.setItem(seen, JSON.stringify({ at: Date.now(), group: "b_mobile", activity: true }));
  location.search = "?layoutTest=b";
  trackQuestionsAnswered();
  location.search = "";
  location.pathname = "/times-tables";
  trackQuestionsAnswered();
  location.pathname = "/cdl/dashboard";
  localStorage.setItem("tigertest-classes", "[{}]");
  trackQuestionsAnswered();
  localStorage.setItem("tigertest-classes", "[]");
  flush();
  assert.equal(posts.at(-1).layout, undefined);
  trackQuestionsAnswered();
  document.cookie = "tt-consent=denied";
  flush();
  assert.equal(posts.at(-1).layout, undefined);
  assert.equal(layoutActivityExposure(), undefined);
});

test("answer grants also cap the comparison, and blocked requests never add activity", async () => {
  const body = { layout: "b_desktop", count: 20, layoutQuestions: 50, wal: false };
  await send(questions, body);
  await send(questions, body, { cookie: "tt-consent=denied" });
  await send(questions, body, { authorization: "Bearer internal" });
  await send(questions, body, { "user-agent": "Googlebot" });
  await send(questions, { ...body, layout: "a_mobile.questions" });
  await send(questions, { ...body, layoutQuestions: -1 });
  const activity = writes.filter(w => w.id === LANDING_ACTIVITY_DOC);
  assert.equal(activity.length, 1);
  assert.deepEqual(activity[0].data.groups.b_desktop, { questions: FieldValue.increment(10) });
});

test("the admin report keeps the two start times and exposes only aggregated outcomes", async () => {
  const { LANDING_PREMIUM_TEST, LANDING_CHECKOUTS } = require("../lib/server/landingPremium.ts");
  const at = Date.now() - 60000;
  let reads = 0;
  const ref = require("../lib/firebase-admin.ts");
  ref.getAdminAuth = () => ({
    verifyIdToken: async token => ({ email: token === "admin" ? ADMIN_EMAILS[0] : "guest@example.org" }),
    listUsers: async () => ({ users: [] }),
  });
  ref.getAdminDb = () => ({
    doc: key => ({ get: async () => {
      reads++;
      const activity = key === LANDING_ACTIVITY_DOC;
      if (key === DASHBOARD_LAYOUT_DOC) return {
        createTime: { toDate: () => new Date(at) },
        data: () => ({ groups: { d_mobile: { shown: 3, completed: 2, questions: 9 } } }),
      };
      if (key === LANDING_RETURNS_DOC) return {
        createTime: { toDate: () => new Date(at) },
        data: () => ({ days: { "2026-01-01": { b_mobile: { shown: 4, back1: 1, back3: 1, back7: 2 } } } }),
      };
      return {
        createTime: { toDate: () => new Date(activity ? at : at - LAYOUT_WINDOW_MS) },
        data: () => ({ groups: { b_mobile: activity ? { shown: 5, questions: 9 } : { shown: 15, card: 7 } } }),
      };
    } }),
    collection: name => {
      if (name === "adminCache") return { doc: () => ({
        get: async () => ({ get: () => undefined }), set: async () => {},
      }) };
      if (name === LANDING_CHECKOUTS) return { doc: id => ({ id }) };
      assert.equal(name, "payments");
      return { where: (field, op, test) => {
        assert.deepEqual([field, op, test], ["landingTest", "==", LANDING_PREMIUM_TEST]);
        return { select: () => ({ get: async () => ({ docs: [{ data: () => ({
          status: "succeeded", amount: 500, userId: "private-user", email: "buyer@example.org",
          landingCheckoutId: "cs_private", landingPaidAt: new Date(at + 1000).toISOString(),
        }) }] }) }) };
      } };
    },
    getAll: async (...refs) => refs.map(({ id }) => ({
      id, data: () => ({ group: "b_mobile", id: "private-hash", at }),
    })),
  });
  const { GET } = require("../app/api/admin/landing-layout/route.ts");
  const read = token => GET(new NextRequest("https://www.tigertest.io/api/admin/landing-layout", {
    headers: token ? { authorization: "Bearer " + token } : {},
  }));
  assert.equal((await read()).status, 401);
  assert.equal((await read("guest")).status, 403);
  assert.equal(reads, 0);
  const response = await read("admin");
  assert.equal(response.status, 200);
  const report = await response.json();
  assert.equal(report.since, new Date(at - LAYOUT_WINDOW_MS).toISOString());
  assert.equal(report.activity.since, new Date(at).toISOString());
  assert.deepEqual(report.groups.b_mobile, { shown: 15, card: 7 });
  assert.equal(report.current.groups.d_mobile.completed, 2);
  assert.deepEqual(report.current.activity.groups.d_mobile, { shown: 3, questions: 9, premium: 0 });
  assert.equal(report.current.groups.b_mobile, undefined);
  assert.equal(report.activity.groups.d_mobile, undefined);
  assert.deepEqual(report.activity.groups.b_mobile, { shown: 5, questions: 9, premium: 1 });
  assert.deepEqual(report.returns.groups.b_mobile, { shown: 4, day1: 4, back1: 1, day3: 4, back3: 1, day7: 4, back7: 2 });
  assert.doesNotMatch(JSON.stringify(report), /private|buyer@/);
  assert.equal((await read("admin")).headers.get("x-cache"), "HIT");
  assert.equal((await read("guest")).status, 403);
  assert.equal(reads, 4);
});

test("real practice stores count the landing tap and later answers once across changes, skips and submit", () => {
  window.addEventListener = document.addEventListener = () => {};
  const { useStore } = require("../store/useStore.ts");
  const { useV2Store } = require("../store/useV2Store.ts");
  const v1 = useStore.getState();
  const v2 = useV2Store.getState();
  beginLandingComparison("a", false)();
  const items = require("../data/questions.json").slice(0, 4);
  v1.answerTrainingSetQuestion(1, items[0].questionId, true);
  v1.startTest(1, items);
  v1.setAnswer(1, 0, "A");
  v1.setAnswer(1, 0, "B");
  v1.completeTest(1, 0, items, { 0: "B", 1: "C" });
  v2.answerDrill("sat:math", "demo", true);
  const session = { key: "sat:test", examId: "sat", stages: [{ answers: { first: "A", second: "" } }] };
  v2.putSession(session);
  v2.putSession(session);
  v2.addResult({ ...session, items: [{ answer: "A" }, { answer: "" }] });
  flush();
  assert.equal(posts.at(-1).count, 7);
  assert.equal(posts.at(-1).layoutQuestions, 5);
  assert.equal(posts.filter(p => p.card === true).length, 1);
});

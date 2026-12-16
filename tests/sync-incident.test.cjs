require("tsx/cjs");
const test = require("node:test");
const assert = require("node:assert/strict");
const { syncErrorAccount } = require("../lib/syncErrorsAdmin.ts");

const uid = "sample-student";
const user = { uid, getIdToken: async () => "sample-token" };
const auth = { currentUser: user };
const settle = () => new Promise(resolve => setImmediate(resolve));
function mockModule(path, exports) {
  const id = require.resolve(path);
  require.cache[id] = { id, filename: id, loaded: true, exports };
}

// Use the real reporter, route and ID check with only the Firebase calls mocked.
const remove = Symbol("remove");
mockModule("firebase-admin/firestore", { FieldValue: { increment: by => ({ by }), delete: () => remove } });
function merge(target, fields) {
  for (const [name, value] of Object.entries(fields)) {
    if (value === remove) delete target[name];
    else if (value?.by) target[name] = (target[name] || 0) + value.by;
    else if (value && typeof value === "object") merge(target[name] ??= {}, value);
    else target[name] = value;
  }
}
const docs = new Map();
const db = {
  collection: name => ({ doc(id) {
    const key = name + "/" + id;
    return {
      get: async () => ({ exists: docs.has(key), data: () => docs.get(key) }),
      set: async (patch, options) => {
        if (!options?.merge || !docs.has(key)) docs.set(key, {});
        merge(docs.get(key), patch);
      },
      update: patch => {
        for (const [path, value] of Object.entries(patch)) {
          const parts = path.split(".");
          const field = parts.pop();
          parts.reduce((row, part) => row[part], docs.get(key))[field] = value;
        }
      },
    };
  } }),
  runTransaction: fn => fn({ get: ref => ref.get(), update: (ref, patch) => ref.update(patch) }),
};
mockModule("../lib/firebase-admin.ts", {
  getAdminDb: () => db,
  getAdminAuth: () => ({ verifyIdToken: async token => ({ uid: token === "sample-token" ? uid : "other-account" }) }),
});
mockModule("../lib/firebase.ts", { auth });
mockModule("../lib/internal.ts", { isTestBrowser: () => false });
const { POST } = require("../app/api/sync-error/route.ts");
const dispatch = (url, options) => POST(new Request("https://example.org" + url, {
  ...options, headers: { "User-Agent": "Mozilla/5.0 (iPhone) AppleWebKit/605.1.15", ...options.headers },
}));
const post = (body, token) => dispatch("/api/sync-error", {
  method: "POST", body: JSON.stringify({ uid, ...body }),
  headers: token ? { Authorization: "Bearer " + token } : {},
});
const tally = () => docs.get("syncErrors/" + uid);
const reporter = () => {
  delete require.cache[require.resolve("../lib/syncErrorReport.ts")];
  return require("../lib/syncErrorReport.ts");
};

test.beforeEach(t => {
  docs.clear();
  docs.set("users/" + uid, {});
  auth.currentUser = user;
  t.mock.method(console, "warn", () => {});
  const store = new Map();
  global.window = { location: { pathname: "/practice" } };
  Object.defineProperty(global, "localStorage", { configurable: true, value: {
    getItem: key => store.get(key) ?? null,
    setItem: (key, value) => store.set(key, value),
    removeItem: key => store.delete(key),
  } });
});

test("a later successful load resolves just the load, without changing any failure counts or details", async t => {
  const fetch = t.mock.method(global, "fetch", dispatch);
  const { reportSyncError, reportSyncRecovery } = reporter();
  reportSyncRecovery("load", uid);
  await settle();
  assert.equal(fetch.mock.callCount(), 0);
  reportSyncError("save", uid, new Error("Conflict"));
  reportSyncError("load", uid, new Error("Timeout"));
  await settle();
  const expected = structuredClone(tally());
  assert.deepEqual([expected.total, expected.load, expected.save], [2, 1, 1]);
  assert.equal(expected.byKind.load.recoveredAt, null);
  assert.equal(expected.byKind.save.recoveredAt, null);

  // Reload the module to check the saved marker works on a new page.
  const nextPage = reporter();
  nextPage.reportSyncRecovery("load", uid);
  nextPage.reportSyncRecovery("load", uid);
  await settle();
  const at = tally().byKind.load.recoveredAt;
  assert.ok(Number.isFinite(Date.parse(at)));
  expected.byKind.load.recoveredAt = at;
  assert.deepEqual(tally(), expected);
  assert.deepEqual(syncErrorAccount(uid, tally()).issues.map(i => i.status), ["Recovered", "Unresolved"]);
  nextPage.reportSyncRecovery("load", uid);
  await settle();
  assert.equal(fetch.mock.callCount(), 3);
});

test("delayed failure and recovery responses cannot lose a newer error or race its recovery", async t => {
  let unblock, finishRecovery;
  const delayedError = new Promise(resolve => { unblock = resolve; });
  const delayedRecovery = new Promise(resolve => { finishRecovery = resolve; });
  let requests = 0;
  t.mock.method(global, "fetch", async (url, options) => {
    const n = ++requests;
    if (n === 1) await delayedError;
    const result = await dispatch(url, options);
    if (n === 2) await delayedRecovery;
    return result;
  });
  const { reportSyncError, reportSyncRecovery } = reporter();
  reportSyncError("save", uid, new Error("First"));
  reportSyncRecovery("save", uid);
  await settle();
  assert.equal(requests, 1);
  unblock();
  await settle();
  const prior = tally().byKind.save.incidentId;
  assert.ok(tally().byKind.save.recoveredAt);
  reportSyncError("save", uid, new Error("Second"));
  finishRecovery();
  await settle();
  assert.notEqual(tally().byKind.save.incidentId, prior);
  assert.equal(tally().byKind.save.recoveredAt, null);
  await post({ kind: "save", incidentId: prior, recovered: true }, "sample-token");
  assert.equal(tally().byKind.save.recoveredAt, null);
  reportSyncRecovery("save", uid);
  await settle();
  assert.ok(tally().byKind.save.recoveredAt);
  assert.equal(tally().save, 2);
  assert.equal(tally().lastMessage, "Second");
});

test("recovery needs the matching account, operation and incident, and never creates a tally", async t => {
  const fetch = t.mock.method(global, "fetch", dispatch);
  const { reportSyncError, reportSyncRecovery } = reporter();
  const incidentId = crypto.randomUUID();
  const recovery = { kind: "load", recovered: true, incidentId };
  await post(recovery, "sample-token");
  assert.equal(tally(), undefined);
  reportSyncError("load", uid, new Error("Timeout"));
  await settle();
  recovery.incidentId = tally().byKind.load.incidentId;
  auth.currentUser = { ...user, uid: "other-account" };
  reportSyncRecovery("load", uid);
  await settle();
  assert.equal(fetch.mock.callCount(), 1);
  assert.equal((await post(recovery)).status, 401);
  assert.equal((await post(recovery, "other-token")).status, 403);
  assert.equal((await post({ ...recovery, incidentId: null }, "sample-token")).status, 400);
  await post({ ...recovery, kind: "save" }, "sample-token");
  assert.equal(tally().byKind.load.recoveredAt, null);
  await post(recovery, "sample-token");
  const recovered = structuredClone(tally());
  assert.ok(recovered.byKind.load.recoveredAt);
  await post(recovery, "sample-token");
  assert.deepEqual(tally(), recovered);

  // A subsequent failure from an older client has no recovery signal.
  await post({ kind: "load", message: "Legacy" });
  await post(recovery, "sample-token");
  assert.equal(syncErrorAccount(uid, tally()).issues[0].status, "Unknown");
  assert.equal(tally().load, 2);
});

for (const mode of ["storage disabled", "storage full"]) {
  test(mode + " still allows a same-page recovery, including retry after a failed report", async t => {
    const blocked = () => { throw new Error(mode); };
    localStorage.setItem = blocked;
    if (mode === "storage disabled") localStorage.getItem = localStorage.removeItem = blocked;
    const { reportSyncError, reportSyncRecovery } = reporter();
    const fetch = t.mock.method(global, "fetch", dispatch);
    fetch.mock.mockImplementationOnce(async () => new Response(null, { status: 503 }), 1);
    reportSyncError("save", uid, new Error("Conflict"));
    reportSyncRecovery("save", uid);
    await settle();
    assert.equal(tally().byKind.save.recoveredAt, null);
    reportSyncRecovery("save", uid);
    await settle();
    assert.ok(tally().byKind.save.recoveredAt);
    reportSyncRecovery("save", uid);
    await settle();
    assert.equal(fetch.mock.callCount(), 3);
  });
}

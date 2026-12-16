require("tsx/cjs");
const test = require("node:test");
const assert = require("node:assert/strict");
const { syncErrorAccount, syncErrorRows } = require("../lib/syncErrorsAdmin.ts");

const first = "2026-01-01T10:00:00.000Z";
const second = "2026-01-01T11:00:00.000Z";
const third = "2026-01-01T12:00:00.000Z";
const mixed = {
  total: 5, load: 3, save: 2, lastKind: "load", lastAt: second, days: { "2026-01-01": 5 },
  byKind: {
    save: { at: first, code: "aborted", message: "Write conflict", path: "/test", recoveredAt: null },
    load: { at: second, message: "Read timeout", path: "/practice", recoveredAt: third, incidentId: "private-marker", docBytes: 9100 },
  },
};
const legacy = {
  load: 2, save: 1, lastAt: third, lastKind: "save", lastMessage: "Older write", lastPath: "/test",
};

test("status is per operation, with unresolved first and newest failures first within that group", () => {
  const account = syncErrorAccount("mixed", mixed);
  const rows = syncErrorRows([
    account,
    syncErrorAccount("recent", { load: 1, byKind: { load: { at: third, recoveredAt: null } } }),
  ]);
  assert.deepEqual(rows.map(row => [row.account.uid, row.kind, row.status, row.recoveredAt]), [
    ["recent", "load", "Unresolved", null],
    ["mixed", "save", "Unresolved", null],
    ["mixed", "load", "Recovered", third],
  ]);
  assert.equal(account.total, 5);
  assert.equal(account.issues.find(i => i.kind === "load").docBytes, 9100);
  assert.equal(account.issues.find(i => i.kind === "save").docBytes, null);
  assert.deepEqual(account.days, mixed.days);
  assert.doesNotMatch(JSON.stringify(account), /private-marker/);
});

test("untracked errors stay unknown, and legacy details only apply to the recorded operation", () => {
  const { issues } = syncErrorAccount("legacy", legacy);
  assert.deepEqual(issues.map(i => [i.kind, i.status, i.at, i.message, i.path]), [
    ["load", "Unknown", "", "", ""],
    ["save", "Unknown", third, "Older write", "/test"],
  ]);
  const oldClient = syncErrorAccount("older", { load: 1, byKind: { load: { at: first, code: "Error" } } });
  assert.equal(oldClient.issues[0].status, "Unknown");
});

function mockModule(filename, exports) {
  const id = require.resolve(filename);
  require.cache[id] = { id, filename: id, loaded: true, exports };
}

test("Ops filters internal accounts and refreshes the cached report behind the admin gate", async () => {
  const { NextRequest } = require("next/server");
  const { ADMIN_EMAILS } = require("../lib/admin.ts");
  let reads = 0;
  mockModule("../lib/firebase-admin.ts", {
    getAdminAuth: () => ({
      verifyIdToken: async () => ({ email: ADMIN_EMAILS[0] }),
      listUsers: async () => ({ users: [{ uid: "staff", email: ADMIN_EMAILS[0] }] }),
    }),
    getAdminDb: () => ({
      collection(name) {
        if (name === "adminCache") return { doc: () => ({ get: async () => ({ get() {} }), set: async () => {} }) };
        assert.equal(name, "syncErrors");
        reads++;
        return { get: async () => ({ docs: [{ id: "staff", data: () => legacy }, { id: "mixed", data: () => mixed }] }) };
      },
    }),
  });
  const { GET } = require("../app/api/admin/sync-errors/route.ts");
  const url = "https://example.org/api/admin/sync-errors";
  const headers = { authorization: "Bearer admin" };
  assert.equal((await GET(new NextRequest(url))).status, 401);
  assert.equal(reads, 0);
  const report = await (await GET(new NextRequest(url, { headers }))).json();
  assert.equal(report.internalAccounts, 1);
  assert.deepEqual(report.accounts, [syncErrorAccount("mixed", mixed)]);
  assert.equal((await GET(new NextRequest(url, { headers }))).headers.get("x-cache"), "HIT");
  await GET(new NextRequest(url + "?refresh=true", { headers }));
  assert.equal(reads, 2);
});

test("the card counts latest errors separately from affected accounts and renders the recovery time", () => {
  const React = require("react");
  const { renderToStaticMarkup } = require("react-dom/server");
  global.React = React;
  mockModule("../contexts/AuthContext.tsx", { useAuth: () => ({ user: null }) });
  const parts = "../components/admin/AdminTabParts.tsx";
  const accounts = [syncErrorAccount("mixed", mixed), syncErrorAccount("legacy", legacy)];
  mockModule(parts, {
    ...require(parts),
    useAdminFetch: () => ({ data: { accounts, internalAccounts: 0 } }),
  });
  const { SyncErrorsCard } = require("../components/admin/SyncErrorsCard.tsx");
  const html = renderToStaticMarkup(React.createElement(SyncErrorsCard)).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  assert.match(html, /All time 2/);
  assert.match(html, /All 4 Unresolved 1 Recovered 1 Unknown 2/);
  assert.match(html, /Unresolved Save \(2\) Failed 2026-01-01 10:00:00 mixed aborted · Write conflict/);
  assert.match(html, /Recovered Load \(3\) Failed 2026-01-01 11:00:00 Recovered 2026-01-01 12:00:00/);
});

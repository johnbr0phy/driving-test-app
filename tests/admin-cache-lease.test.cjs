require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');

// A fake Firestore holding adminCache docs in a Map, enough for claimRebuild.
const docs = new Map();
const fakeDb = {
  collection: () => ({
    doc: (id) => ({
      id,
      get: async () => ({ get: (f) => docs.get(id)?.[f] }),
      set: async (data) => docs.set(id, { ...data }),
    }),
  }),
  runTransaction: async (fn) =>
    fn({
      getAll: async (ref, options) => {
        assert.deepEqual(options.fieldMask, ['at', 'rebuildingAt']);
        return [{ get: (f) => docs.get(ref.id)?.[f] }];
      },
      set: (ref, data, opts) => docs.set(ref.id, opts?.merge ? { ...docs.get(ref.id), ...data } : { ...data }),
    }),
};
const fbPath = require.resolve('../lib/firebase-admin.ts');
require.cache[fbPath] = { id: fbPath, filename: fbPath, loaded: true, exports: { getAdminDb: () => fakeDb } };

const { claimRebuild, REBUILD_LEASE_MS } = require('../lib/server/adminCache.ts');

test('only one STALE rebuild per key runs across instances until the lease ends', async () => {
  docs.clear();
  docs.set('metrics', { at: 1, gz: 'x' });
  const t0 = 1_000_000;
  assert.equal(await claimRebuild('metrics', t0), true);
  // A poll 4 s later on another instance must not start a second scan.
  assert.equal(await claimRebuild('metrics', t0 + 4_000), false);
  // The claim keeps the cached payload.
  assert.equal(docs.get('metrics').gz, 'x');
  // A crashed rebuild's claim expires.
  assert.equal(await claimRebuild('metrics', t0 + REBUILD_LEASE_MS + 1), true);
});

test('a delayed poll skips the scan when another worker already replaced its stale report', async () => {
  docs.clear();
  docs.set('metrics', { at: 6000, gz: 'new' });
  assert.equal(await claimRebuild('metrics', 7000, 1000), false);
  assert.equal(docs.get('metrics').rebuildingAt, undefined);
  assert.equal(await claimRebuild('metrics', 9000000, 6000), true);
});

test('a stored rebuild releases the claim', async () => {
  docs.clear();
  assert.equal(await claimRebuild('users', 5_000), true);
  // writeStore replaces the doc without rebuildingAt.
  docs.set('users', { at: 6_000, gz: 'y', bytes: 1 });
  assert.equal(await claimRebuild('users', 7_000), true);
});

test('Firestore errors fail open so the numbers still refresh', async () => {
  const saved = fakeDb.runTransaction;
  fakeDb.runTransaction = async () => {
    throw new Error('unavailable');
  };
  const err = console.error;
  console.error = () => {};
  try {
    assert.equal(await claimRebuild('searches', 1), true);
  } finally {
    fakeDb.runTransaction = saved;
    console.error = err;
  }
});

test('reopening an account report after ten minutes reuses the result, and Refresh still rebuilds', async (t) => {
  const { ACCOUNT_REPORT_TTL_MS, cachedAdminPayload } = require('../lib/server/adminCache.ts');
  let now = 1_000_000;
  t.mock.method(Date, 'now', () => now);
  let scans = 0;
  const options = {
    key: 'account-report', ttlMs: ACCOUNT_REPORT_TTL_MS, staleMs: 86400000,
    refresh: false, build: async () => ++scans,
  };
  await cachedAdminPayload(options);
  now += 10 * 60000;
  assert.equal((await cachedAdminPayload(options)).cache, 'HIT');
  assert.equal(scans, 1);
  assert.equal((await cachedAdminPayload({ ...options, refresh: true })).payload, 2);
});

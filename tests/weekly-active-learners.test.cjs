require('tsx/cjs');
const test = require('node:test');
const assert = require('node:assert/strict');
const Module = require('node:module');

let rebuildWeeklyActiveLearners;
const load = Module._load;
try {
  Module._load = function (request, ...args) {
    if (request === '@/lib/server/internalUsers') return { getInternalUids: async () => new Set(['staff']) };
    return load.call(this, request, ...args);
  };
  ({ rebuildWeeklyActiveLearners } = require('../lib/server/weeklyActiveLearners.ts'));
} finally {
  Module._load = load;
}

async function rebuild(asOf) {
  const scans = [];
  const db = {
    collection(name) {
      if (name === 'learnerDays') return { doc: (day) => day };
      scans.push(name);
      const docs = name === 'users'
        ? ['legacy', 'staff'].map((id) => ({ id, get: () => ['2026-10-20'] }))
        : [{ id: 'browser1', get: () => 'learner' }];
      return {
        select() { return this; },
        orderBy() { return this; },
        limit() { return this; },
        get: async () => ({ docs, size: docs.length }),
      };
    },
    getAll: async (...days) => days.map((id) => ({
      id,
      exists: id === '2026-10-21',
      data: () => ({ users: ['learner', 'staff'], guests: ['browser1', 'browser2'] }),
    })),
    doc: () => ({ set: async () => {} }),
  };
  const rollup = await rebuildWeeklyActiveLearners(db, new Date(asOf));
  return { scans, oldest: rollup.weeks[0] };
}

test('weekly learners skip the users scan as soon as all 56 days have guest tracking', async () => {
  const { scans, oldest } = await rebuild('2026-12-15T00:00:00Z');
  assert.deepEqual(scans, ['learnerLinks']);
  assert.equal(oldest.startDate, '2026-10-21');
  assert.equal(oldest.signedIn, 1);
  assert.equal(oldest.guests, 1);
});

test('a historical rebuild still counts activeDates on the last day before guest tracking', async () => {
  const { scans, oldest } = await rebuild('2026-12-14T23:59:59Z');
  assert.deepEqual(scans, ['users', 'learnerLinks']);
  assert.equal(oldest.startDate, '2026-10-20');
  assert.equal(oldest.signedIn, 2);
  assert.equal(oldest.guests, 1);
});

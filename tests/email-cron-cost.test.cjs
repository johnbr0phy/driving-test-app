require('tsx/cjs');
const { test, mock } = require('node:test');
const assert = require('node:assert/strict');

// Run the handlers offline. Track the Auth list and the separate percentile
// scan as well as the shared query so a paused campaign cannot do any of them.
function stub(path, exports) {
  const id = require.resolve(path);
  require.cache[id] = { id, filename: id, loaded: true, exports };
}
const stats = mock.fn(async () => ({ docs: [] }));
const getAll = mock.fn();
const listUsers = mock.fn();
const welcome = mock.fn(async () => ({ ok: true }));
stub('../lib/firebase-admin.ts', {
  getAdminAuth: () => ({ listUsers }),
  getAdminDb: () => ({
    collection: () => ({ select: () => ({ get: stats }), doc: id => ({ id }) }),
    getAll,
  }),
});
stub('../lib/server/classBanksAll.ts', {});
stub('../lib/server/purchaseReceipt.ts', { retryUnsentReceipts: async () => ({}) });
stub('../lib/server/welcomeEmail.ts', {
  WELCOME_KEY: 'welcome', WELCOME_MAX_AGE_MS: 86400000, sendWelcomeEmail: welcome,
});
const auth = mock.fn(async () => new Map());
const audience = mock.fn(async () => []);
const dispatch = mock.fn(async () => ({ attempted: 0 }));
stub('../lib/cron-email.ts', {
  ...require('../lib/cron-email.ts'),
  buildAuthMap: auth, getEligibleUsers: audience, processBatch: dispatch,
});
process.env.CRON_SECRET = 'test-only';
const request = (query = '', authorized = true) => ({
  headers: new Headers(authorized ? { authorization: 'Bearer test-only' } : {}),
  nextUrl: new URL('https://example.org/' + query),
});

for (const [name, flag] of [
  ['new-tests', 'NEW_TESTS_CAMPAIGN'],
  ['exit-question', 'EXIT_QUESTION_CAMPAIGN'],
  ['top-prepper', 'TOP_PREPPER_CAMPAIGN'],
]) {
  test(name + ' skips paused scans, previews on demand and only dispatches when live', async () => {
    delete process.env[flag];
    const { GET } = require('../app/api/cron/' + name + '/route.ts');
    const calls = [auth, audience, stats, dispatch];
    for (const fn of calls) fn.mock.resetCalls();
    assert.equal((await GET(request('?dry=1', false))).status, 401);
    assert.deepEqual(await (await GET(request())).json(), { paused: true });
    assert.deepEqual(calls.map(fn => fn.mock.callCount()), [0, 0, 0, 0]);

    for (const mode of ['paused', 'send']) {
      process.env[flag] = mode;
      const preview = await (await GET(request('?dry=1'))).json();
      assert.equal(preview.eligible, 0);
      assert.equal(preview.paused, true);
      assert.equal(dispatch.mock.callCount(), 0);
    }
    assert.equal((await GET(request())).status, 200);
    assert.deepEqual(calls.map(fn => fn.mock.callCount()), [3, 3, name === 'top-prepper' ? 3 : 0, 1]);
  });
}

test('hourly welcome check fetches only the four eligibility fields and sends only missing welcomes', async () => {
  const { GET } = require('../app/api/cron/welcome-backstop/route.ts');
  const accounts = {
    sent: { emailConsent: true, emailsSent: ['welcome'] },
    optedOut: { emailConsent: true, unsubscribed: true },
    missingConsent: {},
    teacher: { signupOrigin: { teacher: true } },
    learner: { emailConsent: true },
  };
  const metadata = { creationTime: new Date(Date.now() - 3600000).toISOString() };
  listUsers.mock.mockImplementation(async () => ({
    users: Object.keys(accounts).map(uid => ({ uid, email: uid + '@example.org', metadata })),
  }));
  getAll.mock.mockImplementation(async (...args) => {
    const options = args.pop();
    assert.deepEqual(options.fieldMask.sort(), ['emailConsent', 'emailsSent', 'signupOrigin.teacher', 'unsubscribed']);
    return args.map(({ id }) => ({ id, data: () => accounts[id] }));
  });
  assert.equal((await GET(request())).status, 200);
  assert.deepEqual(welcome.mock.calls.map(c => c.arguments[0]), ['teacher', 'learner']);
});

test('paywall campaigns avoid full histories for missing, expired and already treated events', async () => {
  const u = { emailsSent: [], language: 'en' };
  const event = hours => ({ paywallHits: { stats: { lastAt: new Date(Date.now() - hours * 3600000).toISOString() } } });
  const filterFor = async name => {
    const { GET } = require('../app/api/cron/' + name + '/route.ts');
    audience.mock.resetCalls();
    assert.equal((await GET(request('?dry=1'))).status, 200);
    return audience.mock.calls[0].arguments[3];
  };
  const followUp = await filterFor('paywall-abandon');
  assert.deepEqual(followUp.fields, ['paywallHits']);
  assert.equal(followUp.matches(u, {}), false);
  assert.equal(followUp.matches(u, event(0.5)), false);
  assert.equal(followUp.matches(u, event(2)), true);
  assert.equal(followUp.matches(u, event(37)), false);
  const prepper = await filterFor('top-prepper');
  assert.deepEqual(prepper.fields, ['paywallHits', 'topPrepper']);
  assert.equal(prepper.matches(u, {}), false);
  assert.equal(prepper.matches(u, event(48)), true);
  assert.equal(prepper.matches(u, event(15 * 24)), false);
  assert.equal(prepper.matches(u, { ...event(48), topPrepper: { group: 'holdout' } }), false);
});

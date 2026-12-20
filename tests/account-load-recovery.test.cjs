require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const Module = require('node:module');
const React = require('react');
const { createT } = require('../i18n/index.ts');
global.React = React;

let read;
class MainTimestamp { constructor(seconds, nanoseconds) { this.seconds = seconds; this.nanoseconds = nanoseconds; } }
let authState;
// Firebase auth as the store sees it; only the quiet-retry tests sign anyone in.
const firebaseMock = { db: {}, auth: undefined };
let buttonBusy = false;
let writes = 0;
let useStore;
const originalLoad = Module._load;
let AccountLoadBoundary, AccountLoadNotice, AccountLoadRetry, ProgressSyncConflictNotice;
try {
  Module._load = function(request, parent, ...rest) {
    if (request === 'firebase/firestore' || request === 'firebase/firestore/lite') return {
      doc: (_db, ...parts) => parts.join('/'),
      Timestamp: MainTimestamp,
      getDoc: (ref) => read(ref),
      updateDoc: async () => { writes++; },
      runTransaction: async () => { writes++; },
    };
    if (request === '@/lib/firebase') return firebaseMock;
    return originalLoad.call(this, request, parent, ...rest);
  };
  ({ useStore } = require('../store/useStore.ts'));
  const loadStoreDependencies = Module._load;
  Module._load = function(request, parent, ...rest) {
    if (request === 'react') return {
      ...React,
      useState: () => [buttonBusy, (value) => { buttonBusy = value; }],
      useSyncExternalStore: (_subscribe, getSnapshot) => getSnapshot(),
    };
    if (request === '@/contexts/AuthContext') return { useAuth: () => authState };
    if (request === '@/contexts/LanguageContext') return { useTranslation: () => ({ language: 'en', t: createT('en') }) };
    if (request === '@/store/useStore') return {
      useStore: Object.assign((select) => select(useStore.getState()), { getState: useStore.getState }),
    };
    return loadStoreDependencies.call(this, request, parent, ...rest);
  };
  ({ AccountLoadBoundary, AccountLoadNotice } = require('../components/AccountLoadBoundary.tsx'));
  ({ AccountLoadRetry } = require('../components/AccountLoadRetry.tsx'));
  ({ ProgressSyncConflictNotice } = require('../components/ProgressSyncConflictNotice.tsx'));
} finally { Module._load = originalLoad; }

const { ACCOUNT_LOAD_TIMEOUT_MS, ACCOUNT_LOAD_RETRY_TIMEOUT_MS, QUIET_RETRY_DELAY_MS, QUIET_RETRY_TIMEOUT_MS } = require('../lib/accountLoad.ts');
const guard = require('../lib/mcpProgressGuard.ts');
const snapshot = (count) => ({
  exists: () => true,
  data: () => ({ training: { correctCount: count }, mcpProgressRevisions: { catalog: 1 } }),
});
const button = (element) => React.Children.toArray(element.props.children).find((child) => child.type === 'button');
const boundary = () => AccountLoadBoundary({ children: 'practice page' });
const buttons = (element) => React.Children.toArray(element?.props?.children).flatMap((child) =>
  child?.type === 'button' ? [child] : child?.props ? buttons(child) : []);
// The page always renders; a failed account load adds a notice beside it.
const page = () => boundary().props.children[0];
const notice = () => boundary().props.children[1];
const tryAgain = () => buttons(AccountLoadNotice(notice().props))[0];
const signOutButton = () => buttons(AccountLoadNotice(notice().props))[1];
const settle = () => new Promise((resolve) => setImmediate(resolve));

function setup(t, uid) {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  t.mock.method(console, 'error', () => {});
  t.mock.method(console, 'warn', () => {});
  firebaseMock.auth = undefined;
  useStore.setState({
    userId: uid, isGuest: false, loadedUid: null, firestoreLoaded: false, loadRetrying: false,
    primaryExam: null, region: null, training: { ...useStore.getState().training, correctCount: 7 },
  });
  authState = { user: { uid }, loading: true };
  buttonBusy = false;
  writes = 0;
}

test('a stalled initial read settles, preserves local progress and cannot authorize saves', async (t) => {
  setup(t, 'stalled-load');
  read = () => new Promise(() => {});
  const loading = useStore.getState().loadUserData(authState.user.uid);
  t.mock.timers.tick(ACCOUNT_LOAD_TIMEOUT_MS - 1);
  await settle();
  assert.equal(useStore.getState().firestoreLoaded, false, 'still waiting just before the deadline');
  t.mock.timers.tick(1);
  await loading;
  authState.loading = false; // AuthProvider resumes after awaiting loadUserData.
  assert.equal(useStore.getState().firestoreLoaded, true);
  assert.equal(useStore.getState().loadedUid, null);
  assert.equal(useStore.getState().training.correctCount, 7);
  assert.equal(page(), 'practice page', 'The site stays usable while the account is not loaded');
  assert.equal(notice().type, AccountLoadNotice);
  await useStore.getState().saveToFirestore();
  assert.equal(writes, 0);
});

test('retry loads fresh progress on the same page; a late timed-out response cannot replace it', async (t) => {
  setup(t, 'retry-load');
  let resolveOld;
  read = () => new Promise((resolve) => { resolveOld = resolve; });
  const loading = useStore.getState().loadUserData(authState.user.uid);
  t.mock.timers.tick(ACCOUNT_LOAD_RETRY_TIMEOUT_MS);
  await loading;
  authState.loading = false;
  const retry = tryAgain();
  read = async () => snapshot(12);
  await retry.props.onClick();
  assert.equal(buttonBusy, false);
  assert.equal(useStore.getState().training.correctCount, 12);
  assert.equal(page(), 'practice page');
  assert.equal(notice(), null);
  resolveOld(snapshot(2));
  await settle();
  assert.equal(useStore.getState().training.correctCount, 12);
});

test('a failed retry re-enables Try again and leaves the notice visible', async (t) => {
  setup(t, 'retry-stalls');
  useStore.setState({ firestoreLoaded: true });
  authState.loading = false;
  read = () => new Promise(() => {});
  const retry = tryAgain().props.onClick();
  assert.equal(tryAgain().props.disabled, true);
  t.mock.timers.tick(ACCOUNT_LOAD_RETRY_TIMEOUT_MS);
  await retry;
  assert.equal(tryAgain().props.disabled, false);
  assert.equal(notice().type, AccountLoadNotice);
  assert.equal(page(), 'practice page');
});

test('Sign out on the load notice uses the account logout', async (t) => {
  setup(t, 'sign-out-load');
  useStore.setState({ firestoreLoaded: true });
  let logouts = 0;
  authState = { user: { uid: 'sign-out-load' }, loading: false, logout: async () => { logouts++; } };
  await signOutButton().props.onClick();
  assert.equal(logouts, 1);
  assert.equal(buttonBusy, false);
});

test('pages with an inline retry still render the shared retry screen', () => {
  assert.equal(button(AccountLoadRetry({ uid: 'inline' })).props.children, 'Try Again');
});

test('normal loads and immediate failures settle without waiting for the deadline', async (t) => {
  setup(t, 'normal-load');
  read = async () => snapshot(15);
  await useStore.getState().loadUserData(authState.user.uid);
  authState.loading = false;
  assert.equal(page(), 'practice page');
  assert.equal(notice(), null);
  t.mock.timers.tick(ACCOUNT_LOAD_RETRY_TIMEOUT_MS);
  assert.equal(useStore.getState().training.correctCount, 15);

  useStore.setState({ loadedUid: null });
  read = async () => { throw new Error('Offline'); };
  await useStore.getState().loadUserData(authState.user.uid);
  assert.equal(notice().type, AccountLoadNotice);
  authState = { user: null, loading: false };
  assert.equal(page(), 'practice page');
  assert.equal(notice(), null, 'Guests do not get an account load notice');
});

test('Refresh page requests a full reload immediately and keeps the stale-save guard active', (t) => {
  setup(t, 'refresh-click');
  const uid = authState.user.uid;
  guard.captureMcpProgressRevision(uid, 'catalog', { mcpProgressRevisions: { catalog: 1 } });
  assert.throws(() => guard.assertMcpProgressRevision(uid, 'catalog', { mcpProgressRevisions: { catalog: 2 } }));
  let reloads = 0;
  const previousWindow = global.window;
  global.window = { location: { reload: () => { reloads++; } } };
  try {
    const refresh = button(ProgressSyncConflictNotice());
    assert.equal(refresh.props.disabled, false);
    refresh.props.onClick();
    assert.equal(reloads, 1);
    assert.equal(button(ProgressSyncConflictNotice()).props.children, 'Refreshing...');
    assert.equal(button(ProgressSyncConflictNotice()).props.disabled, true);
    assert.throws(() => guard.throwIfMcpProgressConflict(uid, 'catalog'));
  } finally { global.window = previousWindow; }
});

test('after a timeout, Try again waits longer than the first read', async (t) => {
  setup(t, 'slow-retry');
  useStore.setState({ firestoreLoaded: true });
  authState.loading = false;
  let resolve;
  read = () => new Promise((r) => { resolve = r; });
  const retry = tryAgain().props.onClick();
  t.mock.timers.tick(ACCOUNT_LOAD_TIMEOUT_MS + 1);
  resolve(snapshot(21));
  await retry;
  assert.equal(useStore.getState().training.correctCount, 21, 'a slow read past 10 s still loads');
  assert.equal(notice(), null);
});

test('a stalled guest-conflict check settles as unknown instead of hanging sign-in', async (t) => {
  setup(t, 'stalled-check');
  read = () => new Promise(() => {});
  const checking = useStore.getState().checkUserHasData('stalled-check');
  // Earlier tests timed out, so this read has the longer retry deadline.
  t.mock.timers.tick(ACCOUNT_LOAD_RETRY_TIMEOUT_MS);
  assert.equal(await checking, null, 'Unknown, so the guest state is never pushed over the account');
  read = async () => ({ exists: () => true, data: () => ({ completedTests: [{ testId: 1 }] }) });
  assert.equal(await useStore.getState().checkUserHasData('stalled-check'), true);
});

test('AuthProvider loads the account, never converts the guest, when the check is unknown', () => {
  const source = require('node:fs').readFileSync(require('node:path').join(__dirname, '../contexts/AuthContext.tsx'), 'utf8');
  const unknown = source.slice(source.indexOf('if (hasExistingData === null)'), source.indexOf('} else if (hasExistingData)'));
  assert.match(unknown, /await loadUserData\(user\.uid\)/);
  assert.doesNotMatch(unknown, /convertGuestToUser/);
});

test('a stalled read while converting a guest still finishes sign-in', async (t) => {
  setup(t, null);
  useStore.setState({ userId: null, isGuest: true });
  read = () => new Promise(() => {});
  const converting = useStore.getState().convertGuestToUser('stalled-convert');
  t.mock.timers.tick(ACCOUNT_LOAD_RETRY_TIMEOUT_MS);
  await converting;
  const s = useStore.getState();
  assert.equal(s.loadedUid, 'stalled-convert');
  assert.equal(s.isGuest, false);
});

test('converting a guest does not wait for the save to finish', () => {
  const source = require('node:fs').readFileSync(require('node:path').join(__dirname, '../store/useStore.ts'), 'utf8');
  const body = source.slice(source.indexOf('convertGuestToUser: async'), source.indexOf('// Premium access check'));
  assert.match(body, /await readAccount\(userId\)/);
  assert.doesNotMatch(body, /await get\(\)\.saveToFirestore\(\)/);
});

// Dec 2, 2026: reads over the main SDK's streaming connection hung on phones
// while plain requests worked. Every one-off read of users/{uid} must use
// getAccountDoc (the Lite SDK, one HTTPS request), never the main SDK's getDoc.
test('account reads use the plain-request helper, not the streaming SDK', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const read = (file) => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
  const helper = read('lib/accountLoad.ts');
  assert.match(helper, /from 'firebase\/firestore\/lite'/);
  assert.match(helper, /getDoc\(doc\(restDb, 'users', userId\)\)/);
  for (const file of ['store/useStore.ts', 'lib/v2/sync.ts', 'lib/quizSync.ts', 'lib/classMembershipSync.ts', 'lib/startCheckout.ts', 'components/v2/V2Sync.tsx']) {
    const source = read(file);
    assert.doesNotMatch(source, /\bgetDoc\(/, `${file} reads the account through getAccountDoc`);
    assert.match(source, /getAccountDoc\(/, file);
  }
});

test('a Lite SDK timestamp is handed on as the main SDK kind; plain data is untouched', async () => {
  const { getAccountDoc } = require('../lib/accountLoad.ts');
  class LiteTimestamp {
    constructor() { this.seconds = 5; this.nanoseconds = 0; }
    toMillis() { return 5000; }
  }
  const plain = { training: { correctCount: 3 }, list: [1, { a: null }] };
  read = async () => ({ exists: () => true, data: () => plain });
  assert.deepEqual((await getAccountDoc('plain')).data(), plain);
  read = async () => ({ exists: () => false, data: () => undefined });
  const missing = await getAccountDoc('missing');
  assert.equal(missing.exists(), false);
  assert.equal(missing.data(), undefined);
  read = async () => ({ exists: () => true, data: () => ({ createdAt: new LiteTimestamp(), nested: [{ at: new LiteTimestamp() }] }) });
  const stamped = (await getAccountDoc('stamped')).data();
  assert.ok(stamped.createdAt instanceof MainTimestamp);
  assert.ok(stamped.nested[0].at instanceof MainTimestamp);
  assert.equal(stamped.createdAt.seconds, 5);
});

test('a failed first read is retried quietly: no notice when the retry works', async (t) => {
  setup(t, 'quiet-ok');
  firebaseMock.auth = { currentUser: { uid: 'quiet-ok' } };
  read = async () => { throw Object.assign(new Error('Failed to get document because the client is offline.'), { code: 'internal' }); };
  await useStore.getState().loadUserData('quiet-ok');
  authState.loading = false;
  assert.equal(useStore.getState().loadRetrying, true);
  assert.equal(notice(), null, 'nothing is shown while the store retries by itself');
  await useStore.getState().saveToFirestore();
  assert.equal(writes, 0, 'saves stay paused until the account has loaded');
  read = async () => snapshot(21);
  t.mock.timers.tick(QUIET_RETRY_DELAY_MS);
  await settle(); await settle();
  assert.equal(useStore.getState().loadedUid, 'quiet-ok');
  assert.equal(useStore.getState().training.correctCount, 21);
  assert.equal(useStore.getState().loadRetrying, false);
  assert.equal(notice(), null);
});

test('the notice shows only after the quiet retry fails too, and only once a page retries quietly', async (t) => {
  setup(t, 'quiet-fails');
  firebaseMock.auth = { currentUser: { uid: 'quiet-fails' } };
  read = () => new Promise(() => {});
  const first = useStore.getState().loadUserData('quiet-fails');
  t.mock.timers.tick(ACCOUNT_LOAD_RETRY_TIMEOUT_MS);
  await first;
  authState.loading = false;
  assert.equal(notice(), null);
  t.mock.timers.tick(QUIET_RETRY_DELAY_MS);
  await settle();
  t.mock.timers.tick(QUIET_RETRY_TIMEOUT_MS);
  await settle(); await settle();
  assert.equal(useStore.getState().loadRetrying, false);
  assert.equal(notice().type, AccountLoadNotice);
  // Try again fails at once: no second quiet phase hides the notice.
  read = async () => { throw Object.assign(new Error('down'), { code: 'internal' }); };
  await tryAgain().props.onClick();
  assert.equal(useStore.getState().loadRetrying, false);
  assert.equal(notice().type, AccountLoadNotice);
});

test('no quiet retry for an account that is no longer signed in', async (t) => {
  setup(t, 'quiet-signed-out');
  firebaseMock.auth = { currentUser: { uid: 'quiet-signed-out' } };
  let reads = 0;
  read = async () => { reads++; throw Object.assign(new Error('down'), { code: 'internal' }); };
  await useStore.getState().loadUserData('quiet-signed-out');
  firebaseMock.auth = { currentUser: null };
  t.mock.timers.tick(QUIET_RETRY_DELAY_MS);
  await settle();
  assert.equal(reads, 1);
  assert.equal(useStore.getState().loadRetrying, false);
});

test('the inline retry screens wait for the quiet retry too', () => {
  const { accountNavigationState } = require('../lib/authDestination.ts');
  const base = { hydrated: true, authLoading: false, uid: 'u', loadedUid: null, firestoreLoaded: true };
  assert.equal(accountNavigationState(base).loadFailed, true);
  assert.equal(accountNavigationState({ ...base, loadRetrying: true }).loadFailed, false);
});

test('a request that never reached the server is tried again inside the read', async (t) => {
  setup(t, 'network-blip');
  let reads = 0;
  read = async () => {
    reads++;
    if (reads === 1) throw new TypeError('Load failed');
    return snapshot(33);
  };
  const loading = useStore.getState().loadUserData('network-blip');
  await settle();
  t.mock.timers.tick(1_500);
  await loading;
  authState.loading = false;
  assert.equal(reads, 2);
  assert.equal(useStore.getState().loadedUid, 'network-blip');
  assert.equal(useStore.getState().training.correctCount, 33);
  assert.equal(notice(), null);
});

test('network errors are told apart from real failures', () => {
  const { isNetworkError } = require('../lib/accountLoad.ts');
  assert.equal(isNetworkError(new TypeError('Load failed')), true);
  assert.equal(isNetworkError(new TypeError('Failed to fetch')), true);
  assert.equal(isNetworkError(new TypeError('NetworkError when attempting to fetch resource.')), true);
  assert.equal(isNetworkError(Object.assign(new Error('Firebase: Error (auth/network-request-failed).'), { code: 'auth/network-request-failed' })), true);
  // Firestore Lite's wrap of a fetch that threw (Dec 10, 2026).
  assert.equal(isNetworkError(Object.assign(new Error('Request failed with error: undefined'), { code: 'unknown' })), true);
  assert.equal(isNetworkError(Object.assign(new Error('Request failed with error: Bad Gateway'), { code: 'unknown' })), false);
  assert.equal(isNetworkError(new TypeError('Cannot read properties of undefined')), false);
  assert.equal(isNetworkError(Object.assign(new Error('no'), { code: 'invalid-argument' })), false);
});

test('simultaneous reconnect and manual retries share one account read and apply it once', async t => {
  setup(t, 'shared');
  firebaseMock.auth = { currentUser: { uid: 'shared' } };
  let reads = 0, finish;
  read = () => new Promise(resolve => { reads++; finish = resolve; });
  const first = useStore.getState().loadUserData('shared');
  const second = useStore.getState().loadUserData('shared');
  assert.equal(reads, 1);
  finish(snapshot(17));
  await Promise.all([first, second]);
  assert.equal(useStore.getState().training.correctCount, 17);
  assert.equal(useStore.getState().loadedUid, 'shared');
  read = async () => snapshot(18);
  await useStore.getState().loadUserData('shared');
  assert.equal(useStore.getState().training.correctCount, 18, 'a later read can still refresh the account');
});

test('a previous session cannot replace a new account when its read completes late', async t => {
  setup(t, 'previous');
  firebaseMock.auth = { currentUser: { uid: 'previous' } };
  let finish;
  read = () => new Promise(resolve => { finish = resolve; });
  const previous = useStore.getState().loadUserData('previous');
  firebaseMock.auth.currentUser = { uid: 'new' };
  read = async () => snapshot(19);
  await useStore.getState().loadUserData('new');
  finish(snapshot(20));
  await previous;
  assert.equal(useStore.getState().training.correctCount, 19);
  assert.equal(useStore.getState().loadedUid, 'new');
});

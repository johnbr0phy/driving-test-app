require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const Module = require('node:module');
const React = require('react');
global.React = React;

let read;
let authState;
let buttonBusy = false;
let writes = 0;
let useStore;
const originalLoad = Module._load;
let AccountLoadBoundary, AccountLoadRetry, ProgressSyncConflictNotice;
try {
  Module._load = function(request, parent, ...rest) {
    if (request === 'firebase/firestore') return {
      doc: (_db, ...parts) => parts.join('/'),
      getDoc: (ref) => read(ref),
      updateDoc: async () => { writes++; },
      runTransaction: async () => { writes++; },
    };
    if (request === '@/lib/firebase') return { db: {} };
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
    if (request === '@/store/useStore') return {
      useStore: Object.assign((select) => select(useStore.getState()), { getState: useStore.getState }),
    };
    return loadStoreDependencies.call(this, request, parent, ...rest);
  };
  ({ AccountLoadBoundary } = require('../components/AccountLoadBoundary.tsx'));
  ({ AccountLoadRetry } = require('../components/AccountLoadRetry.tsx'));
  ({ ProgressSyncConflictNotice } = require('../components/ProgressSyncConflictNotice.tsx'));
} finally { Module._load = originalLoad; }

const { ACCOUNT_LOAD_TIMEOUT_MS } = require('../lib/accountLoad.ts');
const guard = require('../lib/mcpProgressGuard.ts');
const snapshot = (count) => ({
  exists: () => true,
  data: () => ({ training: { correctCount: count }, mcpProgressRevisions: { catalog: 1 } }),
});
const button = (element) => React.Children.toArray(element.props.children).find((child) => child.type === 'button');
const boundary = () => AccountLoadBoundary({ children: 'practice page' });
const settle = () => new Promise((resolve) => setImmediate(resolve));

function setup(t, uid) {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  t.mock.method(console, 'error', () => {});
  t.mock.method(console, 'warn', () => {});
  useStore.setState({
    userId: uid, isGuest: false, loadedUid: null, firestoreLoaded: false,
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
  t.mock.timers.tick(ACCOUNT_LOAD_TIMEOUT_MS);
  await loading;
  authState.loading = false; // AuthProvider resumes after awaiting loadUserData.
  assert.equal(useStore.getState().firestoreLoaded, true);
  assert.equal(useStore.getState().loadedUid, null);
  assert.equal(useStore.getState().training.correctCount, 7);
  assert.equal(boundary().type, AccountLoadRetry);
  await useStore.getState().saveToFirestore();
  assert.equal(writes, 0);
});

test('retry loads fresh progress on the same page; a late timed-out response cannot replace it', async (t) => {
  setup(t, 'retry-load');
  let resolveOld;
  read = () => new Promise((resolve) => { resolveOld = resolve; });
  const loading = useStore.getState().loadUserData(authState.user.uid);
  t.mock.timers.tick(ACCOUNT_LOAD_TIMEOUT_MS);
  await loading;
  authState.loading = false;
  const retryScreen = boundary();
  read = async () => snapshot(12);
  await button(AccountLoadRetry(retryScreen.props)).props.onClick();
  assert.equal(buttonBusy, false);
  assert.equal(useStore.getState().training.correctCount, 12);
  assert.equal(boundary(), 'practice page');
  resolveOld(snapshot(2));
  await settle();
  assert.equal(useStore.getState().training.correctCount, 12);
});

test('a failed retry re-enables Try again and leaves the recovery screen visible', async (t) => {
  setup(t, 'retry-stalls');
  useStore.setState({ firestoreLoaded: true });
  authState.loading = false;
  read = () => new Promise(() => {});
  const retry = button(AccountLoadRetry(boundary().props)).props.onClick();
  assert.equal(button(AccountLoadRetry(boundary().props)).props.disabled, true);
  t.mock.timers.tick(ACCOUNT_LOAD_TIMEOUT_MS);
  await retry;
  assert.equal(button(AccountLoadRetry(boundary().props)).props.disabled, false);
  assert.equal(boundary().type, AccountLoadRetry);
});

test('normal loads and immediate failures settle without waiting for the deadline', async (t) => {
  setup(t, 'normal-load');
  read = async () => snapshot(15);
  await useStore.getState().loadUserData(authState.user.uid);
  authState.loading = false;
  assert.equal(boundary(), 'practice page');
  t.mock.timers.tick(ACCOUNT_LOAD_TIMEOUT_MS);
  assert.equal(useStore.getState().training.correctCount, 15);

  useStore.setState({ loadedUid: null });
  read = async () => { throw new Error('Offline'); };
  await useStore.getState().loadUserData(authState.user.uid);
  assert.equal(boundary().type, AccountLoadRetry);
  authState = { user: null, loading: false };
  assert.equal(boundary(), 'practice page', 'Guests do not get an account retry screen');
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

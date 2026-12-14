require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const Module = require('node:module');
const { dmvSetUnlocked, dmvTestUnlocked } = require('../lib/dmvAccess.ts');
const { getExamById } = require('../lib/exams.ts');
const { getExamRoutes } = require('../lib/examRoutes.ts');
const { examUi } = require('../lib/examUi.ts');
const { checkoutItemId } = require('../lib/checkoutSteps.ts');
const { paywallHitFeature } = require('../lib/purchaseAttribution.ts');
const { createT } = require('../i18n/index.ts');

test('DMV locks only fresh starts of Tests and Sets 3 and 4', () => {
  for (const id of [1, 2, 3, 4]) {
    assert.equal(dmvTestUnlocked(id, false, {}), id <= 2);
    assert.equal(dmvSetUnlocked(id, false), id <= 2);
    assert.equal(dmvTestUnlocked(id, true, {}), true);
    assert.equal(dmvSetUnlocked(id, true), true);
    assert.equal(dmvTestUnlocked(id, false, { currentTests: { [id]: { questions: [{}] } } }), true);
    assert.equal(dmvSetUnlocked(id, false, { masteredIds: ['a'], wrongQueue: [] }), true);
    assert.equal(dmvSetUnlocked(id, false, { masteredIds: [], wrongQueue: ['b'] }), true);
  }
  const completedTests = [{ testNumber: 3, state: 'WA' }];
  assert.equal(dmvTestUnlocked(3, false, { selectedState: 'WA', completedTests }), true);
  assert.equal(dmvTestUnlocked(3, false, { selectedState: 'CA', completedTests }), false);
  assert.equal(dmvTestUnlocked(4, false, { selectedState: 'WA', completedTests }), false);
});

// Exercise the real results hook and dashboard access hook without making a purchase.
let state, account, useTestResults, useExamLocks;
const original = Module._load;
try {
  Module._load = function (request, parent, main) {
    if (request === 'react') return { useEffect: fn => fn(), useMemo: fn => fn() };
    if (request === 'next/navigation') return { useRouter: () => ({ push: () => assert.fail('unexpected redirect') }) };
    if (request === '@/store/useStore') return { useStore: select => select(state) };
    if (request === '@/hooks/useHydration') return { useHydration: () => true };
    if (request === '@/hooks/useAccountNavigation') return { useAccountNavigation: () => account };
    if (request === '@/contexts/AuthContext') return { useAuth: () => account };
    if (request === '@/hooks/useIsPremium') return { useIsPremium: () => ({ ready: true, isPremium: state.paid }) };
    if (request === '@/hooks/useClassMemberships') return {
      useClassMemberships: () => state.classes,
      inClassFor: (list, ...ids) => list.some(id => ids.includes(id)),
    };
    if (request === '@/hooks/useCommunityStats') return { useCommunityStats: () => ({}) };
    if (request === '@/contexts/LanguageContext') return { useTranslation: () => ({ t: createT('en'), language: 'en' }) };
    return original.call(this, request, parent, main);
  };
  ({ useTestResults } = require('../hooks/useTestResults.ts'));
  ({ useExamLocks } = require('../hooks/useExamLocks.ts'));
} finally { Module._load = original; }

function result(id, testNumber, overrides = {}) {
  const exam = id === 'dmv' ? undefined : getExamById(id);
  state = {
    selectedState: 'CA', classes: [], paid: false, firestoreLoaded: true,
    completedTests: [], trainingSets: {}, getCurrentTest: () => undefined,
    getTestSession: () => ({ questions: [{}], answers: [], score: 1, state: exam?.stateCode ?? 'CA' }),
    getTestAttemptStats: () => undefined, hasPremiumAccess: () => state.paid,
    isTestUnlocked: n => dmvTestUnlocked(n, state.paid, state),
    ...overrides,
  };
  account = { ready: state.firestoreLoaded, user: { uid: 'u' } };
  const registry = exam && { exam, routes: getExamRoutes(id), locks: useExamLocks(exam), ui: examUi('en') };
  const opens = [];
  const results = useTestResults((exam?.idBase ?? 0) + testNumber, (...args) => opens.push(args), registry);
  assert.equal(opens.length, 0);
  results.nextTestOffer?.open();
  return { ...results, opened: opens[0] };
}

test('DMV results offer the actual next item and respect existing work', () => {
  assert.equal(result('dmv', 1).opened, undefined);
  assert.equal(result('dmv', 2).opened[1], 'test_3');
  assert.equal(paywallHitFeature('results_page:test_3'), 'results_page');
  assert.equal(paywallHitFeature('dashboard:test_3'), 'practice_test_4');
  assert.match(result('dmv', 2).nextTestOffer.label, /Test C/);
  assert.equal(result('dmv', 3).opened[1], 'test_4');
  assert.equal(result('dmv', 4).opened, undefined);
  assert.equal(result('dmv', 2, { paid: true }).opened, undefined);
  assert.equal(result('dmv', 2, { completedTests: [{ testNumber: 3, state: 'CA' }] }).opened, undefined);
  assert.equal(result('dmv', 2, { firestoreLoaded: false }).ready, false);
});

test('registry results share dashboard locks and analytics keys, including state papers and mocks', () => {
  const moto = getExamById('moto');
  assert.equal(result('moto', 1).opened, undefined);
  const next = result('moto', 2);
  assert.equal(next.opened[0], 'moto_premium');
  assert.equal(checkoutItemId(next.opened[1], 'moto_results'), 'exam_moto_test_3');
  assert.match(next.nextTestOffer.benefits[0], new RegExp(moto.shortName));
  for (const override of [
    { paid: true }, { classes: ['moto'] }, { getCurrentTest: () => ({ questions: [{}] }) },
    { completedTests: [{ state: moto.stateCode, testNumber: moto.idBase + 3 }] },
  ]) assert.equal(result('moto', 2, override).opened, undefined);
  const paper = result('realestate-ca', 3);
  assert.equal(paper.opened[1], 'exam_realestate_test_4');
  assert.match(paper.nextTestOffer.label, /Practice test 3/);
  assert.equal(result('realestate-ca', 3, { classes: ['realestate'] }).opened, undefined);
  assert.match(result('rbt', 5).nextTestOffer.label, /Full-length mock 1/);
});

require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const React = require('react');
global.React = React;

function stub(id, exports) {
  const filename = require.resolve(id);
  require.cache[filename] = { id: filename, filename, loaded: true, exports };
}
const { CCAT } = require('../lib/v2/exams/ccat.ts');
const { getExamById } = require('../lib/exams.ts');
const { getExamRoutes } = require('../lib/examRoutes.ts');
const { examUi } = require('../lib/examUi.ts');
const { EN } = require('../lib/v2/ui/en.ts');
const t = require('../i18n/index.ts').createT('en');
const opens = [];
const purchases = [];
const prepareApplePay = () => purchases.push('wallet');
const handleUpgrade = () => purchases.push('hosted');

stub('next/navigation', { useRouter: () => ({}) });
stub('../hooks/useIsNativeApp.ts', { useIsNativeApp: () => false });
stub('../hooks/useWalletPreload.ts', { useWalletPreload: () => undefined });
stub('../hooks/usePremiumPrice.ts', { usePremiumPrice: () => '$9.99' });
stub('../hooks/useHydration.ts', { useHydration: () => true });
stub('../hooks/useV2Premium.ts', { useV2Premium: () => ({ isPremium: false, ready: true }) });
stub('../contexts/LanguageContext.tsx', { useTranslation: () => ({ language: 'en', t }) });
stub('../lib/v2/ui/index.ts', { useV2Ui: () => EN });
stub('../store/useV2Store.ts', {
  useV2Store: select => select({ sessions: {}, results: {} }),
  resultsForExam: () => [],
});
stub('../store/useStore.ts', { useStore: select => select({ isGuest: true }) });
stub('../components/PaywallModal.tsx', { PaywallModal: () => null });
stub('../hooks/useUpgradeFlow.ts', { useUpgradeFlow: (location, returnPath, examId) => ({
  openPaywall: (feature, item) => opens.push({ location, returnPath, examId, feature, item }),
  paywallOpen: false, prepareApplePay, handleUpgrade,
}) });

const { ExamLockScreen } = require('../components/exam/ExamLockScreen.tsx');
const { DrillLockScreen } = require('../components/v2/DrillLockScreen.tsx');
const { V2TestGate } = require('../components/v2/V2TestGate.tsx');

function elements(element) {
  if (!React.isValidElement(element)) return [];
  return [element, ...React.Children.toArray(element.props.children).flatMap(elements)];
}

test('v1 tests and v2 drills and tests open their own exam paywall only on unlock', () => {
  const rbt = getExamById('rbt');
  const drill = CCAT.drills.find(d => d.key === 'analogy');
  const gates = [
    [() => ExamLockScreen({ exam: rbt, routes: getExamRoutes('rbt'), ui: examUi('en'), title: 'Test 4', where: 'test', itemKey: 'test_4' }), 'rbt', 'rbt_test', 'test_4'],
    [() => V2TestGate({ exam: CCAT, testNumber: 2, children: 'Exam runner' }), 'ccat', 'ccat_test', 'test_2'],
    [() => DrillLockScreen({ exam: CCAT, drill, detail: 'Practice a skill' }), 'ccat', 'ccat_drill', 'drill_analogy'],
  ];

  for (const [render, id, location, item] of gates) {
    const before = opens.length;
    const tree = elements(render());
    const modal = tree.find(node => node.props.prepareApplePay === prepareApplePay);
    assert.equal(modal.props.open, false);
    assert.equal(modal.props.onUpgrade, handleUpgrade);
    assert.equal(opens.length, before);
    const actions = tree.filter(node => node.type === 'button');
    assert.equal(actions.length, 1);
    actions[0].props.onClick();
    assert.equal(opens.length, before + 1);
    assert.equal(opens.at(-1).examId, id);
    assert.equal(opens.at(-1).location, location);
    assert.equal(opens.at(-1).returnPath, '/' + id + '/dashboard');
    assert.ok(opens.at(-1).item.endsWith('_' + item));
    assert.deepEqual(purchases, []);
  }
});

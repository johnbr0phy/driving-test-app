require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const React = require('react');
global.React = React;
const { renderToStaticMarkup } = require('react-dom/server');
const { getExamById } = require('../lib/exams.ts');
const { CCAT } = require('../lib/v2/exams/ccat.ts');
const { practiceTestOffer, trainingSetOffer, timedTestOffer, drillOffer } = require('../lib/examPremiumOffer.ts');

test('v1 registry test, full mock and split training step describe the selected item', () => {
  const exam = getExamById('rbt');
  const practice = practiceTestOffer(exam, 4);
  assert.equal(practice.title, 'RBT Practice Test 4');
  assert.equal(practice.detail, '50 questions');
  const mock = practiceTestOffer(exam, 6);
  assert.equal(mock.kind, 'mock');
  assert.equal(mock.title, 'RBT full-length mock');
  assert.equal(mock.detail, '85 questions · 90 minutes');
  const part = trainingSetOffer(exam, 'Documentation, Part 2', 17, 'rbtDoc');
  assert.equal(part.title, 'RBT Documentation, Part 2');
  assert.equal(part.detail, '17 training questions');
  assert.equal(part.topic, 'rbtDoc');
});

test('v2 test and drill use the active exam’s timing, title and preview topic', () => {
  const timed = timedTestOffer(CCAT, 'Practice Test 2');
  assert.equal(timed.title, 'CCAT Practice Test 2');
  assert.equal(timed.detail, '50 questions · 15 min');
  const def = CCAT.drills.find(d => d.key === 'analogy');
  const basics = drillOffer(CCAT, def, 'Analogies [Basics]');
  assert.equal(basics.examId, 'ccat');
  assert.equal(basics.title, 'CCAT Analogies [Basics]');
  assert.equal(basics.topic, 'analogy');
  assert.equal(basics.detail, def.blurb);
});

test('first direct lock exposes either arm before any action and the preview checks out only on request', async () => {
  // Keep the view and its real event handlers. Only the assignment, router,
  // display child and outbound telemetry are replaced in this isolated test.
  const patches = [];
  function stub(id, exports) {
    const filename = require.resolve(id);
    const previous = require.cache[filename];
    require.cache[filename] = { id: filename, filename, loaded: true, exports };
    patches.push(() => { if (previous) require.cache[filename] = previous; else delete require.cache[filename]; });
  }
  let arm, offer, exits = 0, purchases = 0;
  const seen = [], routes = [];
  stub('next/navigation', { useRouter: () => ({ push: (route) => routes.push(route) }) });
  stub('../hooks/usePaywallPreviewArm.ts', { usePaywallPreviewArm: (active) => { seen.push([arm, active]); return arm; } });
  stub('../lib/paywallPreviewTest.ts', { recordPaywallPreviewFreeExit: () => { exits++; } });
  stub('../components/ContextualPremiumOffer.tsx', { ContextualPremiumOffer: (props) => { offer = props; return 'Contextual offer'; } });
  const wrapper = require.resolve('../components/exam/ExamPremiumLockOffer.tsx');
  try {
    const { ExamPremiumLockOffer } = require(wrapper);
    const context = timedTestOffer(CCAT, 'Practice Test 2');
    const render = () => renderToStaticMarkup(React.createElement(ExamPremiumLockOffer, {
      context, onUpgrade: async () => { purchases++; }, dashboard: '/ccat/dashboard',
    }, 'Classic lock'));
    arm = 'classic';
    assert.equal(render(), 'Classic lock');
    arm = 'preview';
    assert.match(render(), /Contextual offer/);
    assert.deepEqual(seen, [['classic', true], ['preview', true]]);
    assert.equal(purchases, 0);
    assert.equal(offer.context, context);
    offer.onClose();
    assert.deepEqual(routes, ['/ccat/dashboard']);
    assert.equal(exits, 1);
    assert.equal(purchases, 0);
    await offer.onUpgrade();
    assert.equal(purchases, 1);
  } finally {
    delete require.cache[wrapper];
    patches.reverse().forEach(restore => restore());
  }
});

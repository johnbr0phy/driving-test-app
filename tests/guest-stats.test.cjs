// Render the real DMV and registry stats screens against a local guest store.
require('tsx/cjs');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const Module = require('node:module');
const React = global.React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');

const bank = Array.from({ length: 8 }, (_, n) => ({
  state: 'ALL', questionId: String(n), question: 'Test question ' + n,
  category: 'topic', correctAnswer: 'A', optionA: 'one', optionB: 'two',
}));
const exam = { id: 'example', stateCode: 'EXAMPLE', categoryLabels: {topic: 'Topic'}, copy: { analyticsKey: 'example' } };
let store, user, params, path, inClass, paywall, checkout, readState;
const stubs = {
  'next/navigation': { useRouter: () => ({}), useSearchParams: () => params, usePathname: () => path },
  'next/link': ({ href, children }) => React.createElement('a', { href }, children),
  '@/contexts/LanguageContext': { useTranslation: () => ({ t: k => k }) },
  '@/contexts/AuthContext': { useAuth: () => ({ user, loading: false }) },
  '@/store/useStore': { useStore: select => select(store) },
  '@/store/useV2Store': { useV2Store: select => select(store) },
  '@/lib/v2/bank': { getBank: () => ({ fullAccess: inClass || !!store.subscription?.isPremium, questions: [{ id: 'held', test: 2, domain: 'topic' }] }) },
  '@/lib/v2/registry': { v2Routes: () => ({ stats: path, dashboard: '/v2/dashboard' }) },
  '@/lib/v2/training': { heldOutTests: () => [2] },
  '@/lib/v2/ui': { useV2Language: () => 'en', useV2Ui: () => ({ common: {}, results: { unlockPremiumFor: () => 'unlock' } }) },
  './V2StatsRow': { V2StatsRow: () => 'held question' },
  '@/hooks/useHydration': { useHydration: () => true },
  '@/hooks/useClassMemberships': { useClassMemberships: () => [], inClassFor: () => inClass },
  '@/hooks/useCommunityStats': { useCommunityAvailable: () => false, useExamCommunityStats: () => ({}) },
  // Simulate a modal that was already open when paid or class access arrived.
  '@/hooks/useUpgradeFlow': { useUpgradeFlow: (location, returnPath) => { checkout = { location, returnPath }; return { paywallOpen: true }; } },
  '@/hooks/usePurchaseReturn': { usePurchaseReturn() {} },
  '@/hooks/usePremiumPrice': { usePremiumPrice: () => '$9.99' },
  '@/hooks/useLocalizedExam': { useLocalizedExam: () => ({ exam, lang: 'en', routes: { stats: path, dashboard: '/example/dashboard' } }) },
  '@/hooks/useTestLanguage': { useDmvTestLanguage: () => ({ lang: 'en' }) },
  '@/lib/classes': { DMV_EXAM_ID: 'dmv' },
  '@/lib/analytics': {},
  '@/lib/statsViews': { useStatsView() {} },
  '@/hooks/useDmvBank': { useDmvBank: () => ({ bank }) },
  '@/lib/examData': { getExamQuestions: () => bank },
  '@/lib/examRoutes': { DMV_ROUTES: { stats: '/stats', dashboard: '/dmv/dashboard' } },
  '@/lib/exams': { getExamForQuestionId: () => undefined },
  '@/lib/signImages': { getSignIdForQuestion: () => undefined },
  '@/components/AccountLoadRetry': { AccountLoadRetry: () => 'retry' },
  '@/components/DailyRank': { useRankReturnHref: href => href, DailyRankPanel: () => null },
  '@/components/PaywallModal': { PaywallModal: props => { paywall = props; return null; } },
  '@/components/CommunityWrongQuestions': { CommunityWrongQuestions: () => 'community' },
  '@/components/QuizRow': { QuizRow: ({ question }) => React.createElement('div', null, question) },
  '@/components/QuestionImage': {},
  '@/components/dashboard/DmvStatePicker': { DmvStatePrompt: () => 'pick state' },
};

let StatsPage, ExamStatsPage, StatsV2;
const original = Module._load;
try {
  Module._load = function(id, parent, main) {
    if (Object.hasOwn(stubs, id)) return stubs[id];
    return original.call(this, id, parent, main);
  };
  StatsPage = require('../app/stats/page.tsx').default;
  ({ ExamStatsPage } = require('../components/exam/ExamStatsPage.tsx'));
  ({ StatsV2 } = require('../components/v2/StatsV2.tsx'));
} finally { Module._load = original; }

function render(route, { answers = 7, member = false, signed = false, query = '', ...overrides } = {}) {
  path = route;
  params = new URLSearchParams(query);
  inClass = member;
  user = signed ? { uid: 'current' } : null;
  paywall = checkout = readState = undefined;
  store = {
    userId: user?.uid ?? null, loadedUid: user?.uid ?? null, isGuest: !user, firestoreLoaded: true,
    selectedState: 'CA',
    getQuestionPerformance: state => {
      readState = state;
      return bank.slice(0, answers).map(({questionId}, i) => ({
        questionId, timesAnswered: 2, timesCorrect: i < 5 ? 2 : 1, timesWrong: i < 5 ? 0 : 1,
      }));
    },
    ...overrides,
  };
  const html = renderToStaticMarkup(path === '/v2/stats'
    ? React.createElement(StatsV2, { exam: { ...exam, premium: true, composite: { max: 100 }, domainLabels: {} } })
    : React.createElement(path === '/stats' ? StatsPage : ExamStatsPage, { exam }));
  assert.doesNotMatch(html, /data-msg=/, 'a Suspense fallback must not mask an exception');
  return html;
}

test('DMV waits for a state before collecting local answers', () => {
  const html = render('/stats', { selectedState: null });
  assert.match(html, /settings.chooseState.*pick state/);
  assert.doesNotMatch(html, /Test question|stats.unlockPremiumStats/);
});

test('v2 keeps the chosen tab and hides answered items from a previous account', () => {
  const questionStats = { example: { held: { n: 1, w: 1 } } };
  const route = '/v2/stats';
  assert.match(render(route, { questionStats }), /held question/);
  assert.equal(paywall.isGuest, true);
  for (const signed of [false, true]) {
    assert.doesNotMatch(render(route, { questionStats, signed, syncedUid: 'prior' }), /held question/);
  }
  assert.match(render(route, { questionStats, signed: true, syncedUid: 'current' }), /held question/);
  render(route, { member: true, query: 'tab=community' });
  assert.equal(checkout.returnPath, route + '?tab=community');
  assert.equal(paywall.open, false);
});

for (const route of ['/stats', '/example/stats']) {
  test(route + ' shows only answered questions, most missed first, and keeps checkout and signup on this exam', () => {
    const html = render(route);
    assert.equal(readState, route === '/stats' ? 'CA' : 'EXAMPLE');
    assert.equal(paywall.isGuest, true);
    assert.equal(paywall.open, true);
    assert.equal(checkout.returnPath, route);
    assert.match(html, /14<\/div>.*stats.answered.*2<\/div>.*stats.wrongLabel.*86%/);
    assert.match(html, new RegExp('redirect=' + encodeURIComponent(route)));
    // The paywall may repeat stems behind the blur. Only the free rows are interactive.
    assert.deepEqual(html.match(/<div>Test question \d<\/div>/g), [5, 6, 0, 1, 2].map(i => '<div>Test question ' + i + '</div>'));
    assert.doesNotMatch(html, /Test question 7/);
    assert.equal(html.match(/hidden md:block/g)?.length, 3);
    assert.match(html, /blur-\[2px\].*aria-hidden="true".*backdrop-blur-sm/);
    assert.match(html, /md:hidden">5 stats.moreQuestions.*hidden md:inline">2 stats.moreQuestions/);
    assert.match(html, /stats.unlockPremiumStats.*paywall.getPremium · \$9\.99/);
    const signed = render(route, { signed: true });
    const lock = markup => markup.match(/<div class="rounded-2xl bg-white\/80 .*?<\/button>/)?.[0];
    assert.equal(lock(html).replace(/\d+ stats.moreQuestions/g, ''), lock(signed).replace(/\d+ stats.moreQuestions/g, ''));
  });

  test(route + ' has no upsell before there are additional answers', () => {
    const empty = render(route, { answers: 0 });
    assert.match(empty, /common.startPracticing/);
    assert.doesNotMatch(empty, /Test question|paywall.getPremium|stats.unlockPremiumStats/);
    assert.doesNotMatch(render(route, { answers: 2 }), /stats.unlockPremiumStats/);
    assert.match(render(route, { answers: 3 }), /md:hidden[^>]*>.*stats.unlockPremiumStats/);
    assert.match(render(route, { answers: 3 }), /relative md:hidden.*1 stats.question</);
    assert.match(render(route, { answers: 5 }), /relative md:hidden.*3 stats.moreQuestions/);
    assert.doesNotMatch(render(route, { answers: 3 }), /Test question 3/);
  });

  test(route + ' rejects stale account data, even with a cached subscription, and waits for guest checkout', () => {
    for (const overrides of [
      { userId: 'prior' }, { loadedUid: 'prior' }, { signed: true, userId: 'prior' },
      { isGuest: false }, { isGuest: false, query: 'success=true&session_id=fake' },
    ]) {
      const html = render(route, { ...overrides, subscription: { isPremium: true } });
      assert.doesNotMatch(html, /Test question|stats.unlockPremiumStats/);
      assert.equal(readState, undefined);
    }
    assert.match(render(route, { signed: true, loadedUid: 'prior' }), /retry/);
    assert.match(render(route, { subscription: { isPremium: true } }), /stats.unlockPremiumStats/);
  });

  test(route + ' preserves full stats for class guests and paid accounts', () => {
    for (const overrides of [{ member: true }, { signed: true, subscription: { isPremium: true } }]) {
      const html = render(route, overrides);
      assert.equal(paywall.open, false);
      assert.match(html, /Test question 7/);
      assert.doesNotMatch(html, /stats.unlockPremiumStats|common.signUpToSave/);
    }
    assert.match(render(route, { signed: true }), /stats.unlockPremiumStats/);
    assert.equal(paywall.isGuest, false);
  });

  test(route + ' preserves the Common Mistakes checkout target and does not load personal answers', () => {
    render(route, { query: 'tab=community' });
    assert.equal(checkout.returnPath, route + '?tab=community');
    assert.equal(readState, undefined);
  });
}

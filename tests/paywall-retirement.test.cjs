require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const { createT, LANGUAGES } = require('../i18n/index.ts');
global.React = React;
require.extensions['.css'] = () => {};

function stub(id, exports) {
  const filename = require.resolve(id);
  require.cache[filename] = { id: filename, filename, loaded: true, exports };
}

let visit, lastDialog, paidEmail, isNative, language = 'en', quote = '$9.99';
const reads = [], freeExits = [];
stub('../hooks/usePaywallExperiment.ts', { usePaywallExperiment(active, examId) {
  reads.push([active, examId]);
  return active ? visit : null;
} });
stub('../lib/paywallExperiment.ts', { recordPaywallFreeExit: examId => freeExits.push(examId) });
stub('../contexts/LanguageContext.tsx', { useTranslation: () => ({ language, t: createT(language) }) });
stub('../lib/guestPaidHint.ts', { guestPaidEmail: () => paidEmail });
stub('../hooks/useIsNativeApp.ts', { useIsNativeApp: () => isNative });
stub('../hooks/usePremiumPrice.ts', { usePremiumPrice: () => quote });
stub('../components/PaywallWallet.tsx', { PaywallWallet: () => 'Stripe Apple Pay' });
stub('../components/ui/dialog.tsx', {
  Dialog(props) { lastDialog = props; return props.open ? props.children : null; },
  DialogContent: 'section', DialogTitle: 'h2', DialogHeader: 'header', DialogDescription: 'p',
});
const { PaywallModal } = require('../components/PaywallModal.tsx');
const common = { open: true, examId: 'rbt', feature: 'rbt_premium', onUpgrade: async () => {}, onOpenChange: () => {} };
const live = { ...common, prepareApplePay: async () => {} };
const render = props => renderToStaticMarkup(React.createElement(PaywallModal, props));

function findAction(element, label) {
  if (!React.isValidElement(element)) return;
  if (element.type === 'button' && element.props.children === label) return element.props.onClick;
  return React.Children.toArray(element.props.children).map(child => findAction(child, label)).find(Boolean);
}

test('the live paywall is Classic with wallet, site palette, card checkout and return copy at every visit', () => {
  // The John vs Classic test ended on Dec 12 2026: the visit count only ever returns Classic.
  for (const [arm, titles, fallback] of [
    ['classic', ['Study smart.', 'Back for more?', 'Still deciding?'], 'Get Premium'],
  ]) {
    titles.forEach((title, i) => {
      visit = { arm, hit: i + 1 };
      const html = render(live);
      assert.ok(html.includes(title), title);
      assert.ok(html.includes(fallback), fallback);
      assert.equal(html.split('Stripe Apple Pay').length, 2);
      assert.doesNotMatch(html, /data-theme=|--brand:|v2-shell/);
      assert.deepEqual(reads.at(-1), [true, 'rbt']);
    });
  }
});

test('no checkout renders until the offer is ready, then both payment methods use its price', () => {
  try {
    visit = { arm: 'classic', hit: 1 };
    quote = '';
    assert.doesNotMatch(render(live), /Stripe Apple Pay|Get Premium|Pay by card|\$9\.99/);
    quote = '$11.99';
    const html = render(live);
    assert.match(html, /Stripe Apple Pay/);
    assert.match(html, /Get Premium/);
    assert.match(html, /\$11\.99/);
    assert.doesNotMatch(html, /\$9\.99/);
  } finally {
    quote = '$9.99';
  }
});

test('ready wallets get a separate card button and visible one-time price in both designs', () => {
  for (const [designPreview, alone] of [['classic', 'Get Premium'], ['john', 'Chip in $9.99']]) {
    const html = render({ ...common, designPreview, walletPreview: 'Apple Pay' });
    assert.match(html, />Pay by card<\/button>/);
    assert.match(html, /\$9\.99/);
    assert.match(html, /one-time payment/i);
    assert.ok(!html.includes(alone));
    const card = html.match(/<button[^>]*>Pay by card<\/button>/)[0];
    assert.match(card, /\bh-12\b/);
    assert.match(card, /\brounded-full\b/);
    const standalone = render({ ...common, designPreview, walletPreview: false });
    assert.ok(standalone.includes(alone));
    assert.doesNotMatch(standalone, /Pay by card/);
  }
});

test('Classic localizes both the card method and standalone action in every supported language', () => {
  try {
    for (const { code } of LANGUAGES) {
      language = code;
      const t = createT(language);
      const label = t('paywall.payByCard');
      if (code !== 'en') assert.notEqual(label, 'Pay by card', code);
      assert.ok(render({ ...common, designPreview: 'classic', walletPreview: 'Apple Pay' }).includes(label), code);
      assert.ok(render({ ...common, designPreview: 'classic' }).includes(t('paywall.getPremium')), code);
    }
  } finally { language = 'en'; }
});

test('the free choice and backdrop dismissal only close, and the ended test records nothing', () => {
  visit = { arm: 'classic', hit: 1 };
  const closes = [];
  render({ ...live, onOpenChange: value => closes.push(value) });
  lastDialog.onOpenChange(false);
  findAction(lastDialog.children, createT('en')('paywall.illTakeMyChances'))();
  assert.deepEqual(closes, [false, false]);
  const closesJohn = [];
  render({ ...common, designPreview: 'john', onOpenChange: value => closesJohn.push(value) });
  findAction(lastDialog.children, 'Maybe later')();
  assert.deepEqual(closesJohn, [false]);
  assert.deepEqual(freeExits, []);
});

test('unassigned, native, returning paid and gallery views never start the wrong wallet', () => {
  visit = undefined;
  assert.doesNotMatch(render(live), /Stripe Apple Pay|Get Premium|Chip in/);
  visit = null; // Settled ineligible browsers still get regular Classic checkout.
  assert.match(render(live), /Get Premium/);
  assert.match(render(live), /Stripe Apple Pay/);
  for (const designPreview of ['classic', 'john']) {
    const html = render({ ...common, designPreview, previewHit: 2, walletPreview: 'Wallet illustration' });
    assert.match(html, /Wallet illustration/);
    assert.doesNotMatch(html, /Stripe Apple Pay/);
    assert.deepEqual(reads.at(-1), [false, 'rbt']);
  }
  isNative = true;
  assert.doesNotMatch(render(live), /Stripe Apple Pay|Get Premium|Chip in/);
  assert.deepEqual(reads.at(-1), [false, 'rbt']);
  isNative = false;
  paidEmail = 'jo***@example.com';
  const paid = render({ ...live, isGuest: true });
  assert.ok(paid.includes(paidEmail));
  assert.doesNotMatch(paid, /Stripe Apple Pay|Get Premium|Chip in/);
  assert.deepEqual(reads.at(-1), [false, 'rbt']);
  paidEmail = null;
});

test('archived John impressions no longer write to Firestore', async () => {
  const { POST } = require('../app/api/analytics/paywall-test/route.ts');
  const response = await POST(new Request('https://www.tigertest.io/api/analytics/paywall-test', {
    method: 'POST', body: JSON.stringify({ test: 'paywallJohn1', variant: 'john', first: true }),
  }));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
});

test('both dialogs use the site palette across exams and Classic keeps the correct mascot', () => {
  const { getTigerAsset } = require('../lib/tigerAssets.ts');
  for (const [examId, tiger] of [['rbt', 'rbt'], ['realestate-ca', 'realestate'], ['ccat', 'ccat'], ['dmv', 'dmv']]) {
    for (const designPreview of ['classic', 'john']) {
      const html = render({ ...common, examId, designPreview, walletPreview: 'Apple Pay' });
      assert.doesNotMatch(html, /data-theme=|--brand:|v2-shell/);
      assert.match(html, /bg-brand/);
      assert.match(html, /text-green-600/);
      if (designPreview === 'classic') assert.ok(decodeURIComponent(html).includes(getTigerAsset(tiger, 1)));
    }
  }
});

test('the page behind the paywall retains its exam theme', () => {
  const { paywallTheme } = require('../lib/paywallTheme.ts');
  const { getExamV2 } = require('../lib/v2/registry.ts');
  const { v2ThemeStyle } = require('../lib/v2/darkTheme.ts');
  assert.equal(paywallTheme('rbt').id, 'rbt');
  assert.equal(paywallTheme('realestate-ca').id, 'realestate');
  for (const id of ['sat', 'ccat']) {
    assert.equal(paywallTheme(id).className, 'v2-shell');
    assert.deepEqual(paywallTheme(id).style, v2ThemeStyle(getExamV2(id).theme));
  }
  for (const id of ['dmv', 'site']) assert.equal(paywallTheme(id).style, undefined);
});

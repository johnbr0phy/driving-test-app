// Every browser request to the site is a billed Vercel CDN request, and the
// team pays a flat rate for 10M a month (Dec 2026). These pin the two cuts made
// when traffic was on pace to pass it: background sends batched to about once a
// minute, and no prefetch on links that sit on every page but are rarely used.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const read = (p) => fs.readFileSync(path.join(__dirname, '..', p), 'utf8');

test('answer-time background sends wait about a minute', () => {
  assert.match(read('lib/dailyRankClient.ts'), /const FLUSH_MS = 60_000;/);
  assert.match(read('lib/questionPicks.ts'), /const FLUSH_MS = 60_000;/);
  const analytics = read('lib/analytics.ts');
  assert.match(analytics, /const ANSWER_FLUSH_MS = 60_000;/);
  assert.match(analytics, /setTimeout\(\(\) => void flushAnsweredQuestions\(\), ANSWER_FLUSH_MS\)/);
});

test('queued sends still go out when the page is hidden', () => {
  assert.match(read('lib/dailyRankClient.ts'), /visibilityState === "hidden"\) void flushRank\(\)/);
  assert.match(read('lib/questionPicks.ts'), /visibilityState === "hidden"\) flushQuestionPicks\(\)/);
  assert.match(read('lib/analytics.ts'), /visibilityState === "hidden"\) void flushAnsweredQuestions\(\)/);
});

test('footer and header account links are not prefetched', () => {
  const footer = read('components/Footer.tsx');
  for (const href of ['/gift?from=footer', '/teach', '/about', '/privacy']) {
    assert.ok(footer.includes(`<Link href="${href}" prefetch={false}`), `${href} should not prefetch`);
  }
  assert.match(read('components/SiteHeader.tsx'), /<Link href=\{href\} prefetch=\{false\} className=\{`\$\{pill\} ml-1/);
});

// Crawlers render pages without cookies or storage, so the once-per-browser
// background calls fired on every page they read. They are skipped for bots;
// people still send them, and crawlers still get the same page.
test('crawlers skip the once-per-browser background calls', () => {
  require('tsx/cjs');
  const { isBotUserAgent } = require('../lib/botUserAgent.ts');
  const realNav = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  const withUa = (ua, fn) => {
    Object.defineProperty(globalThis, 'navigator', { value: { userAgent: ua }, configurable: true });
    try { return fn(); } finally {
      if (realNav) Object.defineProperty(globalThis, 'navigator', realNav); else delete globalThis.navigator;
    }
  };
  const { isBotBrowser } = require('../lib/botUserAgent.ts');
  const googlebot = 'Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)';
  const iphone = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1';
  assert.ok(isBotUserAgent(googlebot));
  assert.strictEqual(withUa(googlebot, isBotBrowser), true);
  assert.strictEqual(withUa(iphone, isBotBrowser), false);

  assert.match(read('lib/funnel.ts'), /isInternalBrowser\(\) \|\| isBotBrowser\(\)\) return;/);
  assert.match(read('components/AnalyticsConsent.tsx'), /if \(visitorCountryCookie\(\) \|\| isBotBrowser\(\)\) \{\s*apply\(\);\s*return;/);
  assert.match(read('lib/localPrice.ts'), /if \(isBotBrowser\(\)\) return Promise\.resolve\(USD_PRICE\);/);
});

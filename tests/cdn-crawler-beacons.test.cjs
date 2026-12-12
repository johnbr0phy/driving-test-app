// Every browser request to the site is a billed Vercel CDN request (flat rate
// for 10M a month, Dec 2026). Crawlers render pages without storage, so the
// once-per-browser funnel beacon fired on every page they read. Named crawlers
// skip it; the server already dropped their posts, and nothing on the page
// reads the beacon, so crawlers get exactly the same page.
require('tsx/cjs');
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { isCrawlerBrowser, isBotUserAgent } = require('../lib/botUserAgent.ts');

const read = (p) => fs.readFileSync(path.join(__dirname, '..', p), 'utf8');

const withUa = (ua, fn) => {
  const real = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  Object.defineProperty(globalThis, 'navigator', { value: { userAgent: ua }, configurable: true });
  try {
    return fn();
  } finally {
    if (real) Object.defineProperty(globalThis, 'navigator', real);
    else delete globalThis.navigator;
  }
};

const CRAWLERS = {
  googlebotSmartphone: 'Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
  googlebotDesktop: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Googlebot/2.1; +http://www.google.com/bot.html) Chrome/156.0.0.0 Safari/537.36',
  bingbot: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm) Chrome/156.0.0.0 Safari/537.36',
  gptbot: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.2; +https://openai.com/gptbot)',
  claudebot: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0; +claudebot@anthropic.com)',
  perplexitybot: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)',
};
const PEOPLE = {
  iphoneSafari: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1',
  androidChrome: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Mobile Safari/537.36',
  windowsChrome: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36',
  // A real person on a locked-down old desktop Chrome: still counted.
  oldWindowsChrome: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  macSafari: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15',
};

test('named crawlers are caught, and the server already drops them', () => {
  for (const [name, ua] of Object.entries(CRAWLERS)) {
    assert.strictEqual(withUa(ua, isCrawlerBrowser), true, name);
    assert.strictEqual(isBotUserAgent(ua), true, `${name}: server should drop it too`);
  }
});

test('real browsers are never caught, old desktop Chrome included', () => {
  for (const [name, ua] of Object.entries(PEOPLE)) assert.strictEqual(withUa(ua, isCrawlerBrowser), false, name);
});

test('only the funnel beacon is skipped, and only for crawlers', () => {
  assert.match(read('lib/funnel.ts'), /isInternalBrowser\(\) \|\| isCrawlerBrowser\(\)\) return;/);
  // The country lookup and the local price are untouched: they can change what a page shows.
  assert.doesNotMatch(read('components/AnalyticsConsent.tsx'), /isCrawlerBrowser|isBotBrowser/);
  assert.doesNotMatch(read('lib/localPrice.ts'), /isCrawlerBrowser|isBotBrowser/);
});

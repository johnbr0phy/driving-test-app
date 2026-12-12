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

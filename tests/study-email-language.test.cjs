require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const Module = require('node:module');
const { parse } = require('next/dist/compiled/node-html-parser');
const { LANGUAGES } = require('../i18n/index.ts');
const { voiceFor } = require('../lib/email-voice.ts');
const { exitQuestionEmail, exitQuestionSubject, topPrepperEmail, topPrepperSubject } = require('../lib/email-templates.ts');
const { studyEmailCopy } = require('../lib/studyEmailCopy.ts');
const { getQuestionsData } = require('../lib/testGenerator.ts');
const { classQuestionLookup } = require('../lib/server/classQuestions.ts');
require('../lib/banks/huhorgasz.ts');

const v = voiceFor('dmv');
const question = { question: '2 < 3?', options: ['<X>', 'Y'], answer: 'Y', explanation: 'X & Y', isCorrect: true };
const progress = { answers: 12345, pct: 93 };

test('review and progress messages localize the entire review card, inbox, numbers and links', () => {
  for (const { code: lang } of LANGUAGES) {
    const { copy } = studyEmailCopy(lang);
    const rank = { ...progress, lang };
    const subject = topPrepperSubject(rank);
    const html = topPrepperEmail(v, rank);
    const pct = (rank.pct / 100).toLocaleString(lang, { style: 'percent' });
    assert.ok(subject.includes(pct), lang);
    assert.ok(html.includes(rank.answers.toLocaleString(lang)), lang);
    assert.ok(html.includes('utm_campaign=top_prepper'));
    assert.doesNotMatch(html, /[?&]unlock=|Premium|\{(?:count|pct|name)\}/);
    const check = (markup, title) => {
      const message = parse(markup);
      assert.equal(message.querySelector('html').getAttribute('lang'), lang);
      assert.equal(message.querySelector('title').text, title);
      const unsubscribe = message.querySelectorAll('a').find(a => a.getAttribute('href').includes('/unsubscribe?'));
      const url = new URL(unsubscribe.getAttribute('href'));
      assert.equal(url.searchParams.get('lang') || 'en', lang);
      assert.equal(url.searchParams.get('token'), '{{unsubscribeToken}}');
      if (lang !== 'en') {
        assert.doesNotMatch(message.text, /Correct answer|correct last time|Explanation|your practice|Keep Practicing|John from Tigertest|Good luck|Cheers,|practice questions|out-practiced|Unsubscribe|Privacy Policy/i);
      }
      return message;
    };
    const message = check(html, subject);
    assert.ok(message.querySelector('body').text.includes(pct), lang);
    if (copy) assert.equal(message.querySelector('[data-email-preheader]').text, copy.rankPreview);
    for (const isCorrect of [true, false]) {
      const request = { ...question, isCorrect, lang };
      const review = check(exitQuestionEmail(v, request), exitQuestionSubject(request, v));
      assert.equal(review.querySelector('h2').text, question.question);
      assert.ok(review.text.includes(question.options[0]) && review.text.includes(question.explanation));
      assert.equal(review.querySelectorAll('x').length, 0);
      assert.ok(review.querySelector('a').getAttribute('href').includes('utm_campaign=exit_question'));
      if (copy) {
        assert.equal(review.querySelector('[data-email-preheader]').text, copy.reviewPreview);
        for (const label of [copy.answer, copy.explanation, isCorrect ? copy.badgeRight : copy.badgeWrong]) {
          assert.ok(review.querySelector('[data-question-review]').text.includes(label), lang);
        }
      }
    }
  }
  assert.equal(topPrepperSubject({ ...progress, lang: 'constructor' }), topPrepperSubject(progress));
  assert.equal(exitQuestionEmail(v, { ...question, lang: 'xx' }), exitQuestionEmail(v, question));
});

// Keep the real language- and state-specific banks. Only the two queries and
// the delivery function are stubbed, so the real prefilters are exercised.
const now = Date.now();
const daysAgo = n => new Date(now - n * 86400_000).toISOString();
const original = Module._load;
const cron = require('../lib/cron-email.ts');
let users, batch, exit, top;
try {
  Module._load = function (name, parent, main) {
    if (name === '@/lib/server/classBanksAll') return {};
    if (name === '@/lib/firebase-admin') return { getAdminDb: () => ({
      collection: () => ({ select: () => ({ get: async () => ({
        docs: [1, 2, 3, 4, 200].map(n => ({ data: () => ({ _stats: { trainingQuestionsAnswered: n } }) })),
      }) }) }),
    }) };
    if (name === '@/lib/cron-email') return {
      ...cron, verifyCronSecret: () => true, buildAuthMap: async () => new Map(),
      getEligibleUsers: async (_auth, _legacy, _inactive, filter) => users.filter(u =>
        typeof filter === 'function' ? filter(u) : filter.matches(u, u.raw)),
      processBatch: async options => { batch = options; return { attempted: 0 }; },
    };
    return original.call(this, name, parent, main);
  };
  exit = require('../app/api/cron/exit-question/route.ts').GET;
  top = require('../app/api/cron/top-prepper/route.ts').GET;
} finally { Module._load = original; }
const req = { nextUrl: new URL('https://example.org/') };
const user = (uid, language, fields = {}, ids = ['U-001', 'U-002', 'U-003']) => ({
  uid, language, email: uid + '@example.invalid', lastEmailSent: null, emailsSent: [],
  lastUpdated: new Date(daysAgo(5)), lastActiveAt: new Date(daysAgo(5)),
  raw: { language, lastUpdated: daysAgo(5), selectedState: 'CA', completedTests: [], ...fields,
    trainingAnswerHistory: ids.map((questionId, i) => ({ questionId, answeredAt: daysAgo(7 - i), isCorrect: false })),
  },
});

test('one review batch separates languages by bank, skips missing text or media and rechecks live preferences', async () => {
  process.env.EXIT_QUESTION_CAMPAIGN = 'send';
  const hungarian = ['HUHORG-JOG-001', 'HUHORG-JOG-002', 'HUHORG-JOG-003'];
  users = [
    user('spanish', 'es'), user('english', 'en'), user('chinese', 'zh'),
    user('hungarian', 'en', { region: 'HU' }, hungarian),
    user('other', 'hu'), user('mismatch', 'es', { testLanguages: { dmv: 'en' } }),
    user('unavailable', 'zh', { selectedState: 'FL' }),
    user('fallback', 'zh', {}, ['U-001', 'U-002', 'FL-001']),
    user('image', 'hu', {}, [...hungarian.slice(0, 2), 'HUHORG-HAL-001']),
  ];
  assert.equal((await exit(req)).status, 200);
  assert.deepEqual(batch.users.map(u => u.uid), ['spanish', 'english', 'chinese', 'hungarian']);
  for (const u of batch.users) {
    const lang = u.uid === 'hungarian' ? 'hu' : u.language;
    const html = parse(batch.template(u));
    const text = lang === 'hu' ? classQuestionLookup('huhorgasz', 'hu')(hungarian[2]) :
      getQuestionsData(lang).find(q => q.questionId === 'U-003');
    assert.equal(html.querySelector('html').getAttribute('lang'), lang);
    assert.equal(html.querySelector('h2').text, text.question);
    assert.ok(html.text.includes(text.explanation));
    assert.equal(html.querySelector('title').text, batch.subject(u));
    assert.equal(batch.eligible(u.raw, u), true);
  }
  const spanish = batch.users[0];
  assert.equal(batch.eligible({ ...spanish.raw, language: 'en' }, spanish), false);
  assert.equal(batch.eligible({ ...spanish.raw, testLanguages: { dmv: 'en' } }, spanish), false);
});

test('progress campaign keeps real percentile, claim checks and once-only rules in a non-English session', async () => {
  process.env.TOP_PREPPER_CAMPAIGN = 'send';
  const fields = {
    _stats: { trainingQuestionsAnswered: 200 },
    paywallHits: { stats: { lastAt: daysAgo(2), location: 'huhorgasz_stats' } },
  };
  users = [
    user('u', 'hu', fields),
    user('held', 'hu', { ...fields, topPrepper: { group: 'holdout' } }),
    user('paid', 'hu', { ...fields, subscription: { isPremium: true } }),
  ];
  assert.equal((await top(req)).status, 200);
  assert.deepEqual(batch.users.map(u => u.uid), ['u']);
  const u = batch.users[0];
  assert.equal(batch.subject(u), topPrepperSubject({ lang: 'hu', answers: 200, pct: 80 }));
  assert.match(batch.template(u), /<html lang="hu">/);
  assert.match(batch.template(u), /200 gyakorlókérdésre/);
  assert.equal(batch.eligible(u.raw, u), true);
  assert.equal(batch.eligible({ ...u.raw, language: 'de' }, u), false);
  assert.equal(batch.eligible({ ...u.raw, topPrepper: { group: 'sent' } }, u), false);
});

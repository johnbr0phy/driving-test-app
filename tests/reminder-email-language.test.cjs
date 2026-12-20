require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const Module = require('node:module');
const { parse } = require('next/dist/compiled/node-html-parser');
const { LANGUAGES } = require('../i18n/index.ts');
const { voiceFor } = require('../lib/email-voice.ts');
const { EMAIL_TEMPLATES } = require('../lib/email-templates.ts');
const { REMINDER_CAMPAIGNS, reminderInbox, reminderCopy, emailPremiumBenefits } = require('../lib/reminderEmailCopy.ts');
const { uidFromToken } = require('../lib/unsubscribe.ts');
const cron = require('../lib/cron-email.ts');

const routes = {
  firstTestReminder: 'first-test-reminder', secondTestNudge: 'second-test-nudge',
  paywallAbandon: 'paywall-abandon', reengagement: 'reengagement',
  superAmazingUnlocked: 'super-amazing', inactiveShareRequest: 'inactive-share-request',
};

// Capture the real batch callbacks without querying an audience or sending mail.
const original = Module._load;
const jobs = {};
const batches = {};
try {
  Module._load = function (name, parent, main) {
    if (name === '@/lib/cron-email') return {
      ...cron, verifyCronSecret: () => true, buildAuthMap: async () => new Map(),
      getEligibleUsers: async () => [],
      processBatch: async options => { batches[options.emailKey] = options; return { attempted: 0 }; },
    };
    return original.call(this, name, parent, main);
  };
  for (const [key, path] of Object.entries(routes)) jobs[key] = require(`../app/api/cron/${path}/route.ts`).GET;
} finally { Module._load = original; }

test('all six study campaigns localize subject, preview, card, actions and signed footer for each recipient', async () => {
  process.env.EMAIL_UNSUBSCRIBE_SECRET = 'local-test-only';
  const voice = voiceFor('huhorgasz');
  for (const [key, run] of Object.entries(jobs)) {
    assert.equal((await run({})).status, 200);
    const batch = batches[key];
    const headings = new Set();
    for (const { code: lang } of LANGUAGES) {
      const label = lang === 'en' ? 'Practice Test 3' : 'Legacy English label';
      const user = {
        raw: lang === 'hu' ? { region: 'HU', language: 'en' } : { language: lang },
        voice, questionsAnswered: 30, lastPaywallHit: { itemId: 'exam_huhorgasz_test_3', label },
      };
      const subject = batch.subject(user);
      const expected = reminderInbox(key, voice, lang, label);
      assert.equal(subject, expected.subject);
      assert.doesNotMatch(subject, /[\r\n]/);
      assert.ok([...subject].length <= 70);
      const markup = cron.buildHtml(batch.template(user), 'test-user', batch.extras?.(user));
      const message = parse(markup);
      assert.equal(message.querySelector('html').getAttribute('lang'), lang);
      assert.equal(message.querySelector('[data-email-preheader]').text, expected.preheader);
      assert.doesNotMatch(markup, /\{\{|undefined|Legacy English label/);
      const heading = message.querySelector('h1').text;
      assert.ok(heading);
      headings.add(heading);
      const links = message.querySelectorAll('a').map(a => new URL(a.getAttribute('href')));
      const unsubscribe = links.find(u => u.pathname === '/unsubscribe');
      assert.equal(uidFromToken(unsubscribe.searchParams.get('token')), 'test-user');
      assert.equal(unsubscribe.searchParams.get('lang') || 'en', lang);
      const tracked = links.filter(u => u.searchParams.get('utm_campaign') === REMINDER_CAMPAIGNS[key]);
      assert.equal(tracked[0].pathname, key === 'inactiveShareRequest' ? '/' : voice.dashboardPath);
      if (key === 'secondTestNudge') assert.equal(tracked[1].pathname, voice.statsPath);
      if (lang === 'en') continue;
      assert.equal(message.querySelector('title').text, subject);
      assert.ok(subject.includes(voice.shortName));
      assert.doesNotMatch(message.text, /Good luck|Next study step|You have started|practice test|Your practice|Premium adds|full stats|Continue Practicing|Open Practice|You completed|Visit Tigertest|Unsubscribe|Privacy Policy/i);
      if (key === 'paywallAbandon' && lang === 'hu') {
        assert.match(message.text, /Teszt 3/);
        assert.match(message.text, /10 halfotóval/);
      }
    }
    assert.equal(headings.size, LANGUAGES.length);
    assert.equal(EMAIL_TEMPLATES[key](voice, 'constructor'), EMAIL_TEMPLATES[key](voice));
  }
});

test('SAT guidance, stats access and paid content reflect the exam in each language', () => {
  for (const { code: lang } of LANGUAGES) {
    if (lang === 'en') continue;
    const { copy, t } = reminderCopy(lang);
    const sat = voiceFor('sat');
    const second = parse(EMAIL_TEMPLATES.secondTestNudge(sat, lang)).text;
    assert.ok(parse(EMAIL_TEMPLATES.firstTestReminder(sat, lang)).text.includes(copy.sat));
    assert.ok(second.includes(copy.plan));
    assert.ok(!second.includes(copy.statsNote));
    assert.ok(parse(EMAIL_TEMPLATES.secondTestNudge(voiceFor('ccma'), lang)).text.includes(copy.statsNote));
    assert.deepEqual(emailPremiumBenefits(sat, lang), []);
    const dmv = emailPremiumBenefits(voiceFor('dmv'), lang).join(' ');
    for (const label of copy.dmv) assert.ok(dmv.includes(label));
    assert.ok(!emailPremiumBenefits(voiceFor('ccma'), lang).join(' ').includes(copy.dmv[0]));
    const nclex = emailPremiumBenefits(voiceFor('nclex'), lang);
    assert.ok(nclex.includes(t('testCard.test') + ' 2'));
    assert.equal(emailPremiumBenefits(voiceFor('asvab'), lang).length, 1, 'drills only');
    const hostile = { ...voiceFor('ccma'), shortName: '<ScRiPt>&' };
    const benefits = parse(emailPremiumBenefits(hostile, lang).join(' '));
    assert.equal(benefits.querySelector('script'), null);
    assert.ok(benefits.text.includes(hostile.shortName));
  }
});

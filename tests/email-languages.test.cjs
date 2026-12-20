require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { parse } = require('next/dist/compiled/node-html-parser');
const { LANGUAGES } = require('../i18n/index.ts');
const { testRequest, testRequestLabels } = require('../i18n/testRequest.ts');
const { emailLanguageForUser, emailGreeting } = require('../lib/emailLanguage.ts');
const { announcementInbox } = require('../lib/announcementEmailCopy.ts');
const { voiceFor } = require('../lib/email-voice.ts');
const { welcomeInbox } = require('../lib/welcomeEmailCopy.ts');
const { EMAIL_TEMPLATES, tigerTimeEmail, reportReplyEmail } = require('../lib/email-templates.ts');
const { TEST_REQUEST_PICKS } = require('../lib/test-requests.ts');
const { reportReplyCopy } = require('../lib/reportReplyCopy.ts');
const { tigerTimeEmailCopy } = require('../lib/tigerTimeEmailCopy.ts');
const { buildHtml } = require('../lib/cron-email.ts');
const { uidFromToken } = require('../lib/unsubscribe.ts');

test('account language follows the UI, including legacy picks and cookie-only defaults', () => {
  for (const { code } of LANGUAGES) {
    assert.equal(emailLanguageForUser({ language: code, languageChosen: true, region: 'HU' }), code);
    assert.equal(emailLanguageForUser({ language: 'en', languageChosen: false, emailLanguage: code }), code);
    assert.equal(emailLanguageForUser({}, code), code);
    assert.ok(emailGreeting(code, '<a>$&').includes('&lt;a&gt;$&amp;'));
  }
  assert.equal(emailLanguageForUser({ language: 'en', region: 'HU', emailLanguage: 'de' }), 'hu');
  assert.equal(emailLanguageForUser({ language: 'es', region: 'HU' }), 'es');
  assert.equal(emailLanguageForUser({ language: 'en', languageChosen: false }, 'hu'), 'hu');
  assert.equal(emailLanguageForUser({ language: 'en', languageChosen: true }, 'hu'), 'en');
  for (const invalid of [undefined, 'constructor', '__proto__', ['hu'], '<img>']) {
    assert.equal(emailLanguageForUser({ language: invalid, emailLanguage: invalid, region: invalid }), 'en');
    assert.equal(reportReplyCopy(invalid).lang, 'en');
    assert.equal(tigerTimeEmailCopy(invalid).lang, 'en');
  }
});

test('a published local exam name follows the language of the message and retains its dashboard', () => {
  const v = voiceFor('esdgt');
  const html = EMAIL_TEMPLATES.welcome(v, 'es');
  assert.match(welcomeInbox(v, 'es', false).subject, /Test DGT/);
  assert.ok(html.includes('TEST DGT') && html.includes(v.dashboardPath));
  assert.ok(!html.includes(v.shortName));
});

test('localized announcements, transactional footers, feedback links and signed opt-outs agree in all languages', () => {
  process.env.EMAIL_UNSUBSCRIBE_SECRET = 'test-only';
  const voice = voiceFor('dmv');
  for (const { code: lang } of LANGUAGES) {
    const privacy = reportReplyCopy(lang).copy.privacy;
    for (const key of ['newTests', 'quizzesLaunch']) {
      const { subject, preheader } = announcementInbox(key, lang);
      const html = buildHtml(EMAIL_TEMPLATES[key](voice, lang), 'offline');
      const dom = parse(html);
      assert.equal(dom.querySelector('html').getAttribute('lang'), lang);
      assert.equal(dom.querySelector('title').text, subject);
      assert.equal(dom.querySelector('[data-email-preheader]').text, preheader);
      assert.ok(dom.text.includes(privacy));
      if (lang !== 'en') {
        assert.notEqual(subject, announcementInbox(key, 'en').subject);
        assert.doesNotMatch(dom.text, / YOUR NEXT|PRACTICE|Privacy Policy|Unsubscribe|because you chose|run by John|Good luck|What should we build/);
      }
      const links = dom.querySelectorAll('a').map(a => new URL(a.getAttribute('href')));
      const optOut = links.find(u => u.pathname === '/unsubscribe');
      assert.equal(uidFromToken(optOut.searchParams.get('token')), 'offline');
      assert.equal(optOut.searchParams.get('lang'), lang);
      if (key === 'newTests') {
        const choices = links.filter(u => u.pathname === '/api/feedback/test-request');
        assert.equal(choices.length, TEST_REQUEST_PICKS.length);
        const labels = testRequestLabels(lang);
        assert.ok(testRequest[lang].error && testRequest[lang].saved);
        for (const u of choices) {
          assert.equal(u.searchParams.get('lang'), lang);
          assert.equal(uidFromToken(u.searchParams.get('t')), 'offline');
          assert.ok(dom.text.includes(labels[u.searchParams.get('pick')]));
        }
      } else {
        assert.ok(links.some(u => u.pathname === '/create'));
        assert.ok(html.includes('ChatGPT') && html.includes('Claude'));
      }
    }
    for (const html of [
      tigerTimeEmail(voice, { lang, firstName: null, day: '2026-01-01', correct: 110 }),
      reportReplyEmail(voice, { lang, outcome: 'removed', question: '', answer: '', explanation: '' }),
    ]) {
      const dom = parse(html);
      assert.equal(dom.querySelector('html').getAttribute('lang'), lang);
      assert.ok(dom.text.includes(privacy));
      assert.doesNotMatch(html, /unsubscribeToken/);
      if (lang !== 'en') assert.doesNotMatch(html, /PRACTICE|practice tiger|Privacy Policy|run by John/);
    }
  }
});

test('teacher messages localize missing names and DMV labels, preserving teacher names', () => {
  const { inviteAuthor } = require('../lib/server/classInviteCopy.ts');
  const { classExamNameById } = require('../lib/classes.ts');
  for (const { code } of LANGUAGES) {
    assert.equal(inviteAuthor(code, 'Lee'), 'Lee');
    const fallback = inviteAuthor(code, '');
    assert.ok(fallback);
    if (code !== 'en') {
      assert.notEqual(fallback, 'Your colleague');
      assert.equal(classExamNameById('dmv', 'CA', code), 'DMV (CA)');
    }
  }
});

test('a localized receipt explains the steps for the exam being purchased', () => {
  const html = EMAIL_TEMPLATES.purchaseWelcome(voiceFor('huhorgasz'), 'hu');
  assert.match(html, /10 halfotóval/);
  assert.doesNotMatch(html, /DMV/);
});

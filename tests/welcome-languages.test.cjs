require('tsx/cjs');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const Module = require('node:module');
const { LANGUAGES } = require('../i18n/index.ts');
const { emailGreeting } = require('../lib/emailLanguage.ts');
const { emailPreheader } = require('../lib/email-inbox.ts');
const { WELCOME_COPY } = require('../lib/welcomeEmailCopy.ts');

let user, payload, signup, sendWelcome;
const account = {
  displayName: 'Zoë<&$& Test', email: 'test@example.org',
  metadata: { creationTime: new Date().toISOString() },
};
const ref = { get: async () => ({ data: () => user }) };
const db = {
  collection: () => ({ doc: () => ref }),
  runTransaction: async (fn) => fn({ get: (r) => r.get(), set: (_, data) => Object.assign(user, data) }),
};
const auth = {
  verifyIdToken: async () => ({ uid: 'test' }),
  getUser: async () => account,
};
const oldLoad = Module._load;
try {
  Module._load = function (request, parent, main) {
    if (request === '@/lib/firebase-admin') return { getAdminDb: () => db, getAdminAuth: () => auth };
    if (request === '@/lib/server/durableEmail') return {
      marketingAllowed: (data) => data.emailConsent === true && data.unsubscribed !== true,
      sendDurableEmail: async (options) => { payload = options.payload; return 'sent'; },
    };
    return oldLoad.call(this, request, parent, main);
  };
  signup = require('../app/api/send-welcome-email/route.ts').POST;
  sendWelcome = require('../lib/server/welcomeEmail.ts').sendWelcomeEmail;
} finally { Module._load = oldLoad; }

process.env.EMAIL_UNSUBSCRIBE_SECRET = 'test-only';
async function send(body, initial = {}) {
  user = { ...initial };
  payload = null;
  const result = await signup(new Request('https://www.tigertest.io/api/send-welcome-email', {
    method: 'POST', headers: { authorization: 'Bearer valid' },
    body: JSON.stringify({ userId: 'test', emailConsent: true, ...body }),
  }));
  assert.equal(result.status, 200);
  return payload;
}

test('learner and teacher welcomes use the interface language on the first request and the backstop', async () => {
  for (const { code } of LANGUAGES) {
    for (const teacher of [true, false]) {
      const signupUrl = teacher ? '/signup?redirect=/teach/new' : '/signup?redirect=/ccma/dashboard';
      const { subject, html, headers, kind } = await send({ language: code, languageChosen: true, signupUrl });
      assert.equal(user.language, code);
      assert.equal(user.languageChosen, true);
      assert.ok(html.includes(`<html lang="${code}">`));
      assert.ok(html.includes(`<title>${subject}</title>`));
      assert.ok(html.includes(emailGreeting(code, 'Zoë<&$&')));
      assert.doesNotMatch(html, /{{greeting}}|{{unsubscribeToken}}|Zoë</);
      assert.equal(kind, teacher ? 'transactional' : 'campaign');
      if (teacher) {
        assert.match(html, /\/teach\/new\?/);
        assert.doesNotMatch(html, /unsubscribe\?token|CCMA/);
        assert.equal(headers, undefined);
      } else {
        assert.match(html, /\/ccma\/dashboard\?/);
        assert.match(subject, /CCMA/);
        assert.match(html, /unsubscribe\?token=v1\./);
        assert.ok(headers['List-Unsubscribe'].includes('&lang=' + code));
      }
      if (code !== 'en') {
        const c = WELCOME_COPY[code];
        assert.ok(html.includes(emailPreheader(teacher ? c.setupPreview : c.preview)));
        assert.ok(html.includes(teacher ? c.steps[1] : c.review));
        assert.ok(html.includes(teacher ? c.create : c.take));
        assert.doesNotMatch(html, /Your first|Make your first class|Good luck|Your Tigertest teacher account|Fear not/);
      }
      payload = null;
      assert.deepEqual(await sendWelcome('test'), { ok: true });
      assert.equal(payload.subject, subject);
      assert.equal(payload.html, html);
    }
  }
});

test('country defaults, stored choices, malformed language and campaign consent are kept separate', async () => {
  const country = { language: 'hu', languageChosen: false };
  const { html, subject } = await send(country);
  assert.equal(user.emailLanguage, 'hu');
  assert.equal(user.language, undefined);
  assert.equal(subject, WELCOME_COPY.hu.welcome);
  assert.match(html, /Keresd meg a vizsgádat/);
  assert.match(html, /\/tests\?/);
  assert.doesNotMatch(html, /DMV|unknown/);
  assert.match((await send(country, { language: 'pl' })).html, /<html lang="pl">/);
  assert.match((await send(country, { language: 'en', languageChosen: true })).html, /<html lang="en">/);
  assert.match((await send({ language: 'constructor', languageChosen: true })).html, /<html lang="en">/);
  assert.equal(user.language, undefined);
  assert.equal(await send(country, { emailConsent: false }), null);
  assert.equal(await send(country, { unsubscribed: true }), null);
});

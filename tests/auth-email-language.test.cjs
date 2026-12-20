// Exercise the actual AuthProvider handlers without network traffic or an account.
require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const Module = require('node:module');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const { LANGUAGES } = require('../i18n/index.ts');
const { emailPageLanguage, interfaceLanguageChoice, firebaseEmailLanguage } = require('../lib/language.ts');

const initial = { language: 'en', languageChosen: false, region: null };

test('interface language preserves deliberate choices and separates defaults from test languages', t => {
  t.after(() => { delete global.document; });
  global.document = { cookie: 'tt-region=HU' };
  assert.deepEqual(interfaceLanguageChoice({ ...initial, testLanguages: { dmv: 'es' } }), { language: 'hu', languageChosen: false });
  assert.deepEqual(interfaceLanguageChoice({ ...initial, region: 'DE' }), { language: 'de', languageChosen: false });
  assert.deepEqual(interfaceLanguageChoice({ ...initial, languageChosen: true }), { language: 'en', languageChosen: true });
  assert.deepEqual(interfaceLanguageChoice({ ...initial, language: 'vi' }), { language: 'vi', languageChosen: true });
  global.document.cookie = 'tt-lang=es; tt-region=HU';
  assert.deepEqual(interfaceLanguageChoice(initial), { language: 'es', languageChosen: true });
  assert.deepEqual(interfaceLanguageChoice({ ...initial, language: 'ko' }), { language: 'ko', languageChosen: true });
  global.document.cookie = 'tt-lang=%zz; tt-region=BR';
  assert.equal(firebaseEmailLanguage(initial), 'pt-BR');
  global.document.cookie = 'tt-lang=constructor; tt-region=constructor';
  assert.deepEqual(interfaceLanguageChoice(initial), { language: 'en', languageChosen: false });
  global.document = { get cookie() { throw new Error('Blocked by browser'); } };
  assert.equal(firebaseEmailLanguage(initial), 'en');
});

test('email links can select the page language only on the intended destinations', () => {
  for (const path of ['/unsubscribe', '/request-test']) {
    for (const { code } of LANGUAGES) assert.equal(emailPageLanguage(path, '?lang=' + code), code);
    for (const query of ['', '?lang=', '?lang=constructor', '?lang=__proto__', '?lang=toString', '?lang=xx']) assert.equal(emailPageLanguage(path, query), null);
  }
  for (const path of ['/login', '/signup', '/teach', '/hu', '/test/1']) {
    assert.equal(emailPageLanguage(path, '?lang=es'), null);
  }
});

test('Firebase verification, reset and immediate welcome use the interface language at the time of each action', async t => {
  const auth = { currentUser: { uid: 'guest', getIdToken: async () => 'offline' } };
  let verification, reset, welcome, actions, account = { ...initial };
  const useStore = select => select(account);
  useStore.getState = () => account;
  const originalLoad = Module._load;
  const originalFetch = global.fetch;
  t.after(() => { global.fetch = originalFetch; delete global.React; });
  global.React = React;
  global.fetch = async (path, options) => {
    assert.equal(path, '/api/send-welcome-email');
    assert.equal(options.keepalive, true);
    welcome = JSON.parse(options.body);
  };
  try {
    Module._load = function(request, ...rest) {
      if (request === '@/lib/firebase') return { auth };
      if (request === '@/lib/funnel') return { trackFunnelSignup() {} };
      if (request === '@/components/AccountConflictDialog') return { AccountConflictDialog: () => null };
      if (request === '@/store/useStore') return { useStore };
      if (request === '@/lib/dailyRankClient' || request === '@/lib/enrollment') return {};
      if (request === 'firebase/auth') return {
        createUserWithEmailAndPassword: async () => ({ user: auth.currentUser }),
        sendEmailVerification: async () => { verification = auth.languageCode; },
        sendPasswordResetEmail: async instance => { reset = instance.languageCode; },
      };
      return originalLoad.call(this, request, ...rest);
    };
    const { AuthProvider, useAuth } = require('../contexts/AuthContext.tsx');
    function Probe() { actions = useAuth(); return null; }
    renderToStaticMarkup(React.createElement(AuthProvider, null, React.createElement(Probe)));
  } finally { Module._load = originalLoad; }
  for (const { code } of LANGUAGES) {
    account = { ...initial, language: code, languageChosen: true };
    verification = reset = welcome = null;
    const expected = ({ nb: 'no', pt: 'pt-PT', zh: 'zh-CN' })[code] ?? code;
    await actions.signup();
    assert.equal(verification, expected);
    assert.equal(welcome.language, code);
    assert.equal(welcome.languageChosen, true);
    auth.languageCode = null;
    await actions.resetPassword();
    assert.equal(reset, expected);
  }
  account = { ...initial, region: 'HU' };
  await actions.signup();
  assert.equal(verification, 'hu');
  assert.equal(welcome.language, 'hu');
  assert.equal(welcome.languageChosen, false);
});

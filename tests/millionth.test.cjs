// Pins who wins the 1,000,000th question (lib/server/millionth.ts).
require('tsx/cjs');
const test = require('node:test');
const assert = require('node:assert/strict');

function fakeDb(docs) {
  const ref = (path) => ({ path });
  return {
    doc: ref,
    docs,
    async runTransaction(fn) {
      const writes = [];
      const tx = {
        async get(r) { const d = docs[r.path]; return { data: () => (d ? JSON.parse(JSON.stringify(d)) : undefined) }; },
        set(r, value, opts) { writes.push([r.path, value, opts]); },
      };
      const out = await fn(tx);
      for (const [path, value, opts] of writes) docs[path] = opts?.merge ? { ...(docs[path] || {}), ...value } : value;
      return out;
    },
  };
}

function freshModule() {
  const id = require.resolve('../lib/server/millionth.ts');
  delete require.cache[id];
  return require('../lib/server/millionth.ts');
}

test('seeds from the daily sum, skips guests and internal batches, crowns the first signed-in one, then stops', async () => {
  const { advanceMillionth, MILLIONTH_TARGET, MILLIONTH_DOC } = freshModule();
  // The daily sum already holds the first batch (the counter is bumped first).
  const db = fakeDb({ 'analytics/questions': { daily: { '2026-11-17': MILLIONTH_TARGET - 100, '2026-11-18': 50 } } });
  assert.equal(await advanceMillionth(db, { count: 50, uid: 'early', internal: false }), null);
  assert.equal(db.docs[MILLIONTH_DOC].count, MILLIONTH_TARGET - 50);
  // A guest crosses the line: nobody wins yet.
  assert.equal(await advanceMillionth(db, { count: 60, uid: null, internal: false }), null);
  assert.equal(db.docs[MILLIONTH_DOC].pending, true);
  // An internal account cannot win either.
  assert.equal(await advanceMillionth(db, { count: 1, uid: 'staff', internal: true }), null);
  const winner = await advanceMillionth(db, { count: 3, uid: 'learner', internal: false });
  assert.equal(winner.uid, 'learner');
  assert.equal(await advanceMillionth(db, { count: 3, uid: 'later', internal: false }), null);
  assert.equal(db.docs[MILLIONTH_DOC].winner.uid, 'learner');
});

test('the exact crossing batch wins when signed in, and an already-passed count crowns nobody', async () => {
  let m = freshModule();
  let db = fakeDb({ 'analytics/questions': { daily: { a: m.MILLIONTH_TARGET - 10 } } });
  await m.advanceMillionth(db, { count: 5, uid: 'u1', internal: false });
  const w = await m.advanceMillionth(db, { count: 20, uid: 'u2', internal: false });
  assert.equal(w.uid, 'u2');
  assert.equal(w.count, m.MILLIONTH_TARGET + 10);

  m = freshModule();
  db = fakeDb({ 'analytics/questions': { daily: { a: m.MILLIONTH_TARGET + 5 } } });
  assert.equal(await m.advanceMillionth(db, { count: 5, uid: 'u3', internal: false }), null);
  assert.equal(db.docs[m.MILLIONTH_DOC].missed, true);
});

test('the celebration and the note for existing Premium members follow all site languages', () => {
  const { LANGUAGES } = require('../i18n/index.ts');
  const { parse } = require('next/dist/compiled/node-html-parser');
  const { MILLIONTH_COPY } = require('../lib/millionthEmailCopy.ts');
  const { millionthEmail, millionthSubject, MILLIONTH_SUBJECT } = require('../lib/email-templates.ts');
  const { voiceFor } = require('../lib/email-voice.ts');
  const v = voiceFor('huhorgasz');
  assert.equal(millionthSubject('__proto__'), MILLIONTH_SUBJECT);
  assert.equal(MILLIONTH_SUBJECT, 'You answered our 1,000,000th question 🎉');
  for (const { code: lang } of LANGUAGES) {
    for (const alreadyPremium of [true, false]) {
      const copy = MILLIONTH_COPY[lang];
      const html = millionthEmail(v, { lang, alreadyPremium, firstName: alreadyPremium ? null : '<test>' });
      const page = parse(html);
      assert.equal(page.querySelector('html').getAttribute('lang'), lang);
      assert.equal(page.querySelector('title').text, millionthSubject(lang));
      assert.equal(page.querySelector('[data-email-preheader]').text, alreadyPremium ? copy.thanks : copy.preheader);
      assert.equal(html.includes('million-questions.jpg'), lang === 'en');
      assert.ok(page.text.includes(copy.footer));
      assert.equal(page.text.includes(copy.already), alreadyPremium);
      assert.equal(page.text.includes(copy.prize), !alreadyPremium);
      assert.equal(page.text.includes(copy.unlocks), !alreadyPremium);
      assert.ok(html.includes(v.dashboardPath) && html.includes('utm_campaign=millionth'));
      assert.doesNotMatch(html, /unsubscribe|<test>|\{name\}/i);
      if (!alreadyPremium) assert.ok(html.includes('&lt;test&gt;'));
      if (lang !== 'en') assert.doesNotMatch(page.text, /You answered our|Keep Practicing|Thanks for studying|Privacy Policy|Cheers,/);
    }
  }
});

test('the winner gets their localized transactional email and the owner still gets the internal notice', async () => {
  const Module = require('node:module');
  const original = Module._load;
  const sent = [];
  const db = fakeDb({ 'users/learner': { language: 'en', region: 'HU', primaryExam: 'huhorgasz' } });
  db.collection = path => ({ doc: uid => db.doc(path + '/' + uid) });
  let award;
  try {
    Module._load = function(name, parent, main) {
      if (name === '@/lib/firebase-admin') return {
        getAdminDb: () => db,
        getAdminAuth: () => ({ getUser: async () => ({ email: 'learner@example.invalid', displayName: 'Sample Name' }) }),
      };
      if (name === '@/lib/resend') return { sendEmail: async msg => { sent.push(msg); } };
      return original.call(this, name, parent, main);
    };
    award = freshModule().awardMillionth;
  } finally { Module._load = original; }
  await award('learner', { at: new Date().toISOString(), count: 1000000 });
  assert.equal(db.docs['users/learner'].subscription.grantedBy, 'millionth');
  assert.equal(sent.length, 2);
  const [learner, owner] = sent;
  assert.equal(learner.to, 'learner@example.invalid');
  assert.equal(learner.kind, 'transactional');
  assert.equal(learner.idempotencyKey, 'millionth-learner');
  assert.match(learner.subject, /egymilliomodik/);
  assert.match(learner.html, /<html lang="hu">/);
  assert.match(owner.subject, /^Millionth question:/);
});

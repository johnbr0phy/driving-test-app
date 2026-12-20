require('tsx/cjs');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test, beforeEach } = require('node:test');
const Module = require('node:module');
const { NextRequest } = require('next/server');

const HOUR = 3_600_000;
let classes, users, accounts, sends, written, outcome;
const snap = (rows) => ({ docs: rows.map((r) => ({ data: () => r })) });
const db = {
  collection: (name) => ({
    where: (field, op, value) => ({
      get: async () => snap(classes.filter((c) => (op === '==' ? c[field] === value : c[field] >= value))),
    }),
    doc: (id) => ({ get: async () => ({ data: () => (name === 'users' ? users[id] : undefined) }) }),
  }),
  doc: (p) => ({ set: async (data) => { written[p] = data; } }),
};
const oldLoad = Module._load;
let GET, hello;
try {
  Module._load = function (request, parent, main) {
    if (request === '@/lib/firebase-admin') return { getAdminDb: () => db, getAdminAuth: () => ({ getUser: async (uid) => accounts[uid] }) };
    if (request === '@/lib/server/durableEmail') {
      return { sendDurableEmail: async (o) => { if (outcome instanceof Error) throw outcome; sends.push(o); return outcome; } };
    }
    return oldLoad.call(this, request, parent, main);
  };
  GET = require('../app/api/cron/teacher-hello/route.ts').GET;
  hello = require('../lib/teacherHello.ts');
} finally {
  Module._load = oldLoad;
}

const NOW = hello.TEACHER_HELLO_SINCE + 30 * 24 * HOUR;
const ago = (h) => new Date(NOW - h * HOUR).toISOString();
const cls = (over = {}) => ({ teacherUid: 'doug', createdAt: ago(2), examId: 'techplus', teacherName: 'Doug Jones', school: 'Blue Ridge Community College', ...over });
const run = async (query = '', token = 'cron') => {
  const res = await GET(new NextRequest(`https://www.tigertest.io/api/cron/teacher-hello${query}`, { headers: { authorization: `Bearer ${token}` } }));
  return { status: res.status, body: await res.json() };
};

beforeEach(() => {
  process.env.CRON_SECRET = 'cron';
  Date.now = () => NOW;
  classes = [cls()];
  users = { doug: { emailConsent: true } };
  accounts = { doug: { email: 'doug@example.edu' } };
  sends = [];
  written = {};
  outcome = 'sent';
});

test('the email is John\'s wording, word for word', () => {
  const html = hello.teacherHelloEmail({ name: 'Doug Jones', examName: 'CompTIA Tech+', school: 'Blue Ridge Community College' });
  const paragraphs = [
    'Hi Doug,',
    "I'm John, and I built Tigertest. I saw you set up a CompTIA Tech+ class for Blue Ridge Community College. Thank you for giving it a try!",
    "Just a quick courtesy hello. If you'd like a hand getting set up, I'm happy to help. That could be getting the class link out to your students, walking through what the class page shows you, or adding more practice on a topic your students find hard.",
    "I'd also love to hear how it goes, and if anything feels confusing or missing.",
  ];
  assert.equal(html, `<div dir="ltr">${paragraphs.map((t) => `<p style="margin: 0 0 16px;">${t.replaceAll("'", '&#39;')}</p>`).join('\n')}
<p style="margin: 0;">Thanks,<br>John</p></div>`);
});

test('names, schools and articles read naturally', () => {
  for (const [raw, want] of [['Doug Jones', 'Doug'], ['Mrs. Brown', 'Mrs. Brown'], ['Mrs.McDonald', 'Mrs. McDonald'], ['Mr Kabir', 'Mr Kabir'],
    ['Professor Denham', 'Professor Denham'], ['C. Jones', 'C. Jones'], ['nandni upadhyay', 'Nandni'], ['Misha Lee', 'Misha'], ['ll', 'there'], ['', 'there'], [undefined, 'there']]) {
    assert.equal(hello.helloName(raw), want);
  }
  for (const want of ['a CompTIA Tech+', 'an NCLEX-RN', 'a STAAR English I', 'a GED', 'an EMT', 'a CNA', 'an MLS(ASCP)', 'a UK Driving', 'an Illinois DMV Permit Test', 'a SAT', 'an 11+', 'a NEET']) {
    assert.equal(hello.withArticle(want.replace(/^an? /, '')), want);
  }
  for (const school of ['', undefined, '..', 'll']) {
    assert.match(hello.teacherHelloEmail({ name: 'Ann', examName: 'CNA', school }), /set up a CNA class\. Thank you/);
  }
  assert.ok(!hello.teacherHelloEmail({ name: '<b>Ann', examName: 'CNA', school: 'A & <i>B school' }).includes('<i>'));
});

test('a first class gets one hello from john@tigertest.io', async () => {
  const { body } = await run();
  assert.deepEqual(body, { dry: false, due: 1, sent: 1, failed: 0 });
  const [o] = sends;
  assert.equal(o.emailKey, 'teacherHello');
  assert.equal(o.payload.to, 'doug@example.edu');
  assert.match(o.payload.from, /<john@tigertest\.io>$/);
  assert.equal(o.payload.replyTo, 'john@tigertest.io');
  assert.equal(o.payload.subject, 'Your CompTIA Tech+ class on Tigertest');
  assert.ok(written['globalStats/teacherHello'].updatedAt);
});

test('several classes made together are one hello, to the person who made them', async () => {
  classes = [cls({ teacherName: 'Pat Lee', ownerName: 'Doug Jones' }), cls({ createdAt: ago(1.9) })];
  await run();
  assert.equal(sends.length, 1);
  assert.match(sends[0].payload.html, /Hi Doug,/);
});

test('nobody else is mailed', async () => {
  const cases = {
    'too new': () => { classes = [cls({ createdAt: ago(0.5) })]; },
    'too old': () => { classes = [cls({ createdAt: ago(49) })]; },
    'not their first class': () => { classes.push(cls({ createdAt: ago(500) })); },
    'already sent': () => { users.doug.emailsSent = ['teacherHello']; },
    unsubscribed: () => { users.doug.unsubscribed = true; },
    'said no to emails': () => { users.doug.emailConsent = false; },
    internal: () => { accounts.doug.email = 'x@johnbrophy.net'; },
    disabled: () => { accounts.doug.disabled = true; },
  };
  for (const [name, setup] of Object.entries(cases)) {
    classes = [cls()]; users = { doug: { emailConsent: true } }; accounts = { doug: { email: 'doug@example.edu' } };
    setup();
    assert.equal((await run()).body.due, 0, name);
  }
  assert.equal(sends.length, 0);
  const before = { createdAt: new Date(hello.TEACHER_HELLO_SINCE - HOUR).toISOString(), teacherUid: 'a', examId: 'cna' };
  assert.equal(hello.helloClass([before], hello.TEACHER_HELLO_SINCE + HOUR), null, 'made before launch');
});

test('needs the cron secret, dry run sends nothing, a failed send is counted', async () => {
  assert.equal((await run('', 'wrong')).status, 401);
  assert.deepEqual((await run('?dry=1')).body, { dry: true, due: 1, sent: 0, failed: 0 });
  assert.equal(sends.length, 0);
  outcome = new Error('provider down');
  assert.deepEqual((await run()).body, { dry: false, due: 1, sent: 0, failed: 1 });
});

test('scheduled hourly and watched', () => {
  const read = (p) => fs.readFileSync(path.join(__dirname, '..', p), 'utf8');
  assert.ok(JSON.parse(read('vercel.json')).crons.some((c) => c.path === '/api/cron/teacher-hello'));
  assert.match(read('lib/server/ownerWatch.ts'), /globalStats\/teacherHello/);
});

test('personal notes use the class owner’s language and escape all names', async () => {
  const { WELCOME_COPY } = require('../lib/welcomeEmailCopy.ts');
  const { LANGUAGES } = require('../i18n/index.ts');
  const { emailGreeting } = require('../lib/emailLanguage.ts');
  for (const { code } of LANGUAGES.filter(l => l.code !== 'en')) {
    users.doug.language = code;
    classes = [cls({ school: 'A & <i>B school', teacherName: '' })];
    await run();
    const { subject, html } = sends.at(-1).payload;
    assert.ok(subject.includes(WELCOME_COPY[code].helloSubject));
    assert.match(subject, /CompTIA Tech\+/);
    assert.ok(html.includes(`lang="${code}"`));
    assert.ok(html.includes(emailGreeting(code)));
    assert.ok(html.includes(WELCOME_COPY[code].thanks));
    assert.match(html, /A &amp; &lt;i&gt;B school/);
    assert.match(html, /CompTIA Tech\+/);
    assert.doesNotMatch(html, /<i>|<a |<img |Hi there|I saw you set up|Thanks,/);
  }
});

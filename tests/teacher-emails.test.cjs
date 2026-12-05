// Teacher emails (lib/teacherEmails.ts, app/api/cron/teacher-emails): the
// weekly class summary and the one "no students yet" reminder.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
require('tsx/cjs');

const {
  buildTeacherSummary, summarizeClass, emptyReminderDue, isSummaryDay, classTeachers,
  QUIET_DAYS, EMPTY_AFTER_DAYS, EMPTY_UNTIL_DAYS, IDLE_NAMES,
} = require('../lib/teacherEmails.ts');
const { teacherWeeklyEmail, teacherWeeklySubject, emptyClassEmail, emptyClassSubject } = require('../lib/email-templates.ts');

const DAY = 86_400_000;
const now = Date.parse('2026-12-07T13:40:00Z'); // a Monday
const ago = (d) => new Date(now - d * DAY).toISOString();

test('summary: active this week, accuracy, weakest topic and idle names', () => {
  const s = summarizeClass({
    code: 'K7M2P', name: 'A+ Spring', examId: 'not-an-exam',
    members: [
      { name: 'Zoe', lastActive: ago(1), answered: 20, correct: 10, byCategory: { hw: { a: 12, c: 4 }, os: { a: 8, c: 6 } } },
      { name: 'Amir', lastActive: ago(9), answered: 10, correct: 8 },
      { name: 'Bea', lastActive: ago(1), answered: 0 }, // joined, never practiced
    ],
  }, now);
  assert.equal(s.students, 3);
  assert.equal(s.activeThisWeek, 1);
  assert.equal(s.accuracy, 60);
  assert.equal(s.weakestTopic, 'hw');
  assert.deepEqual(s.idleNames, ['Amir', 'Bea']);
  assert.equal(s.idleCount, 2);
  const many = summarizeClass({ code: 'X', name: 'X', examId: 'x', members: Array.from({ length: 9 }, (_, i) => ({ name: `S${i}` })) }, now);
  assert.equal(many.idleNames.length, IDLE_NAMES);
  assert.equal(many.idleCount, 9);
});

test('no summary when nobody practiced lately or no class has students', () => {
  const quiet = [{ code: 'A', name: 'A', examId: 'x', members: [{ name: 'S', lastActive: ago(QUIET_DAYS + 1), answered: 5 }] }];
  assert.equal(buildTeacherSummary(quiet, now), null);
  assert.equal(buildTeacherSummary([{ code: 'B', name: 'B', examId: 'x', members: [] }], now), null);
  const live = buildTeacherSummary([
    ...quiet,
    { code: 'C', name: 'C', examId: 'x', members: [{ name: 'T', lastActive: ago(2), answered: 3, correct: 3 }] },
    { code: 'D', name: 'D', examId: 'x', members: [] },
  ], now);
  assert.equal(live.classes.length, 2);
  assert.equal(live.classes[0].code, 'C', 'most active first');
  assert.deepEqual(live.emptyClasses, [{ code: 'D', name: 'D' }]);
});

test('the no-students reminder goes once, between day 3 and day 10', () => {
  assert.equal(EMPTY_AFTER_DAYS, 3);
  assert.equal(EMPTY_UNTIL_DAYS, 10);
  assert.ok(!emptyReminderDue({ createdAt: ago(2), memberCount: 0 }, now));
  assert.ok(emptyReminderDue({ createdAt: ago(4), memberCount: 0 }, now));
  assert.ok(!emptyReminderDue({ createdAt: ago(4), memberCount: 1 }, now));
  assert.ok(!emptyReminderDue({ createdAt: ago(4), memberCount: 0, emptyReminderAt: ago(1) }, now));
  assert.ok(!emptyReminderDue({ createdAt: ago(11), memberCount: 0 }, now));
  assert.ok(isSummaryDay(now));
  assert.ok(!isSummaryDay(now + DAY));
});

test('owners and co-teachers both get them', () => {
  const t = classTeachers({ teacherUid: 'o', teacherEmail: 'o@x.edu', coTeacherUids: ['c'], coTeachers: { c: { email: 'c@x.edu' } } });
  assert.deepEqual(t, [{ uid: 'o', email: 'o@x.edu' }, { uid: 'c', email: 'c@x.edu' }]);
});

test('emails link to full www URLs, escape names and carry the unsubscribe link', () => {
  const weekly = teacherWeeklyEmail({
    firstName: 'Doug',
    classes: [{ code: 'K7M2P', name: 'A+ <Spring>', examName: 'CompTIA A+', students: 12, activeThisWeek: 4, accuracy: 72, weakestTopic: 'Hardware', idleNames: ['Amir'], idleCount: 3 }],
    emptyClasses: [{ code: 'R4T9K', name: 'Network+' }],
  });
  assert.match(weekly, /href="https:\/\/www\.tigertest\.io\/teach\/classes\/K7M2P\?utm_/);
  assert.match(weekly, /href="https:\/\/www\.tigertest\.io\/teach\/classes\/R4T9K\?utm_/);
  assert.match(weekly, /Amir and 2 more/);
  assert.match(weekly, /unsubscribe\?token=\{\{unsubscribeToken\}\}/);
  assert.doesNotMatch(weekly, /<Spring>/);
  assert.equal(teacherWeeklySubject({ classes: [{ name: 'A', students: 12, activeThisWeek: 4 }, { name: 'B', students: 3, activeThisWeek: 1 }] }), 'Your classes this week: 5 of 15 students practiced');
  const empty = emptyClassEmail({ firstName: null, className: 'Network+', examName: 'CompTIA Network+', code: 'R4T9K' });
  assert.match(empty, /href="https:\/\/www\.tigertest\.io\/c\/R4T9K"/);
  assert.match(empty, /unsubscribe\?token=/);
  assert.match(emptyClassSubject({ className: 'Network+' }), /Network\+/);
  for (const html of [weekly, empty]) {
    assert.ok(!html.includes('—'));
    assert.match(html, /because you teach a class on Tigertest/);
  }
});

test('cron wiring: schedule, opt-out, heartbeat, watchdog and account deletion', () => {
  const vercel = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
  assert.ok(vercel.crons.some((c) => c.path === '/api/cron/teacher-emails'));
  const route = fs.readFileSync('app/api/cron/teacher-emails/route.ts', 'utf8');
  assert.match(route, /verifyCronSecret/);
  assert.match(route, /isUnsubscribed\(uid\)/);
  assert.match(route, /listUnsubscribeHeaders\(uid\)/);
  assert.match(route, /TEACHER_EMAILS_HEARTBEAT/);
  assert.match(fs.readFileSync('lib/server/ownerWatch.ts', 'utf8'), /id: "teacher-emails"/);
  assert.match(fs.readFileSync('app/api/account/delete/route.ts', 'utf8'), /collection\("teacherEmails"\)\.doc\(uid\)\.delete/);
});

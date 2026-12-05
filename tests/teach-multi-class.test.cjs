// Several classes per teacher (Dec 2026): batch create, the /teach overview
// numbers, co-teacher access and the co-teacher invite email.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
require('tsx/cjs');

const { cleanEmail, isInviteToken, MAX_CLASSES_PER_CREATE, classExamGroups } = require('../lib/classes.ts');
const { classOverviewStats, OVERVIEW_TOPIC_MIN_ANSWERS } = require('../lib/server/classOverview.ts');
const { classInviteEmail, classInviteSubject } = require('../lib/email-templates.ts');

test('the class picker gives every test a short name for default class names', () => {
  for (const g of classExamGroups()) for (const e of g.exams) assert.ok(e.shortName, e.id);
});

test('cleanEmail keeps real addresses, lowercased, and refuses the rest', () => {
  assert.equal(cleanEmail('  JonesD@School.EDU '), 'jonesd@school.edu');
  for (const bad of ['', 'nope', 'a@b', 'a b@c.d', '<x>@y.z', 42, null]) assert.equal(cleanEmail(bad), '', String(bad));
  assert.ok(isInviteToken('0123456789abcdef0123456789abcdef'));
  assert.ok(!isInviteToken('0123456789ABCDEF0123456789ABCDEF'));
  assert.ok(MAX_CLASSES_PER_CREATE >= 6, 'a program like A+, Net+, Sec+, Tech+ and two AWS classes fits in one go');
});

test('overview: students, active this week, accuracy and a weakest topic only once judged', () => {
  const now = Date.parse('2026-12-04T12:00:00Z');
  const recent = '2026-12-02T12:00:00Z';
  const old = '2026-11-01T12:00:00Z';
  const members = [
    { lastActive: recent, answered: 20, correct: 15, byCategory: { a: { a: 12, c: 6 }, b: { a: 8, c: 8 } } },
    { lastActive: old, answered: 10, correct: 9, byCategory: { a: { a: 2, c: 2 }, c: { a: 8, c: 1 } } },
    { lastActive: recent, answered: 0 }, // joined, never practiced
  ];
  const s = classOverviewStats('ABCDE', { examId: 'nope-not-an-exam' }, members, now);
  assert.equal(s.memberCount, 3);
  assert.equal(s.activeThisWeek, 1);
  assert.equal(s.answered, 30);
  assert.equal(s.correct, 24);
  // c is 1/8 but under the minimum; a is 8/14 with enough answers.
  assert.equal(OVERVIEW_TOPIC_MIN_ANSWERS, 10);
  assert.equal(s.weakestTopic, 'a');
  assert.equal(classOverviewStats('ABCDE', { examId: 'x' }, [], now).weakestTopic, null);
});

test('co-teachers can view and edit a class but not delete it or manage teachers', () => {
  const { classRole } = require('../lib/server/classAuth.ts');
  const doc = { teacherUid: 'owner1', coTeacherUids: ['co1'] };
  assert.equal(classRole(doc, 'owner1'), 'owner');
  assert.equal(classRole(doc, 'co1'), 'coteacher');
  assert.equal(classRole(doc, 'someone'), null);
  assert.equal(classRole({ teacherUid: 'owner1' }, 'co1'), null);
  const src = (f) => fs.readFileSync(f, 'utf8');
  assert.match(src('app/api/classes/[code]/report/route.ts'), /requireClassTeacher\(request, code\)/);
  const classRoute = src('app/api/classes/[code]/route.ts');
  assert.match(classRoute.slice(classRoute.indexOf('export async function PATCH')), /requireClassTeacher\(request, code\)/);
  assert.match(classRoute.slice(classRoute.indexOf('export async function DELETE')), /requireClassOwner\(request, code\)/);
  assert.match(src('app/api/classes/[code]/teachers/route.ts'), /requireClassTeacher\(request, code, \{ ownerOnly: true \}\)/);
  assert.match(src('app/api/account/delete/route.ts'), /coTeacherUids", "array-contains", uid/);
});

test('the invite email links to the full www invite URL and escapes names', () => {
  const html = classInviteEmail({
    inviterName: 'Doug <b>',
    className: 'A+ Spring',
    examName: 'CompTIA A+',
    school: 'Blue Ridge',
    url: 'https://www.tigertest.io/teach/invite/0123456789abcdef0123456789abcdef',
    classUrl: 'https://www.tigertest.io/c/K7M2P',
  });
  // The instructor can post the student link before accepting.
  assert.match(html, /href="https:\/\/www\.tigertest\.io\/c\/K7M2P"/);
  assert.match(html, /Practice for your CompTIA A\+ here/);
  assert.match(html, /href="https:\/\/www\.tigertest\.io\/teach\/invite\/0123456789abcdef0123456789abcdef\?utm_/);
  assert.doesNotMatch(html, /<b>/);
  assert.doesNotMatch(html, /unsubscribe\?token/);
  assert.ok(!html.includes('—'));
  assert.equal(classInviteSubject({ inviterName: 'Doug', className: 'A+' }), 'Doug invited you to co-teach A+ on Tigertest');
});

test('a class taught by someone else shows their name to students and keeps the creator as owner', () => {
  const { classOwnerName } = require('../lib/server/classInvites.ts');
  assert.equal(classOwnerName({ teacherName: 'Ms. Rivera' }), 'Ms. Rivera');
  assert.equal(classOwnerName({ teacherName: 'Mr. Chen', ownerName: 'Doug Jones' }), 'Doug Jones');
  const route = fs.readFileSync('app/api/classes/route.ts', 'utf8');
  assert.match(route, /teacherName: input\.teacherName \|\| teacherName/);
  assert.match(route, /ownerName: teacherName/);
  assert.match(route, /createClassInvite\(/);
  assert.match(fs.readFileSync('app/api/classes/[code]/teachers/route.ts', 'utf8'), /name: classOwnerName\(c\)/);
});

test('/teach cards say who teaches a class made for someone else and flag pending invites', () => {
  const route = fs.readFileSync('app/api/classes/route.ts', 'utf8');
  assert.match(route, /where\("invitedBy", "==", caller\.uid\)/);
  assert.match(route, /!i\.acceptedBy && i\.expiresAt > now/);
  const page = fs.readFileSync('app/teach/page.tsx', 'utf8');
  assert.match(page, /c\.taughtBy\(cl\.teacherName\)/);
  assert.match(page, /c\.invitePending/);
});

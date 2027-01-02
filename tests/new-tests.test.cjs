// Pins the rules of the /admin New tests tab (lib/newTests.ts) and that every
// exam has a launch date (lib/examLaunchDates.json, scripts/build-landing-dates.ts).
require('tsx/cjs');
const test = require('node:test');
const assert = require('node:assert/strict');
const { testPages, onTestPages, daysLive, dayMinus, sumSince, mostRecent } = require('../lib/newTests.ts');
const launchDates = require('../lib/examLaunchDates.json');
const { EXAMS } = require('../lib/exams.ts');
const { EXAMS_V2 } = require('../lib/v2/registry.ts');

test('a test owns its landings, app routes and topic pages, and nothing that only starts like them', () => {
  const pages = testPages(['/cdl-practice-test', '/es/examen-practica-cdl'], '/cdl', 'cdl');
  for (const p of ['/cdl-practice-test', '/CDL-Practice-Test/', '/es/examen-practica-cdl', '/cdl', '/cdl/dashboard', '/questions/cdl/air-brakes', '/cdl-practice-test?x=1'])
    assert.ok(onTestPages(p, pages), p);
  for (const p of ['/cdl-endorsements/dashboard', '/cdl-endorsement-practice-test', '/', '/questions/cdlx/a', null])
    assert.ok(!onTestPages(p, pages), String(p));
  const family = testPages(['/real-estate-practice-test'], '/real-estate', 'real-estate');
  assert.ok(onTestPages('/real-estate-practice-test/california', family));
});

test('days live counts launch day', () => {
  assert.equal(daysLive('2026-11-15', '2026-11-15'), 1);
  assert.equal(daysLive('2026-11-09', '2026-11-15'), 7);
  assert.equal(dayMinus('2026-11-15', 6), '2026-11-09');
});

test('questions count from launch day on', () => {
  assert.equal(sumSince({ '2026-11-01': 5, '2026-11-02': 3, '2026-10-31': 9 }, '2026-11-01'), 8);
  assert.equal(sumSince(undefined, '2026-11-01'), 0);
});

test('the tab lists the newest launches first, capped', () => {
  const l = [{ id: 'a', day: '2026-11-01' }, { id: 'b', day: '2026-11-10' }, { id: 'c', day: '2026-11-05' }];
  assert.deepEqual(mostRecent(l, 2).map((x) => x.id), ['b', 'c']);
});

test('every exam has a launch date, so a new test shows on the tab', () => {
  const missing = [...EXAMS.map((e) => e.id), ...EXAMS_V2.map((e) => e.id)].filter((id) => !/^\d{4}-\d{2}-\d{2}$/.test(launchDates[id] || ''));
  assert.deepEqual(missing, [], 'run npx tsx scripts/build-landing-dates.ts');
});

test('traffic: last 7 days, and who the visitors were', async () => {
  const { buildNewTestsAdmin } = require('../lib/server/newTestsAdmin.ts');
  const { landingKey } = require('../lib/funnelLanding.ts');
  const main = landingKey('/cdl-practice-test');
  const app = landingKey('/cdl/practice/1');
  const day = (id, data) => ({ id, get: (f) => data[f] });
  const landings = [
    day('2026-12-26', { visit: { [main]: 100 }, cty: { [main]: { US: 100 } } }),
    day('2026-12-27', { visit: { [main]: 3, [app]: 4 }, answered: { [main]: 2 }, cty: { [main]: { US: 3 }, [app]: { SG: 4 } }, src: { [app]: { direct: 4 } } }),
    day('2027-01-02', { visit: { [main]: 5 } }),
  ];
  const query = (docs) => ({ where: () => query(docs), select: () => query(docs), orderBy: () => query(docs), limit: () => query(docs), get: async () => ({ docs }), doc: () => ({ get: async () => ({ get: () => undefined }) }) });
  const db = { collection: (name) => query(name === 'funnelLandings' ? landings : []) };
  const { tests } = await buildNewTestsAdmin(db, new Set(), new Date('2027-01-02T12:00:00Z'));
  const cdl = tests.find((t) => t.id === 'cdl');
  assert.equal(cdl.visitors, 112);
  assert.equal(cdl.visitors7d, 12, 'Dec 27 to Jan 2, both included');
  assert.deepEqual(cdl.traffic, { landing: 108, answered: 2, countries: [['US', 103], ['SG', 4]], sources: [['direct', 4]] });
});

test('every exam files its answers under its own family, so none show 0 by mistake', () => {
  const X = require('../lib/exams.ts');
  for (const e of X.ALL_EXAMS) {
    const family = X.examFamilyId(e);
    const keys = [X.getExamForQuestionId(`${e.questionIdPrefix}1`), X.getExamForTestId(e.idBase + 1), ...e.trainingSets.map((s) => X.getExamForSetId(s.id))].map(X.examAnalyticsKey);
    assert.deepEqual([...new Set(keys)], [family], e.id);
    assert.ok(X.EXAM_ANALYTICS_KEYS.includes(family), `${e.id}: the server would drop its answers`);
  }
});

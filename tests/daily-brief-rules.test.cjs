require('tsx/cjs');
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { writeRuleBrief, RULES_MODEL } = require('../lib/server/dailyBrief.ts');

// Made-up numbers in the shape briefNumbers() returns.
function numbers(over = {}) {
  return {
    last30Days: { revenueDollars: 412.5, previous30DaysRevenueDollars: 300, purchases: 40, newAccounts: 900, answers: 120000, newVisitors: 15000, visitorsCountedSince: null },
    last7Days: { revenueDollars: 119.6, previous7DaysRevenueDollars: 80.2, purchases: 12, newAccounts: 1234, previous7DaysNewAccounts: 1100, answers: 30000, previous7DaysAnswers: 28000, newVisitors: 4000 },
    refunds: null,
    byCountry: [
      { country: 'United Kingdom', answers30d: 5000, previous30dAnswers: 3000, busiestExams: ['UK Theory Test'] },
      { country: 'Canada', answers30d: 900, previous30dAnswers: 1000, busiestExams: [] },
    ],
    countryCountingSince: null,
    busiestExams: [
      { exam: 'California DMV', country: 'US', hasPremium: true, answers30d: 20000, answers7d: 4000 },
      { exam: 'UK Theory Test', country: 'UK', hasPremium: true, answers30d: 15000, answers7d: 6000 },
    ],
    paywalls: [],
    visitorSources7d: [],
    retention: [],
    trackingProblems: [],
    teachersAndSchools: null,
    homepageSearches: null,
    ...over,
  };
}

function noDashes(brief) {
  for (const line of [brief.headline, ...brief.bullets]) {
    assert.ok(!/[\u2014\u2013]/.test(line), `dash in: ${line}`);
    assert.ok(!line.includes('**'), `bold in: ${line}`);
  }
}

test('normal numbers give a money headline and 3 to 5 short bullets', () => {
  const brief = writeRuleBrief(numbers(), null);
  assert.equal(brief.headline, 'Sales up this week: $119.60, against $80.20');
  assert.ok(brief.bullets.length >= 3 && brief.bullets.length <= 5, brief.bullets.join('\n'));
  assert.ok(brief.bullets[0].startsWith('$119.60 in sales this week from 12 purchases, up from $80.20.'));
  assert.ok(brief.bullets[0].includes('$412.50 over 30 days, against $300.00 before'));
  assert.ok(brief.bullets.some((b) => b === '1,234 new accounts this week, up from 1,100.'));
  assert.ok(brief.bullets.some((b) => b.startsWith('Busiest exam: UK Theory Test (UK), 6,000 answers this week')));
  assert.ok(brief.bullets.some((b) => b.startsWith('United Kingdom: 5,000 answers over 30 days, up from 3,000')));
  assert.ok(brief.headline.split(/\s+/).length <= 15);
  noDashes(brief);
});

test('empty and missing fields do not crash', () => {
  for (const input of [{}, numbers({ last7Days: null, last30Days: null, byCountry: null, busiestExams: [], trackingProblems: null, refunds: null }), null]) {
    const brief = writeRuleBrief(input, null);
    assert.ok(brief.headline.length > 0);
    assert.ok(brief.bullets.length >= 1);
    noDashes(brief);
  }
  // A previous update without numbers is fine too.
  const brief = writeRuleBrief(numbers(), { date: '2026-12-11', headline: 'x', bullets: [], generatedAt: '', model: 'rules' });
  assert.ok(brief.bullets.length >= 3);
});

test('a first ever school or class leads the headline', () => {
  const school = writeRuleBrief(numbers({
    teachersAndSchools: {
      allTime: { classes: 3, schoolsLinkingToUs: 1 },
      newClassesSincePreviousUpdate: [],
      newSchoolsLinkingSincePreviousUpdate: [{ site: 'example-high.edu', kind: 'school', visits: 14, courses: [], landedOn: '/' }],
    },
  }), null);
  assert.equal(school.headline, 'First ever school linking to us: example-high.edu');
  assert.equal(school.bullets[0], 'First school link: example-high.edu, 14 visits so far.');

  const cls = writeRuleBrief(numbers({
    teachersAndSchools: {
      allTime: { classes: 1, schoolsLinkingToUs: 0 },
      newClassesSincePreviousUpdate: [{ exam: 'California DMV', school: 'Example High', createdAt: '2026-12-12', students: 22, studentsWhoAnswered: 5 }],
      newSchoolsLinkingSincePreviousUpdate: [],
    },
  }), null);
  assert.equal(cls.headline, 'First ever class: California DMV at Example High');
  assert.equal(cls.bullets[0], 'New class: California DMV at Example High, 22 students so far.');
  noDashes(cls);
});

test('searches that found nothing are the last bullet', () => {
  const brief = writeRuleBrief(numbers({
    refunds: { count: 2, cents: 1998 },
    trackingProblems: ['Stripe webhook quiet'],
    homepageSearches: {
      since: '2026-12-11', searches: 50,
      foundNothing: [
        { query: 'cdl hazmat', timesTyped: 4 },
        { query: 'forklift', timesTyped: 2 },
        { query: 'old', timesTyped: 0 },
      ],
      foundTestsButNoneOpened: [],
    },
  }), null);
  assert.ok(brief.bullets.length <= 5);
  assert.equal(brief.bullets.at(-1), 'Searches: no test found for "cdl hazmat" (4), "forklift" (2).');
  noDashes(brief);
});

test('refunds and tracking problems show when there are any', () => {
  const brief = writeRuleBrief(numbers({ byCountry: [], busiestExams: [], refunds: { count: 1, cents: 999 }, trackingProblems: ['Stripe webhook quiet'] }), null);
  assert.ok(brief.bullets.includes('1 refund in Stripe, $9.99 in all.'));
  assert.ok(brief.bullets.includes('Tracking needs a look: Stripe webhook quiet.'));
});

test('createBrief falls back to the rules and marks the update', () => {
  const src = fs.readFileSync(path.join(__dirname, '../lib/server/dailyBrief.ts'), 'utf8');
  assert.equal(RULES_MODEL, 'rules');
  assert.match(src, /written \?\? writeRuleBrief\(numbers, previous\)/);
  assert.match(src, /console\.error\('\[daily-brief\] writing without AI/);
  const cron = fs.readFileSync(path.join(__dirname, '../app/api/cron/daily-brief/route.ts'), 'utf8');
  assert.ok(!cron.includes('briefBudgetLeft'), 'the cron no longer skips when the budget is spent');
});

// The /admin menu since Dec 2026: four pages (Home, Money, Growth, Ops) and a
// Review link (lib/adminTabs.ts), and old ?tab= links mapped to their new place.
require('tsx/cjs');
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const T = require('../lib/adminTabs.ts');
const read = (p) => fs.readFileSync(path.join(__dirname, '..', p), 'utf8');

// ─── Menu and old links ─────────────────────────────────────────────────────

test('the menu is four pages and a Review link that only opens the outside dashboard', () => {
  assert.deepEqual(T.ADMIN_PAGES.map((p) => p.id), ['home', 'money', 'growth', 'ops']);
  assert.equal(T.REVIEW_DASHBOARD_URL, 'https://tigertest-dash.tigertest-dash.workers.dev/');
  const page = read('app/admin/page.tsx');
  assert.match(page, /href=\{REVIEW_DASHBOARD_URL\}\s+target="_blank"\s+rel="noopener noreferrer"/);
  // One constant: the URL is written nowhere else in the page.
  assert.doesNotMatch(page, /workers\.dev/);
  assert.doesNotMatch(page, /<iframe/);
});

test('every old tab id lands on the page and section that now holds it', () => {
  const where = (tab, view) => T.resolveAdminTab(tab, view);
  assert.deepEqual(where('today'), { page: 'home', view: null });
  assert.deepEqual(where('conversion'), { page: 'money', view: 'conversion' });
  assert.deepEqual(where('costs'), { page: 'money', view: 'costs' });
  assert.deepEqual(where('growth'), { page: 'growth', view: 'signups' });
  assert.deepEqual(where('newtests'), { page: 'growth', view: 'newtests' });
  assert.deepEqual(where('searches'), { page: 'growth', view: 'searches' });
  assert.deepEqual(where('teachers'), { page: 'growth', view: 'teachers' });
  assert.deepEqual(where('users'), { page: 'ops', view: 'users' });
  assert.deepEqual(where('questions'), { page: 'ops', view: 'questions' });
  assert.deepEqual(where('ab'), { page: 'ops', view: 'ab' });
  // Every one of the ten old tabs is mapped.
  assert.deepEqual(Object.keys(T.OLD_TAB_MAP).sort(), ['ab', 'conversion', 'costs', 'growth', 'newtests', 'questions', 'searches', 'teachers', 'today', 'users']);
});

test('new links resolve, unknown ones fall back, and hrefs leave out the defaults', () => {
  assert.deepEqual(T.resolveAdminTab(null, null), { page: 'home', view: null });
  assert.deepEqual(T.resolveAdminTab('nonsense', 'x'), { page: 'home', view: null });
  assert.deepEqual(T.resolveAdminTab('growth', 'teachers'), { page: 'growth', view: 'teachers' });
  assert.deepEqual(T.resolveAdminTab('ops', 'nope'), { page: 'ops', view: 'users' });
  assert.deepEqual(T.resolveAdminTab('money', null), { page: 'money', view: 'conversion' });
  assert.equal(T.adminHref('home'), '/admin');
  assert.equal(T.adminHref('growth'), '/admin?tab=growth');
  assert.equal(T.adminHref('growth', 'signups'), '/admin?tab=growth');
  assert.equal(T.adminHref('growth', 'teachers'), '/admin?tab=growth&view=teachers');
  assert.equal(T.adminHref('money', 'costs'), '/admin?tab=money&view=costs');
  // Round trip for every section.
  for (const p of T.ADMIN_PAGES) {
    for (const v of T.ADMIN_VIEWS[p.id]) {
      const u = new URL(T.adminHref(p.id, v.id), 'https://example.test');
      assert.deepEqual(T.resolveAdminTab(u.searchParams.get('tab'), u.searchParams.get('view')), { page: p.id, view: v.id });
    }
  }
});

test('each section still lazy-loads its old tab component, moved not rewritten', () => {
  const page = read('app/admin/page.tsx');
  for (const name of ['GrowthTab', 'ConversionTab', 'TeachAdminView', 'SearchesView', 'QuestionsTab', 'ABTestsTab', 'NewTestsTab', 'CostsTab', 'UsersTab', 'MoneyPage']) {
    assert.match(page, new RegExp(`const ${name} = dynamic\\(`), name);
  }
  for (const c of ['money/conversion', 'money/costs', 'growth/signups', 'growth/overview', 'growth/newtests', 'growth/teachers', 'growth/searches', 'ops/users', 'ops/questions', 'ops/ab']) {
    assert.match(page, new RegExp(`case "${c.replace('/', '\\/')}"`), c);
  }
  // The Today numbers moved to Growth's Overview without the brief, which is on Home.
  assert.match(page, /showBrief=\{false\}/);
  const home = read('components/admin/HomePage.tsx');
  assert.match(home, /<BriefCard /);
  // Home is a snapshot with nothing to act on: no needs-you list. The moving
  // lists are admin lists, so they use useTopN and Show more.
  assert.doesNotMatch(home, /needs-you|NeedsYou/);
  assert.match(home, /useTopN\(rows, 5\)/);
  assert.match(home, /<ShowAllButton/);
});

test('Ops A/B tests: the running test first, ended ones folded under their own heading', () => {
  const ab = read('components/admin/ABTestsTab.tsx');
  assert.ok(ab.indexOf('Running') < ab.indexOf('Ended A/B tests'));
  assert.ok(ab.indexOf('<TopPrepperTestCard') < ab.indexOf('Ended A/B tests'));
  // Every ended test stays, collapsed.
  const ended = ab.slice(ab.indexOf('Ended A/B tests'));
  for (const name of ['Classic vs John with Apple Pay', 'Classic vs contextual Preview', 'Original John vs Classic', 'Sign-up message test']) {
    assert.match(ended, new RegExp(`<summary[^>]*>\\s*${name}`), name);
  }
});

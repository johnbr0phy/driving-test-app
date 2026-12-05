// Vercel refuses a deployment with more than 2,048 routes. Measured with a
// real `vercel build` on Nov 14 2026 (303 routes): a static page costs none,
// however many there are; a dynamic route (a folder with [brackets]) costs
// about 3; each middleware matcher, redirect, rewrite and header rule costs 1.
// In Nov 2026 about 650 per-exam dynamic routes took production down. This
// fails long before that can happen again: put the new pages behind a shared
// dynamic route (app/[slug]/...) instead of one dynamic folder per exam.
//
// The build is the other limit: since Dec 2026 an exam has no app/<slug>/
// folder at all. Every page under one costs the production build a client
// manifest (about 1,800 per-exam wrappers took it past 13 GB of memory), so
// the /<slug> redirect, dashboard, stats and drill are shared app/[slug] routes
// too. Only the state families keep their folder (their [state] route would
// catch /<slug>/dashboard first).
require('tsx/cjs');
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const { EXAMS } = require('../lib/exams.ts');
const { EXAMS_V2 } = require('../lib/v2/registry.ts');
const { STATE_FAMILY_IDS, examForAppSlug, examRedirectSlugs, examRedirectTarget } = require('../lib/examAppRoute.ts');
const { states } = require('../data/states.ts');

const ROOT = path.join(__dirname, '..');
const LIMIT = 2048;
const BUDGET = 1200;

function dynamicRoutes(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) dynamicRoutes(full, out);
    else if (/^(page|route)\.tsx?$/.test(entry.name) && full.includes('[')) out.push(path.relative(ROOT, full));
  }
  return out;
}

test('the deployment stays far below Vercel\'s 2,048-route limit', () => {
  const dynamic = dynamicRoutes(path.join(ROOT, 'app'));
  const matcher = fs.readFileSync(path.join(ROOT, 'middleware.ts'), 'utf8').match(/matcher:\s*\[([\s\S]*?)\]/);
  const matchers = matcher ? (matcher[1].match(/"[^"]+"/g) || []).length : 0;
  // Redirects, rewrites and headers from next.config.ts plus Next's own fixed
  // rules: 126 in the measured build. 200 leaves room for more redirects.
  const estimate = dynamic.length * 3 + matchers + 200;
  assert.ok(
    estimate < BUDGET,
    `About ${estimate} of ${LIMIT} routes (${dynamic.length} dynamic route files). ` +
      'Move per-exam dynamic folders behind a shared route before adding more.',
  );
});

test('no v1 or v2 exam has its own app/<slug>/ wrapper folder; the shared app/[slug] routes serve it', () => {
  for (const kind of ['dashboard', 'stats', 'drill']) {
    assert.ok(fs.existsSync(path.join(ROOT, 'app/[slug]', kind, 'page.tsx')), `app/[slug]/${kind}/page.tsx`);
    assert.ok(fs.existsSync(path.join(ROOT, 'app/[slug]', kind, 'layout.tsx')), `app/[slug]/${kind}/layout.tsx`);
  }
  const own = [];
  for (const exam of [...EXAMS, ...EXAMS_V2]) {
    const dir = path.join(ROOT, 'app', exam.slug.slice(1));
    if (STATE_FAMILY_IDS.has(exam.id)) {
      assert.ok(fs.existsSync(path.join(dir, 'dashboard', 'page.tsx')), `${exam.id}: a state family keeps its own dashboard`);
      continue;
    }
    if (fs.existsSync(dir)) own.push(path.relative(ROOT, dir));
    assert.equal(examForAppSlug(exam.slug.slice(1))?.exam.id, exam.id, exam.id);
    assert.equal(examRedirectTarget(exam.slug.slice(1)), `${exam.slug}/dashboard`, exam.id);
  }
  assert.deepEqual(own, [], 'Delete these folders: app/[slug] serves every exam (lib/examAppRoute.ts)');
});

test('the /<exam> redirects share app/[slug]/page.tsx with the DMV state landings without a clash', () => {
  const slugs = examRedirectSlugs();
  assert.equal(new Set(slugs).size, slugs.length);
  const dmv = new Set(states.map((s) => `${s.slug}-dmv-practice-test`));
  for (const slug of slugs) {
    assert.ok(!dmv.has(slug), slug);
    assert.ok(!slug.includes('/'), `${slug}: a nested slug cannot be a single [slug] segment`);
  }
  for (const id of STATE_FAMILY_IDS) assert.ok(!slugs.includes(EXAMS.find((e) => e.id === id).slug.slice(1)), id);
  const page = fs.readFileSync(path.join(ROOT, 'app/[slug]/page.tsx'), 'utf8');
  assert.match(page, /examRedirectSlugs\(\)/);
  assert.match(page, /permanentRedirect\(examDashboard\)/);
});

require('tsx/cjs');
require('tsx/esm/api').register();
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { getExamById, getExamVariant } = require('../lib/exams.ts');
const { resolveLandingState, stateLandingFamily, landingStateVariant } = require('../lib/landingState.ts');
const { pickLandingTryQuestion } = require('../lib/landingTryQuestion.ts');
const { stateDashboardHref } = require('../lib/stateForward.ts');
require('../lib/banks/states/realestate-ak.ts');
require('../lib/banks/states/realestate-ca.ts');
const empty = { completedTests: [], currentTests: {}, trainingSets: {} };
const alaska = getExamVariant('realestate', 'AK');
const national = getExamById('realestate');
const q = pickLandingTryQuestion(stateDashboardHref(alaska, 'en'), 'en', {
  examId: alaska.id, mention: 'Alaska',
});
const preview = { state: 'AK', question: q };

test('A Start and D opener share the exact Alaska exam, never the national bank', () => {
  assert.ok(q);
  assert.equal(q.examId, alaska.id);
  assert.ok(alaska.trainingSets.some(s => s.id === q.setId));
  assert.ok(q.practiceHref.startsWith(alaska.slug + '/practice/'));
  assert.equal(resolveLandingState('realestate', 'en', preview, empty).dashboardHref, '/real-estate/ak/dashboard');
  assert.equal(resolveLandingState('realestate', 'en', preview, empty).question.questionId, q.questionId);
});

test('existing national progress never silently moves to an empty Alaska dashboard', () => {
  for (const key of ['masteredIds', 'wrongQueue']) {
    const work = { ...empty, trainingSets: { [national.trainingSets[0].id]: { [key]: ['national-question'] } } };
    assert.equal(resolveLandingState(national.id, 'en', preview, work), undefined);
    work.trainingSets[alaska.trainingSets[0].id] = { [key]: [q.questionId] };
    assert.equal(resolveLandingState(national.id, 'en', preview, work).exam.id, alaska.id);
  }
});

test('explicit state page and standalone exam never request a national state preview', () => {
  assert.equal(stateLandingFamily(alaska.id), undefined);
  assert.equal(stateLandingFamily('cdl'), undefined);
  assert.equal(stateLandingFamily(national.id).id, national.id);
});

test('unknown, other, unsupported language or mismatched question cannot select a state exam', () => {
  assert.equal(landingStateVariant(national.id, null, 'en'), undefined);
  assert.equal(landingStateVariant(national.id, 'OTHER', 'en'), undefined);
  assert.equal(landingStateVariant(national.id, 'AK', 'ja'), undefined);
  assert.equal(resolveLandingState(national.id, 'en', { state: 'CA', question: q }, empty), undefined);
  assert.equal(resolveLandingState(national.id, 'en', { state: 'AK', question: null }, empty).dashboardHref, '/real-estate/ak/dashboard');
  assert.equal(resolveLandingState(national.id, 'en', { state: 'AK', question: null }, empty).question, null);
});

test('landing middleware sends the state in the first response without redirecting or changing crawler HTML', () => {
  const { NextRequest } = require('next/server');
  const { config, middleware, STATE_LANDING_PATHS } = require('../middleware.ts');
  const { LANDING_STATE_COOKIE, landingStateFromCookie } = require('../lib/landingStateGeo.ts');
  const { STATE_FAMILIES } = require('../lib/stateFamilies.ts');
  const { examLandingPath, translatedLandings } = require('../lib/exams.ts');
  for (const family of STATE_FAMILIES) {
    const exam = getExamById(family);
    for (const path of [examLandingPath(exam), ...translatedLandings(exam).map(([, tr]) => tr.landingPath)]) {
      assert.ok(STATE_LANDING_PATHS.has(path), path);
      assert.ok(config.matcher.includes(path), path);
    }
  }
  const req = headers => new NextRequest('https://www.tigertest.io/real-estate-practice-test', { headers });
  const geo = { 'x-vercel-ip-country': 'US', 'x-vercel-ip-country-region': 'AK' };
  const res = middleware(req(geo));
  assert.equal(res.headers.get('x-middleware-next'), '1');
  assert.equal(res.headers.get('location'), null);
  assert.equal(res.cookies.get(LANDING_STATE_COOKIE).value, 'AK');
  assert.equal(landingStateFromCookie('tt-lang=en; ' + LANDING_STATE_COOKIE + '=AK'), 'AK');
  assert.equal(landingStateFromCookie(LANDING_STATE_COOKIE + '=OTHER'), null);
  assert.equal(middleware(req({ ...geo, 'user-agent': 'Googlebot' })).cookies.get(LANDING_STATE_COOKIE), undefined);
  assert.equal(middleware(req({ ...geo, cookie: LANDING_STATE_COOKIE + '=AK' })).cookies.get(LANDING_STATE_COOKIE), undefined);
  assert.equal(middleware(req({ ...geo, 'x-vercel-ip-country': 'CA', cookie: LANDING_STATE_COOKIE + '=AK' })).cookies.get(LANDING_STATE_COOKIE).value, '');
});

test('static real estate opener payload has one real free question per state and remains small', async () => {
  const { gzipSync } = require('node:zlib');
  const css = require.extensions['.css'];
  require.extensions['.css'] = () => {};
  global.React = require('react');
  require('../lib/banks/realestate.ts');
  const { ExamLandingHero } = require('../components/exam/ExamLandingHero.tsx');
  const { ExamLandingHeroClient } = require('../components/exam/ExamLandingHeroClient.tsx');
  const { getExamVariants } = require('../lib/exams.ts');
  const props = { dashboardHref: '/real-estate/dashboard', subtitle: 'Real Estate', shortName: 'Real Estate',
    shots: { mobile: '', desktop: '' } };
  const familyHero = ExamLandingHero(props);
  const client = await familyHero.type(familyHero.props);
  const openers = client.props.stateOpeners;
  assert.equal(client.type, ExamLandingHeroClient);
  const direct = ExamLandingHero({ ...props, dashboardHref: '/real-estate/ak/dashboard',
    tryFrom: { examId: alaska.id, mention: 'Alaska' } });
  assert.equal(direct.type, ExamLandingHeroClient);
  assert.equal(direct.props.tryQuestion.examId, alaska.id);
  assert.equal(direct.props.stateOpeners, undefined);
  if (css) require.extensions['.css'] = css; else delete require.extensions['.css'];
  delete global.React;
  assert.equal(Object.keys(openers).length, getExamVariants('realestate').length);
  assert.equal(openers.AK.questionId, q.questionId);
  for (const [state, question] of Object.entries(openers)) {
    const exam = getExamVariant('realestate', state);
    assert.equal(question.examId, exam.id);
    assert.ok(exam.trainingSets.some(set => set.id === question.setId));
    assert.ok(question.practiceHref.startsWith(exam.slug + '/practice/'));
  }
  const bytes = gzipSync(JSON.stringify(openers)).length;
  console.log('Real estate state openers: ' + bytes + ' compressed bytes');
  assert.ok(bytes < 16_000, 'keep the largest state payload below 16 KB compressed');
});

test('every state family and supported national language has its own exact state openers', async () => {
  const { gzipSync } = require('node:zlib');
  const { STATE_FAMILIES } = require('../lib/stateFamilies.ts');
  const { getExamVariants, examPracticeLanguages } = require('../lib/exams.ts');
  const { buildStateOpeners } = require('../lib/server/landingStateOpeners.ts');
  const { lockedTrainingParts } = require('../lib/examLocks.ts');
  let count = 0;
  for (const familyId of STATE_FAMILIES) {
    const family = getExamById(familyId);
    for (const lang of examPracticeLanguages(family)) {
      const available = getExamVariants(familyId).filter(v => examPracticeLanguages(v).includes(lang));
      const openers = await buildStateOpeners(familyId, lang);
      assert.equal(Object.keys(openers).length, available.length, familyId + ':' + lang);
      for (const variant of available) {
        const state = variant.jurisdiction.code;
        const opener = openers[state];
        assert.equal(opener.examId, variant.id);
        const free = variant.trainingSets.find(s => s.id === opener.setId);
        assert.ok(free);
        const part = Number(new URL(opener.practiceHref, 'https://example.test').searchParams.get('part') ?? 1);
        assert.ok(!lockedTrainingParts(variant).some(p => p.set.setNumber === free.setNumber && p.part === part));
        assert.equal(resolveLandingState(familyId, lang, { state, question: opener }, empty).exam.id, variant.id);
        count++;
      }
      const bytes = gzipSync(JSON.stringify(openers)).length;
      assert.ok(bytes < 16_000, familyId + ':' + lang + ' ' + bytes);
      console.log(familyId + ':' + lang + ': ' + available.length + ' openers, ' + bytes + ' compressed bytes');
    }
  }
  assert.ok(count >= 300);
});

test('state selection has no client lookup on the landing critical path', () => {
  const { readFileSync } = require('node:fs');
  const hook = readFileSync('hooks/useLandingState.ts', 'utf8');
  assert.doesNotMatch(hook, /\bfetch\s*\(|useEffect\s*\(/);
  assert.match(hook, /landingStateFromCookie\(document\.cookie\)/);
});

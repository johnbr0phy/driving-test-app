const { test } = require('node:test');
const assert = require('node:assert/strict');
require('tsx/cjs');
const { minimumPassingScore, practicePassResult, practiceStepComplete } = require('../lib/examScoring.ts');

test('unpublished thresholds give raw results and require a completed attempt', () => {
  assert.equal(minimumPassingScore(50, null), null);
  assert.equal(practicePassResult(0, 50, null), null);
  assert.equal(practicePassResult(50, 50, null), null);
  assert.equal(practiceStepComplete(null, 50, null), false);
  assert.equal(practiceStepComplete(0, 50, null), true);
});

test('published thresholds retain exact integer pass rules', () => {
  assert.equal(minimumPassingScore(150, 75), 113);
  assert.equal(practicePassResult(112, 150, 75), false);
  assert.equal(practicePassResult(113, 150, 75), true);
  assert.equal(practiceStepComplete(39, 50, 80), false);
  assert.equal(practiceStepComplete(40, 50, 80), true);
  assert.equal(practiceStepComplete(null, 50, 80), false);
});

test('raw attempt history has no pass line or pass/fail label, including a zero score', () => {
  const Module = require('node:module');
  const original = Module._load;
  let AttemptChart, sessionsToAttemptPoints;
  try {
    Module._load = function(request, parent, main) {
      if (request === '@/contexts/LanguageContext') return { useTranslation: () => ({ t: () => 'Pass line' }) };
      return original.call(this, request, parent, main);
    };
    ({ AttemptChart, sessionsToAttemptPoints } = require('../components/AttemptChart.tsx'));
  } finally { Module._load = original; }
  const React = require('react');
  // tsx follows this app's JSX-preserve config; supply the classic test runtime.
  const previousReact = globalThis.React;
  globalThis.React = React;
  try {
  const { renderToStaticMarkup } = require('react-dom/server');
  const sessions = [{ score: 0, totalQuestions: 50, completedAt: '2026-11-29T10:00:00Z' }];
  const raw = sessionsToAttemptPoints(sessions, 'en-US', null);
  assert.equal(raw[0].passed, null);
  const html = renderToStaticMarkup(React.createElement(AttemptChart, { attempts: raw, passPct: null }));
  assert.match(html, /0 out of 50/);
  assert.match(html, /Raw practice scores/);
  assert.doesNotMatch(html, /Pass mark|Pass line|not passed|, passed|stroke-dasharray/);
  const normal = sessionsToAttemptPoints([{ ...sessions[0], score: 40 }], 'en-US', 80);
  assert.equal(normal[0].passed, true);
  const normalHtml = renderToStaticMarkup(React.createElement(AttemptChart, { attempts: normal, passPct: 80 }));
  assert.match(normalHtml, /Pass mark 80%/);
  assert.match(normalHtml, /stroke-dasharray/);
  } finally { globalThis.React = previousReact; }
});

test('downloadable score cards use the exam pass mark and preserve raw, training and DMV results', async () => {
  const Module = require('node:module');
  const original = Module._load;
  let GET;
  try {
    Module._load = function(request, parent, main) {
      if (request === 'next/og') return { ImageResponse: class { constructor(tree) { this.tree = tree; } } };
      if (request === 'fs/promises') return { readFile: async () => Buffer.from('image') };
      if (request === '@/lib/resultsCopy') return { getTigerFace: () => '/tiger.png' };
      if (request === '@/data/states') return { states: [{ code: 'CA', name: 'California' }] };
      if (request === '@/i18n') return { createT: () => key => key };
      return original.call(this, request, parent, main);
    };
    ({ GET } = require('../app/api/og/score-card/route.tsx'));
  } finally { Module._load = original; }
  const React = require('react');
  const previousReact = globalThis.React, previousFetch = globalThis.fetch;
  globalThis.React = React;
  globalThis.fetch = async () => ({ ok: true, arrayBuffer: async () => Buffer.from('image') });
  try {
    const { renderToStaticMarkup } = require('react-dom/server');
    async function renderCard(query) {
      const response = await GET({ nextUrl: new URL(`https://example.test/api/og/score-card?${query}`) });
      return renderToStaticMarkup(response.tree);
    }
    for (const score of [0, 50]) {
      const html = await renderCard(`score=${score}&total=50&state=GENAILEADER&testId=57801`);
      assert.match(html, /PRACTICE COMPLETE/);
      assert.match(html, /RAW SCORE/);
      assert.match(html, new RegExp(`${score} out of 50 correct`));
      assert.doesNotMatch(html, /PASSED|FAILED|READY FOR/);
    }
    for (const [query, tagline, label] of [
      ['score=0&total=50&state=KCSA&testId=57901', 'NEED MORE PRACTICE', 'FAILED'],
      ['score=37&total=50&state=KCSA&testId=57901', 'FAILED MY KCSA PRACTICE TEST', 'FAILED'],
      ['score=38&total=50&state=KCSA&testId=57901', 'BARELY PASSED', 'PASSED'],
      ['score=45&total=50&state=KCSA&testId=57901', 'PASSED MY KCSA PRACTICE TEST', 'PASSED'],
      ['score=199&total=200&state=KCSA&testId=57901', 'PASSED MY KCSA PRACTICE TEST', 'PASSED'],
      ['score=50&total=50&state=KCSA&testId=57901', 'PERFECT SCORE', 'PASSED'],
      // 112/150 rounds to the displayed 75%, but a 75% mark requires 113 correct.
      ['score=112&total=150&state=KCSA&testId=57901&lang=es', 'REPROBÉ MI EXAMEN DEL KCSA', 'REPROBADO'],
      ['score=30&total=50&state=CIVICS&testId=601&lang=vi', 'ĐẬU SÍT SAO', 'ĐẬU'],
      ['score=35&total=50&state=CA&testId=1', 'BARELY PASSED', 'PASSED'],
      ['score=0&total=50&state=CA&testId=1', "GUESS I&#x27;M TAKING THE BUS", 'FAILED'],
      ['score=45&total=50&state=CA&testId=1', 'READY FOR THE DMV', 'PASSED'],
      ['score=50&total=50&state=KCSA&setId=1', 'MASTERED MY KCSA TRAINING', 'MASTERED'],
    ]) {
      const html = await renderCard(query);
      assert.ok(html.includes(`>${tagline}<`), query);
      assert.ok(html.includes(`>${label}<`), query);
    }
  } finally { globalThis.React = previousReact; globalThis.fetch = previousFetch; }
});

test('state results distinguish raw practice scores from official scaled passing scores', () => {
  const Module = require('node:module');
  const React = require('react');
  const { renderToStaticMarkup } = require('react-dom/server');
  const { getExamVariant } = require('../lib/exams.ts');
  const { routesForExam } = require('../lib/examRoutes.ts');
  const { examUi } = require('../lib/examUi.ts');
  const original = Module._load;
  const previousReact = globalThis.React;
  globalThis.React = React;
  try {
    const stubs = {
      'next/navigation': { useRouter: () => ({}) },
      '@/store/useStore': { useStore: select => select({ trainingSets: {} }) },
      '@/components/AchievementCelebration': { AchievementCelebration: ({ description }) => description },
      '@/components/DailyRank': { DailyRankCard: () => null },
      '@/components/ShareButton': { ShareButton: () => null },
      '@/components/Fireworks': { Fireworks: () => null },
    };
    Module._load = function(request, parent, main) {
      return stubs[request] ?? original.call(this, request, parent, main);
    };
    const { ResultsHeroDebrief } = require('../components/results/ResultsHeroDebrief.tsx');
    for (const [family, state, n, total] of [['cosmetology', 'FL', 5, 65], ['nailtech', 'PA', 1, 60]]) {
      const exam = getExamVariant(family, state);
      const results = {
        routes: routesForExam(exam), testId: exam.idBase + n, displayTestNumber: () => n,
        testSession: { id: 'session', answers: [], questions: [] },
        passed: null, passPct: exam.passPct, attemptNumber: 1, weakCategories: [],
        percentage: 100, totalQuestions: total, score: total, language: 'en', t: key => key,
      };
      const html = renderToStaticMarkup(React.createElement(ResultsHeroDebrief, { results }));
      assert.ok(html.includes(examUi('en').rawPracticeScore), exam.id);
      assert.doesNotMatch(html, /does not publish|passing threshold/i);
    }
  } finally {
    Module._load = original;
    globalThis.React = previousReact;
  }
});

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

test('raw-score download at zero and full marks never claims pass or fail', async () => {
  const Module = require('node:module');
  const original = Module._load;
  let GET;
  try {
    Module._load = function(request, parent, main) {
      if (request === 'next/og') return { ImageResponse: class { constructor(tree) { this.tree = tree; } } };
      if (request === 'fs/promises') return { readFile: async () => Buffer.from('image') };
      if (request === '@/lib/exams') return { getExamByStateCode: () => ({ passPct: null, id: 'raw', shortName: 'Raw Exam', examLabel: 'Raw Exam', idBase: 57800, trainingSets: [] }) };
      if (request === '@/lib/resultsCopy') return { getTigerFace: () => '/tiger.png' };
      if (request === '@/data/states') return { states: [] };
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
    for (const score of [0, 50]) {
      const response = await GET({ nextUrl: new URL(`https://example.test/api/og/score-card?score=${score}&total=50&state=RAW&testId=57801`) });
      const html = renderToStaticMarkup(response.tree);
      assert.match(html, /PRACTICE COMPLETE/);
      assert.match(html, /RAW SCORE/);
      assert.match(html, new RegExp(`${score} out of 50 correct`));
      assert.doesNotMatch(html, /PASSED|FAILED|READY FOR/);
    }
  } finally { globalThis.React = previousReact; globalThis.fetch = previousFetch; }
});

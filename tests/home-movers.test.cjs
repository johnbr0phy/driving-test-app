// What is moving on the /admin Home page (lib/homeMovers.ts), with made-up numbers.
require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { homeMovers, moverLine, MIN_ANSWERS, MIN_VISITS } = require('../lib/homeMovers.ts');

test('rising and falling, biggest change first, small numbers left out', () => {
  const { rising, falling } = homeMovers({
    exams: [
      { id: 'a', label: 'Exam A', answers7d: 1200, answersPrev7d: 1000 },
      { id: 'b', label: 'Exam B', answers7d: 900, answersPrev7d: 300 },
      { id: 'c', label: 'Exam C', answers7d: 10, answersPrev7d: MIN_ANSWERS - 1 },
      { id: 'd', label: 'Exam D', answers7d: 400, answersPrev7d: 800 },
      { id: 'e', label: 'Exam E', answers7d: 500, answersPrev7d: 500 },
    ],
    countries: [{ id: 'UK', label: 'United Kingdom', answers7d: 2000, answersPrev7d: 2300 }],
    sources: [
      { id: 'g', label: 'Google', visits7d: 300, visitsPrev7d: 200 },
      { id: 'n', label: 'New site', visits7d: MIN_VISITS, visitsPrev7d: 0 },
      { id: 'x', label: 'No history', visits7d: 900, visitsPrev7d: null },
    ],
  });
  assert.deepEqual(rising.map((m) => m.label), ['Exam B', 'Exam A', 'Google', 'New site']);
  assert.deepEqual(falling.map((m) => m.label), ['Exam D', 'United Kingdom']);
  assert.equal(rising[3].pct, null);
});

test('lines read plainly, with no em dashes', () => {
  const { rising, falling } = homeMovers({
    exams: [{ id: 'b', label: 'Exam B', answers7d: 900, answersPrev7d: 300 }],
    countries: [{ id: 'UK', label: 'United Kingdom', answers7d: 2000, answersPrev7d: 2300 }],
    sources: [{ id: 'n', label: 'New site', visits7d: 40, visitsPrev7d: 0 }],
  });
  const lines = [...rising, ...falling].map(moverLine);
  assert.deepEqual(lines, [
    'Exam B: 900 answers, up 200% from 300',
    'New site (visitor source): 40 visitors, new this week',
    'United Kingdom (country): 2,000 answers, down 13% from 2,300',
  ]);
  for (const l of lines) assert.doesNotMatch(l, /\u2014/);
});

test('a cached payload missing lists does not crash', () => {
  assert.deepEqual(homeMovers({}), { rising: [], falling: [] });
  assert.deepEqual(homeMovers({ exams: null, countries: undefined, sources: null }), { rising: [], falling: [] });
});

// The dashboard progress banner (components/dashboard/ProgressBanner.tsx): one line per
// stage in every test language (lib/heroCopy.ts), a bar with one segment per step, and a
// tiger that only gets happier.
const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
require('tsx/cjs');
const React = require('react');
global.React = React;
const { renderToStaticMarkup } = require('react-dom/server');

const { heroLine, heroStage, heroTiger } = require('../lib/heroCopy.ts');
const { ProgressBanner } = require('../components/dashboard/ProgressBanner.tsx');
const { getTigerAsset } = require('../lib/tigerAssets.ts');
const { TEST_LANGUAGES } = require('../i18n/index.ts');

const render = (done, total, props = {}) => renderToStaticMarkup(
  React.createElement(ProgressBanner, { done, total, lang: 'en', tiger: (e) => getTigerAsset('cfer', e), ...props }),
);

test('the English line at every step of a ten step dashboard', () => {
  assert.deepEqual(Array.from({ length: 11 }, (_, done) => heroLine(done, 10)), [
    'Turn all 10 steps green',
    "First one's green! 9 steps to go",
    '2 green, 8 steps to go',
    '3 green, 7 steps to go',
    '4 green, 6 steps to go',
    'Halfway there! 5 steps to go',
    '6 green, 4 steps to go',
    '7 green, 3 steps to go',
    '8 green, 2 steps to go',
    'Just one step to go!',
    'All 10 green! Nice work.',
  ]);
});

test('every dashboard length starts, passes the middle once, has a last step and ends', () => {
  for (let total = 2; total <= 40; total++) {
    const stages = Array.from({ length: total + 1 }, (_, done) => heroStage(done, total));
    assert.equal(stages[0], 'start');
    assert.equal(stages[total - 1], 'last');
    assert.equal(stages[total], 'done');
    if (total > 3) assert.equal(stages.filter((s) => s === 'half').length, 1, `${total}`);
  }
});

test('every test language has its own line for each stage, with no placeholder left', () => {
  assert.ok(TEST_LANGUAGES.length >= 21);
  for (const { code } of TEST_LANGUAGES) {
    const lines = [0, 1, 3, 5, 9, 10].map((done) => heroLine(done, 10, code));
    assert.equal(new Set(lines).size, 6, code);
    for (const line of lines) {
      assert.ok(line.length > 4 && !/[{}—–]/.test(line), `${code}: ${line}`);
      assert.ok((line.match(/[!！]/g) ?? []).length <= 1, `${code}: ${line}`);
      if (code !== 'en') assert.doesNotMatch(line, /green|to go/i);
    }
    assert.match(lines[0], /10/, code);
    assert.match(lines[1], /9/, code);
  }
});

test('no line promises a pass or readiness', () => {
  for (let done = 0; done <= 10; done++) assert.doesNotMatch(heroLine(done, 10), /ready|pass/i);
});

test('the tiger never looks worried and only gets happier', () => {
  for (const total of [2, 8, 10, 28]) {
    const faces = Array.from({ length: total + 1 }, (_, done) => heroTiger(done, total));
    assert.equal(faces[0], 4);
    assert.equal(faces[total], 1);
    for (let i = 1; i <= total; i++) assert.ok(faces[i] <= faces[i - 1], `${i}/${total}`);
  }
});

test('the bar draws one segment per step, green when done, and is named by the line', () => {
  for (const [done, total] of [[0, 8], [1, 10], [28, 28]]) {
    const html = render(done, total);
    assert.equal((html.match(/bg-green-600/g) ?? []).length, done);
    assert.equal((html.match(/bg-gray-200/g) ?? []).length, total - done);
    assert.match(html, new RegExp(`role="progressbar"[^>]*aria-valuemax="${total}"[^>]*aria-valuenow="${done}"`));
    assert.equal(html.match(/aria-labelledby="([^"]+)"/)[1], html.match(/<h1 id="([^"]+)"/)[1]);
  }
});

test('the banner keeps its progress semantics alongside a link, a lock, or no next step', () => {
  const questions = '200 questions';
  const fresh = render(1, 10, { questions, welcome: true, next: { title: 'Breast, Heart & Chest', href: '/abr-core/practice/1' } });
  assert.match(fresh, /Welcome![\s\S]*200 questions/);
  assert.match(fresh, /aria-valuenow="1"/);
  assert.match(fresh, /<a [^>]*aria-label="Continue · Breast, Heart &amp; Chest"[^>]*href="\/abr-core\/practice\/1"/);
  const locked = render(4, 10, { questions, next: { title: 'Test 2', onClick() {} } });
  assert.match(locked, /200 questions/);
  assert.match(locked, /<button type="button" aria-label="Continue · Test 2"/);
  assert.doesNotMatch(locked, /Welcome!|<a /);
  assert.doesNotMatch(render(10, 10, { questions }), /<button|<a /);
});

test('a quiz keeps its title as the only heading, with the line under it', () => {
  const html = render(1, 4, { title: 'Chapter 3' });
  assert.match(html, /<h1[^>]*>Chapter 3<\/h1><p id="[^"]+"[^>]*>First one&#x27;s green! 3 steps to go<\/p>/);
  assert.equal((html.match(/<h1/g) ?? []).length, 1);
});

test('all four dashboards use the shared banner', () => {
  for (const file of ['app/dmv/dashboard/page.tsx', 'components/exam/ExamDashboard.tsx', 'components/v2/DashboardV2.tsx', 'components/quiz/QuizHome.tsx']) {
    assert.match(readFileSync(file, 'utf8'), /<ProgressBanner\s/, file);
  }
});

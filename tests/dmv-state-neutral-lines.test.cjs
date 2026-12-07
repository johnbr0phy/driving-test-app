// DMV state landings: a retake or online-test rule that no official page has
// confirmed is an empty string (docs/dmv-state-sources), never filler copy, and
// every place that prints the line copes with it being empty.
const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
require('tsx/cjs');

const { stateLandingData } = require('../data/stateLandingData.ts');
const translated = {
  es: require('../data/stateLandingDataEs.ts').stateLandingDataEs,
  vi: require('../data/stateLandingDataVi.ts').stateLandingDataVi,
  ko: require('../data/stateLandingDataKo.ts').stateLandingDataKo,
  zh: require('../data/stateLandingDataZh.ts').stateLandingDataZh,
};
const root = join(__dirname, '..');

test('no state line tells the reader to ask the agency instead of stating a rule', () => {
  for (const [code, info] of Object.entries(stateLandingData)) {
    for (const key of ['retakeInfo', 'onlineTestInfo']) {
      assert.ok(!/not yet confirmed|^Ask the /.test(info[key]), `${code} ${key}`);
    }
    if (!info.retakeInfo) assert.equal(info.retakeWaitTime, '', `${code}: retakeWaitTime without a confirmed retake rule`);
  }
});

test('a line that is empty in English is empty in every language', () => {
  for (const [lang, data] of Object.entries(translated)) {
    for (const [code, info] of Object.entries(data)) {
      for (const key of ['retakeInfo', 'onlineTestInfo']) {
        assert.equal(!info[key], !stateLandingData[code][key], `${lang} ${code} ${key}`);
      }
    }
    for (const [code, info] of Object.entries(data)) {
      assert.equal(!!info.passRule, !!stateLandingData[code].passRule, `${lang} ${code} passRule`);
    }
  }
});

test('every state page drops an empty FAQ answer, and llms-full.txt says "Not confirmed"', () => {
  for (const dir of ['', 'es/', 'vi/', 'ko/', 'zh/']) {
    const text = readFileSync(join(root, 'app', `${dir}[slug]`, 'page.tsx'), 'utf8');
    assert.match(text, /\]\.filter\(\(item\) => item\.answer\)/, `app/${dir}[slug]/page.tsx`);
  }
  const { renderLlmsFullTxt } = require('../lib/llmsTxt.ts');
  if (typeof renderLlmsFullTxt === 'function') {
    const full = renderLlmsFullTxt();
    assert.ok(!full.includes('Some providers'));
    assert.match(full, /Not confirmed/);
  } else {
    assert.match(readFileSync(join(root, 'lib/llmsTxt.ts'), 'utf8'), /"Not confirmed"/);
  }
});

test('translated state pages show the shared facts block and make no pass-first-time or all-state-specific claim', () => {
  for (const dir of ['es', 'vi', 'ko', 'zh']) {
    const text = readFileSync(join(root, 'app', dir, '[slug]', 'page.tsx'), 'utf8');
    assert.match(text, new RegExp(`<DmvStateLandingFacts lang="${dir}"`), dir);
    assert.match(text, new RegExp(`dmvStateHeroText\\("${dir}"`), dir);
    assert.ok(!/primer intento|ngay lần|lần thi đầu|한 번에|一次通过|HowTo/.test(text), `${dir}: pass-first-time wording or HowTo schema`);
  }
  const { dmvStateQuestionStats } = require('../components/dmv/DmvStateLandingFacts.tsx');
  const { states } = require('../data/states.ts');
  for (const s of states) {
    const stats = dmvStateQuestionStats(s.code);
    assert.ok(stats.count >= 40, `${s.code}: ${stats.count} state questions`);
    assert.equal(stats.topics.reduce((n, t) => n + t.n, 0), stats.count, s.code);
  }
  for (const [lang, data] of Object.entries(translated)) {
    for (const [code, info] of Object.entries(data)) {
      assert.equal(!!info.testGivenBy, !!stateLandingData[code].testGivenBy, `${lang} ${code} testGivenBy`);
    }
  }
});

// Run: node --test tests/times-tables-goal.test.cjs
// Render the real views with local state and capture child-component contracts.
// No browser, Firebase, or network is needed.
require('tsx/cjs');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const { createRequire } = require('node:module');
const ts = require('typescript');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const { TIMESTABLES } = require('../lib/v2/exams/timestables.ts');
const { SAT } = require('../lib/v2/exams/sat.ts');
const { NCLEX } = require('../lib/v2/exams/nclex.ts');
const { testProgress } = require('../lib/v2/testProgress.ts');
const { PSM } = require('../lib/v2/exams/psm.ts');
const { NZENSF } = require('../lib/v2/exams/nzensf.ts');
require('../lib/v2/banks/psm.ts');
const { getBank, getQuestionIndex } = require('../lib/v2/bank.ts');
const { basicsFor, basicsKey, basicsComplete } = require('../lib/v2/basics.ts');
const { drillQuestions, drillKey } = require('../lib/v2/training.ts');
const { createSession, scoreSession } = require('../lib/v2/session.ts');
const { v2Routes, EXAMS_V2 } = require('../lib/v2/registry.ts');
const { getTigerAsset } = require('../lib/tigerAssets.ts');
require('../lib/v2/banks/timestables.ts');
require('../lib/v2/banks/sat.ts');
require('../lib/v2/banks/nclex.ts');

const root = path.resolve(__dirname, '..');
const emptyState = () => ({ sessions: {}, results: {}, drills: {}, basics: {}, goals: {}, firstQuestions: {}, syncedUid: null, restoreFirstQuestion() {}, removeSession() {} });
let state = emptyState();
let cards = [];
let images = [];
let celebration;
const stubs = {
  'next/image': {
    default: (props) => {
      images.push(props);
      return React.createElement('img', { src: props.src, alt: props.alt });
    },
    __esModule: true,
  },
  '@/hooks/useHydration': { useHydration: () => true },
  '@/contexts/AuthContext': { useAuth: () => ({ user: null, loading: false }) },
  '@/hooks/useV2Premium': { useV2Premium: () => ({ isPremium: false, ready: true }) },
  '@/store/useStore': { useStore: (select) => select({ setPrimaryExam() {}, setTestLanguage() {} }) },
  '@/store/useV2Store': {
    useV2Store: (select) => select(state),
    resultsForExam: (results, id) => Object.values(results).filter((r) => r.examId === id),
  },
  './V2Paywall': { useV2Paywall: () => ({ modalProps: {} }), V2Paywall: () => null },
  '@/components/TestLanguageChoice': { TestLanguageSettings: () => null },
  '@/components/CheckoutRetry': { CheckoutRetry: () => null },
  '@/components/GuestSaveCard': { GuestSaveCard: () => null, v2GuestAnswered: () => 0 },
  '@/components/exam/ClassBanner': { ClassBanner: () => null },
  '@/components/TeachNudge': { TeachNudge: () => null },
  '@/components/dashboard/ProgressCard': {
    ProgressCard: (props) => {
      cards.push(props);
      return React.createElement('a', { href: props.href }, props.title, ' ', props.subtitle, ' ', props.stamp?.label);
    },
    Collapse: ({ open, children }) => open ? children : null,
  },
  '@/components/SuperAmazingCard': {
    SuperAmazingCard: (props) => {
      celebration = props;
      return null;
    },
  },
  './QuestionView': { QuestionView: () => null },
  './AchievementCelebration.module.css': { default: {}, __esModule: true },
};

// Match nclex-copy.test.cjs: transpile the actual view, replacing only its
// external state/services and child components at the import boundary.
function loadView(relativePath) {
  const filename = path.join(root, relativePath);
  const localRequire = createRequire(filename);
  const code = ts.transpileModule(readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
    fileName: filename,
  }).outputText;
  const exports = {};
  new Function('require', 'exports', code)((id) => {
    if (Object.hasOwn(stubs, id)) return stubs[id];
    return localRequire(id.startsWith('@/') ? path.join(root, id.slice(2)) : id);
  }, exports);
  return exports;
}
stubs['@/components/AchievementCelebration'] = loadView('components/AchievementCelebration.tsx');
stubs['@/components/dashboard/ProgressBanner'] = loadView('components/dashboard/ProgressBanner.tsx');
stubs['@/components/exam/FirstQuestionStep'] = loadView('components/exam/FirstQuestionStep.tsx');
const { DashboardV2 } = loadView('components/v2/DashboardV2.tsx');
const { ResultsV2 } = loadView('components/v2/ResultsV2.tsx');

function render(view, props) {
  cards = [];
  images = [];
  celebration = undefined;
  return renderToStaticMarkup(React.createElement(view, props));
}
const plainText = (html) => html.replace(/<[^>]*>/g, '');
const dashboard = (exam = TIMESTABLES) => render(DashboardV2, { exam });
const testCards = () => cards.filter((card) => card.title.startsWith('🎯'));
const heroTiger = () => images.find((image) => image.alt === 'Tiger mascot').src;

function timesTablesResult(raw, number = 1) {
  const session = createSession(TIMESTABLES, getBank('timestables').questions, number);
  const byId = getQuestionIndex('timestables');
  session.stages[0].questionIds.slice(0, raw).forEach((id) => {
    const question = byId.get(id);
    session.stages[0].answers[id] = question.format === 'numeric' ? question.numeric.answers[0] : question.correct;
  });
  const result = scoreSession(TIMESTABLES, session, byId);
  assert.equal(result.composite, raw * 4, '25-question check keeps its actual percent scoring');
  return result;
}

function saveResult(result) {
  state.results[result.key] = result;
}

function learnBasics(drill) {
  for (const skill of basicsFor(drill)) {
    state.basics[basicsKey(TIMESTABLES.id, skill.id)] = {
      done: true, firstTry: skill.questions.length, total: skill.questions.length,
      completedAt: '2026-01-01T00:00:00.000Z',
    };
  }
}

function completePhoneSteps() {
  const bank = getBank(TIMESTABLES.id).questions;
  for (const drill of TIMESTABLES.drills) {
    learnBasics(drill);
    const masteredIds = drillQuestions(bank, drill, TIMESTABLES).map((q) => q.id);
    state.drills[drillKey(TIMESTABLES.id, drill.key)] = {
      masteredIds, wrongQueue: [], seen: masteredIds.length, correct: masteredIds.length,
    };
  }
}

test('every V2 exam uses steps without a score picker or default target', () => {
  for (const exam of EXAMS_V2) {
    for (const key of ['defaultGoal', 'fixedGoal', 'goalChoices', 'goalNotes']) assert.ok(!(key in exam), exam.id);
    assert.doesNotMatch(exam.copy.heroSubs.join(' '), /your goal|goal hit|you.re ready/i, exam.id);
    if (exam.passPct !== undefined) assert.equal(exam.composite.unit, '%', exam.id);
  }
});

test('new and returning Times Tables learners skip the score picker and cannot edit the target', () => {
  const routes = v2Routes(TIMESTABLES);
  const firstDrill = TIMESTABLES.drills[0];
  const firstSkill = basicsFor(firstDrill)[0];
  for (const savedGoal of [undefined, 60, 80, 90, 100]) {
    state = emptyState();
    if (savedGoal !== undefined) state.goals.timestables = savedGoal;
    const html = dashboard();
    assert.doesNotMatch(html, /What score are you aiming for\?|Change your goal|Pick a target/);
    assert.doesNotMatch(plainText(html), /Change/);
    assert.doesNotMatch(plainText(html), /Goal 100%/);
    assert.match(html, /aria-valuetext="0\/16"/);
    assert.equal(cards[0].stamp.label, 'Start here');
    assert.equal(cards[0].href, routes.basics(firstDrill.key, firstSkill.id));
    assert.equal(cards[0].href, '/times-tables/practice/1?skill=ttGroupsOf');
    assert.match(html, /Welcome!/);
    assert.ok(html.match(/<a [^>]*aria-label="Continue · [^>]+>/)[0].includes(`href="${cards[0].href}"`));
    assert.equal(cards[0].isPremiumLocked, false);
    assert.equal(celebration.allComplete, false);
    assert.equal(heroTiger(), getTigerAsset(TIMESTABLES.id, 4));
  }
});

test('returning Times Tables progress stays visible with an obsolete saved target', () => {
  state = emptyState();
  state.goals.timestables = 60;
  learnBasics(TIMESTABLES.drills[0]);
  const html = dashboard();
  assert.doesNotMatch(html, /What score are you aiming for\?|Pick a target/);
  assert.doesNotMatch(plainText(html), /Goal 100%/);
  assert.match(html, /aria-valuetext="1\/16"/);
  assert.equal(cards[0].completed, true);
  assert.equal(cards[0].stamp.label, 'Complete!');
  assert.equal(cards[0].href, v2Routes(TIMESTABLES).drill(TIMESTABLES.drills[0].key));
  assert.doesNotMatch(html, /Welcome!/);
  assert.ok(html.match(/<a [^>]*aria-label="Continue · [^>]+>/)[0].includes(`href="${cards[1].href}"`));
});

test('a restored account opener renders its green step without a browser reference', () => {
  state = emptyState();
  const drill = TIMESTABLES.drills[0];
  const question = drillQuestions(getBank(TIMESTABLES.id).questions, drill, TIMESTABLES)[0];
  state.firstQuestions.timestables = { step: drillKey(TIMESTABLES.id, drill.key), question: question.id };
  const html = dashboard();
  assert.match(html, /aria-valuetext="1\/17"/);
  assert.equal(cards[0].title, 'Answer your first question');
  assert.equal(cards[0].completed, true);
  assert.equal(cards[0].stamp.color, 'green');
  assert.equal(cards[1].stamp.label, 'Start here');
  assert.equal(cards[1].stepNumber, 2);
  assert.doesNotMatch(dashboard(SAT), /Answer your first question/);
});

test('completion return links have focusable progress rows on the dashboard', () => {
  state = emptyState();
  const html = dashboard();
  for (const drill of TIMESTABLES.drills) {
    for (const kind of ['basics', 'drill']) {
      assert.match(html, new RegExp(`id="progress-${kind}:${drill.key}"[^>]*tabindex="-1"`));
    }
  }
  for (const check of TIMESTABLES.tests) {
    assert.match(html, new RegExp(`id="progress-test:${check.number}"[^>]*tabindex="-1"`));
  }
});

test('SAT and NCLEX show the first step immediately and accept any finished score', () => {
  for (const [exam, savedGoal] of [[SAT, 1300], [NCLEX, 75]]) {
    state = emptyState();
    const fresh = dashboard(exam);
    assert.doesNotMatch(fresh, /What score are you aiming for|goal|pick a target/i);
    assert.equal(cards[0].stamp.label, 'Start here');
    assert.equal(testCards()[0].completed, false);
    assert.deepEqual(state.goals, {}, 'no score target saved');
    state.goals[exam.id] = savedGoal;
    assert.equal(dashboard(exam), fresh);
    const routes = v2Routes(exam);
    const firstDrill = exam.drills[0];
    assert.equal(cards[0].href, basicsFor(firstDrill).length ? routes.drill(firstDrill.key) : routes.drillQuestions(firstDrill.key));

    for (const score of [exam.composite.min, savedGoal - 1, savedGoal]) {
      state.results = {
        sample: { key: 'sample', examId: exam.id, testNumber: 1, completedAt: '2026-01-01T00:00:00.000Z', composite: score, sections: [], items: [] },
      };
      dashboard(exam);
      assert.equal(testCards()[0].completed, true);
      assert.equal(testCards()[0].subtitle, `Best: ${score}${exam === SAT ? '' : '%'}`);
      assert.equal(testCards()[1].completed, false);
      const resultHtml = render(ResultsV2, { exam, testNumber: 1 });
      assert.match(resultHtml, /Practice test complete!/);
      assert.doesNotMatch(resultHtml, /goal|passed/i);
    }
  }
});

test('a published pass mark uses actual correct counts even when the percentage rounds up', () => {
  const attempt = { sections: [{raw: 4, total: 5}, {raw: 28, total: 41}], composite: 70, length: 'half' };
  const below = testProgress(NZENSF, attempt);
  assert.equal(below.complete, false);
  assert.equal(below.score, 69.6);
  attempt.sections[1].raw++;
  attempt.composite = 72;
  assert.equal(testProgress(NZENSF, attempt).complete, true);
});

test('a passing attempt stays complete after a lower retake, while results reflect the latest attempt', () => {
  state = emptyState();
  state.goals.psm = 60;
  const attempt = (raw) => {
    const session = createSession(PSM, getBank(PSM.id).questions, 1);
    const byId = getQuestionIndex(PSM.id);
    for (const id of session.stages[0].questionIds.slice(0, raw)) session.stages[0].answers[id] = byId.get(id).correct;
    return scoreSession(PSM, session, byId);
  };
  state.results.latest = attempt(67);
  dashboard(PSM);
  assert.equal(testCards()[0].completed, false);
  assert.equal(testCards()[0].stamp.label, 'Retake it');
  assert.match(testCards()[0].subtitle, /Best: 84%.*Need 85%/);
  assert.match(render(ResultsV2, { exam: PSM, testNumber: 1 }), /Need 85%/);
  state.results.latest = attempt(68);
  assert.match(render(ResultsV2, { exam: PSM, testNumber: 1 }), /Passed!/);
  state.results.earlier = state.results.latest;
  state.results.latest = attempt(40);
  dashboard(PSM);
  assert.equal(testCards()[0].completed, true);
  assert.equal(testCards()[0].stamp.label, 'Passed!');
  assert.equal(testCards()[0].subtitle, 'Best: 85%');
  const html = render(ResultsV2, { exam: PSM, testNumber: 1 });
  assert.match(html, /50%/);
  assert.match(html, /-35 vs last attempt/);
  assert.doesNotMatch(html, /Passed!/);
});

test('Basics completion does not depend on test scores or a saved target', () => {
  for (const savedGoal of [undefined, 60, 80, 90, 100]) {
    state = emptyState();
    if (savedGoal !== undefined) state.goals.timestables = savedGoal;
    for (const drill of TIMESTABLES.drills) learnBasics(drill);
    const html = dashboard();
    assert.match(html, /aria-valuetext="6\/16"/);
    for (const [index, drill] of TIMESTABLES.drills.entries()) {
      assert.equal(basicsComplete(state.basics, TIMESTABLES, drill), true);
      assert.equal(cards[index * 2].completed, true);
      assert.equal(cards[index * 2 + 1].completed, false, 'learning basics does not complete drill mastery');
    }
    assert.ok(testCards().every((card) => !card.completed));
    assert.equal(celebration.allComplete, false);
  }
});

test('test stamps, step counter, tiger and Super Amazing count finished checks once', () => {
  state = emptyState();
  state.goals.timestables = 100;
  completePhoneSteps();
  assert.match(dashboard(), /aria-valuetext="12\/16"/);
  assert.equal(celebration.allComplete, false);
  for (const [index, check] of TIMESTABLES.tests.entries()) {
    saveResult(timesTablesResult(24, check.number));
    state.results[`lower-${check.number}`] = timesTablesResult(12, check.number);
    const html = dashboard();
    const done = 13 + index;
    assert.match(html, new RegExp(`aria-valuetext="${done}/16"`));
    assert.equal(testCards().filter((card) => card.completed).length, index + 1);
    assert.equal(testCards()[index].stamp.label, 'Complete!');
    assert.equal(testCards()[index].subtitle, 'Best: 96%');
    assert.equal(celebration.dashboardKey, 'v2:timestables');
    assert.equal(celebration.totalSteps, 16);
    assert.equal(celebration.allComplete, done === 16);
    if (done === 16) assert.doesNotMatch(html, /aria-label="Continue · /);
    else assert.ok(html.match(/<a [^>]*aria-label="Continue · [^>]+>/)[0].includes(`href="${testCards()[index + 1].href}"`));
    assert.equal(heroTiger(), getTigerAsset(TIMESTABLES.id, done === 16 ? 1 : 2));
  }
});

test('Times Tables distinguishes completing a check from getting full marks', () => {
  for (const raw of [0, 15, 20, 23, 24, 25]) {
    state = emptyState();
    state.goals.timestables = 60;
    const result = timesTablesResult(raw);
    saveResult(result);
    const html = render(ResultsV2, { exam: TIMESTABLES, testNumber: 1 });
    assert.match(plainText(html), /Your score/);
    assert.doesNotMatch(html, /Score estimate|goal/i);
    assert.ok(plainText(html).includes(`${result.composite}%`));
    assert.match(html, /href="\/times-tables\/dashboard\?completed=test:1"/);
    if (raw === 25) assert.match(html, /Full marks!/);
    else assert.doesNotMatch(html, /Full marks!/);
    dashboard();
    assert.equal(testCards()[0].completed, true);
  }
});

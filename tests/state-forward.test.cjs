// The family dashboard sends someone on to their state's version only when that
// leaves no national work behind and the state version is in their language
// (lib/stateForward.ts). CNA gained its first state (Florida) on Dec 12, 2026,
// with many people already studying the national CNA exam, some in Spanish.
require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { getExamById, getExamVariant } = require('../lib/exams.ts');
const { examHasWork, mayForwardToVariant } = require('../lib/stateForward.ts');
const { searchAllTests } = require('../lib/testSearch.ts');

const cna = getExamById('cna');
const fl = getExamVariant('cna', 'FL');
const none = { completedTests: [], currentTests: {}, trainingSets: {} };

test('the national CNA exam keeps its ids and Florida is its state version', () => {
  assert.equal(cna.stateCode, 'CNA');
  assert.equal(cna.slug, '/cna');
  assert.deepEqual(cna.trainingSets.map((s) => s.id), [1101, 1102, 1103, 1104]);
  assert.equal(fl.id, 'cna-fl');
  assert.equal(fl.variantOf, 'cna');
  assert.equal(fl.stateCode, 'CNA_FL');
  assert.equal(fl.slug, '/cna/fl');
});

test('work counts only on the exam it belongs to', () => {
  assert.equal(examHasWork(cna, none), false);
  assert.equal(examHasWork(cna, { ...none, completedTests: [{ state: 'CNA', testNumber: 1102 }] }), true);
  assert.equal(examHasWork(cna, { ...none, completedTests: [{ state: 'DMV', testNumber: 1102 }] }), false);
  assert.equal(examHasWork(cna, { ...none, currentTests: { 1101: { questions: [{}] } } }), true);
  assert.equal(examHasWork(cna, { ...none, currentTests: { 1101: { questions: [] } } }), false);
  assert.equal(examHasWork(cna, { ...none, trainingSets: { 1103: { masteredIds: ['CNA-X'], wrongQueue: [] } } }), true);
  assert.equal(examHasWork(cna, { ...none, trainingSets: { 1103: { masteredIds: [], wrongQueue: [] } } }), false);
  const flSet = fl.trainingSets[0].id;
  assert.equal(examHasWork(fl, { ...none, trainingSets: { [flSet]: { wrongQueue: ['CNAFL-X'] } } }), true);
  assert.equal(examHasWork(cna, { ...none, trainingSets: { [flSet]: { wrongQueue: ['CNAFL-X'] } } }), false);
});

test('a new visitor goes on to the state version', () => {
  assert.equal(mayForwardToVariant(cna, fl, 'en', none), true);
});

test('someone with national progress and none in the state stays on the national exam', () => {
  const work = { ...none, completedTests: [{ state: 'CNA', testNumber: 1101 }] };
  assert.equal(mayForwardToVariant(cna, fl, 'en', work), false);
  const both = { ...work, trainingSets: { [fl.trainingSets[0].id]: { masteredIds: ['CNAFL-X'] } } };
  assert.equal(mayForwardToVariant(cna, fl, 'en', both), true);
});

test('a Spanish-speaking visitor only moves to a state with a complete Spanish bank', () => {
  assert.ok(Object.keys(cna.translations ?? {}).includes('es'));
  assert.equal(mayForwardToVariant(cna, fl, 'es', none), !!fl.translations?.es);
  assert.equal(mayForwardToVariant(cna, { ...fl, translations: undefined }, 'es', none), false);
});

test('no forwarding to another family or to nothing', () => {
  assert.equal(mayForwardToVariant(cna, undefined, 'en', none), false);
  assert.equal(mayForwardToVariant(cna, getExamVariant('realestate', 'FL'), 'en', none), false);
});

test('search finds the CNA state versions and leaves CCNA and KCNA alone', () => {
  const top = (q) => searchAllTests(q, 'US').hits[0]?.href;
  assert.equal(top('florida cna'), '/cna/fl/dashboard');
  assert.equal(top('florida nursing assistant exam'), '/cna/fl/dashboard');
  assert.equal(top('cna'), '/cna/dashboard');
  assert.equal(top('texas cna'), '/cna/tx/dashboard');
  assert.equal(top('ohio nurse aide exam'), '/cna/oh/dashboard');
  assert.equal(top('oregon cna'), '/cna/or/dashboard');
  // A state with no CNA version yet stays on the national test.
  const { states } = require('../data/states.ts');
  const uncovered = states.find((s) => !getExamVariant('cna', s.code));
  if (uncovered) assert.equal(top(`${uncovered.name.toLowerCase()} cna`), '/cna/dashboard');
  assert.equal(top('ccna'), '/ccna/dashboard');
  assert.equal(top('kcna'), '/kubernetes-cloud-native-associate/dashboard');
});

// Security guard became a family on Dec 12, 2026, with California, Florida and Texas
// as its first state versions. The national exam keeps its ids, slug and landing, and
// anyone with national progress stays on it.
const security = getExamById('security');
const secCa = getExamVariant('security', 'CA');

test('the national security guard exam keeps its ids and California is a state version', () => {
  assert.equal(security.stateCode, 'SECGUARD');
  assert.equal(security.slug, '/security-guard');
  assert.equal(security.landingPath, '/security-guard-practice-test');
  assert.deepEqual(security.trainingSets.map((s) => s.id), [3601, 3602, 3603, 3604, 3605]);
  assert.equal(security.variantOf, undefined);
  assert.equal(secCa.id, 'security-ca');
  assert.equal(secCa.variantOf, 'security');
  assert.equal(secCa.stateCode, 'SECGUARD_CA');
  assert.equal(secCa.slug, '/security-guard/ca');
  assert.equal(getExamVariant('security', 'FL').id, 'security-fl');
  assert.equal(getExamVariant('security', 'TX').id, 'security-tx');
  assert.equal(getExamVariant('security', 'NY'), undefined);
});

test('someone with national security guard progress stays on the national exam', () => {
  assert.equal(mayForwardToVariant(security, secCa, 'en', none), true);
  const work = { ...none, completedTests: [{ state: 'SECGUARD', testNumber: 3601 }] };
  assert.equal(examHasWork(security, work), true);
  assert.equal(mayForwardToVariant(security, secCa, 'en', work), false);
});

test('security guard searches reach the state versions, and armed guard searches keep theirs', () => {
  const top = (q) => searchAllTests(q, 'US').hits[0]?.href;
  assert.equal(top('unarmed security guard'), '/security-guard/dashboard');
  assert.equal(top('california security guard test'), '/security-guard/ca/dashboard');
  assert.equal(top('texas security guard'), '/security-guard/tx/dashboard');
  assert.equal(top('new york security guard'), '/security-guard/dashboard');
  assert.equal(top('armed security guard test'), '/armed-guard/dashboard');
});

// Scored questions per section from the April 2026 PSI California bulletin.
// New state id blocks keep work on the existing NIC exams separate.
const CA_THEORY = [
  ['cosmetology', 6000, 'cosmetology', [30, 19, 2, 3, 10, 12, 4, 4, 8, 8]],
  ['esthetician', 40500, 'esthetician', [30, 14, 13, 2, 5, 11]],
  ['barber', 11100, 'barber', [26, 13, 4, 7, 6, 6, 4, 19]],
  ['nailtech', 34500, 'manicurist', [30, 11, 6, 13]],
];

for (const [family, base, term, counts] of CA_THEORY) {
  test(`${family}: California uses the PSI theory outline, with national progress preserved`, () => {
    const national = getExamById(family);
    const ca = getExamVariant(family, 'CA');
    assert.equal(national.idBase, base);
    assert.equal(ca.theoryProvider, 'PSI');
    assert.equal(ca.passPct, null);
    assert.doesNotMatch(ca.copy.heroSubs.join(' '), /null%|75%/);
    assert.equal(ca.slug, `${national.slug}/ca`);
    assert.deepEqual(Object.values(ca.blueprint), counts);
    assert.deepEqual(ca.trainingSets.flatMap((s) => s.categories).sort(), Object.keys(ca.blueprint).sort());
    assert.ok(Object.keys(ca.blueprint).every((k) => ca.categoryLabels[k]));
    assert.equal(mayForwardToVariant(national, ca, 'en', none), true);
    const work = { ...none, completedTests: [{ state: national.stateCode, testNumber: base + 1 }] };
    assert.equal(mayForwardToVariant(national, ca, 'en', work), false);
    assert.equal(searchAllTests(`california ${term}`, 'US').hits[0]?.href, `${ca.slug}/dashboard`);
    assert.equal(searchAllTests(`arizona ${term}`, 'US').hits[0]?.href, `${national.slug}/dashboard`);
  });
}

// PSI Texas bulletins 703, 701, 713 and 715, November 30, 2026.
// For manicurists, add the two Nail Care subtopics to check the official total.
const TX_WRITTEN = [
  ['cosmetology', 'cosmetology operator', [20, 28, 40, 6, 6]],
  ['barber', 'class a barber', [13, 25, 4, 12, 6, 6, 4, 15]],
  ['nailtech', 'manicurist', [12, 20, 3, 25]],
  ['esthetician', 'esthetician', [15, 19, 12, 21, 8]],
];
for (const [family, term, counts] of TX_WRITTEN) {
  test(`${family}: Texas written practice follows the Texas outline and keeps existing progress isolated`, () => {
    const national = getExamById(family);
    const ca = getExamVariant(family, 'CA');
    const tx = getExamVariant(family, 'TX');
    assert.equal(tx.theoryProvider, 'PSI');
    assert.equal(tx.passPct, 70);
    assert.equal(tx.questionsPerTest, counts.reduce((a, b) => a + b));
    assert.equal(tx.slug, `${national.slug}/tx`);
    const { txManicures, txNailEnhancements, ...subjects } = tx.blueprint;
    const actual = Object.values(subjects);
    if (family === 'nailtech') actual.push(txManicures + txNailEnhancements);
    assert.deepEqual(actual, counts);
    assert.equal(tx.trainingSets.length, 4);
    assert.deepEqual(tx.trainingSets.flatMap((set) => set.categories).sort(), Object.keys(tx.blueprint).sort());
    assert.ok(Object.keys(tx.blueprint).every((key) => tx.categoryLabels[key]));
    assert.equal(tx.testCount + tx.statePracticeCount + tx.trainingSets.length, 8);
    assert.equal(searchAllTests(`texas ${term}`, 'US').hits[0]?.href, `${tx.slug}/dashboard`);
    assert.equal(mayForwardToVariant(national, tx, 'en', none), true);
    const work = { ...none, completedTests: [{ state: national.stateCode, testNumber: national.idBase + 1 }] };
    assert.equal(mayForwardToVariant(national, tx, 'en', work), false);
    assert.notEqual(ca.stateCode, tx.stateCode);
    assert.notEqual(ca.questionIdPrefix, tx.questionIdPrefix);
  });
}

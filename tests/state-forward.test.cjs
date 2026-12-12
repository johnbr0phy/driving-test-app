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

test('someone studying in a language the state version lacks stays on the national exam', () => {
  assert.ok(Object.keys(cna.translations ?? {}).includes('es'));
  assert.equal(mayForwardToVariant(cna, fl, 'es', none), false);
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

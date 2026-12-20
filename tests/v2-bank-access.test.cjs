require('tsx/cjs');
require('tsx/esm/api').register();
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { useV2Premium } = require('../hooks/useV2Premium.ts');
const { hasV2Ui } = require('../lib/v2/ui/registry.ts');
const { getBank, getQuestionIndex, installV2Bank } = require('../lib/v2/bank.ts');
const { getV2BankForAccess } = require('../lib/v2/bankAccess.ts');
const { EXAMS_V2, getExamV2 } = require('../lib/v2/registry.ts');
const { drillQuestions } = require('../lib/v2/training.ts');
const { studyLanguages } = require('../lib/v2/studyTranslations.ts');

test('v2 free banks retain only free tests, exact free drill selections and their supporting content', async () => {
  const ids = questions => questions.map(q => q.id);
  for (const exam of EXAMS_V2.filter(e => e.premium)) {
    const { lockedTests, lockedDrills } = exam.premium;
    const full = await getV2BankForAccess(exam, true);
    const free = await getV2BankForAccess(exam, false);
    assert.deepEqual(ids(free.questions), ids(full.questions), exam.id);
    const visible = new Set();
    for (const t of exam.tests.filter(t => !lockedTests.includes(t.number))) {
      for (const q of full.questions) if (q.test === t.number) visible.add(q.id);
    }
    for (const drill of exam.drills) {
      const expected = drillQuestions(full.questions, drill, exam);
      const actual = drillQuestions(free.questions, drill, exam);
      assert.deepEqual(ids(actual), ids(expected), exam.id + ':' + drill.key);
      if (!lockedDrills.includes(drill.key)) for (const q of expected) visible.add(q.id);
    }
    const passages = new Set();
    for (const [i, q] of full.questions.entries()) {
      const item = free.questions[i];
      assert.ok(!q.redacted, q.id);
      if (visible.has(q.id)) {
        assert.deepEqual(item, q, q.id);
        if (q.stimulusId) passages.add(q.stimulusId);
      } else {
        assert.equal(item.redacted, true, q.id);
        assert.equal(item.stem, '');
        assert.equal(item.explanation, '');
        const allowed = ['id', 'section', 'domain', 'skill', 'difficulty', 'test', 'module', 'format', 'redacted', 'stem', 'explanation'];
        assert.deepEqual(Object.keys(item).filter(k => !allowed.includes(k)), [], q.id);
      }
    }
    assert.deepEqual(new Set(Object.keys(free.stimuli)), passages, exam.id);
    for (const lang of studyLanguages(exam.id)) {
      assert.deepEqual(new Set(Object.keys(free.translations[lang])), visible, exam.id);
      assert.equal(Object.keys(full.translations[lang]).length, full.questions.length);
    }
    // The next request must always start from the original bank.
    assert.equal(getBank(exam.id).questions, full.questions, exam.id);
  }
});

test('v2 school exams stay complete even without a premium account', async () => {
  const exam = getExamV2('sat');
  assert.equal(await getV2BankForAccess(exam, false), getBank(exam.id));
});

test('switching accounts replaces the v2 review index and translations', async () => {
  const exam = getExamV2('techplus');
  const full = await getV2BankForAccess(exam, true);
  const free = await getV2BankForAccess(exam, false);
  const paidId = free.questions.find(q => q.redacted).id;
  const client = { ...exam, id: 'client', language: 'hu' };
  for (const access of [true, false, true]) {
    await installV2Bank(client, access ? full : free, access);
    assert.deepEqual(useV2Premium(client.id), { isPremium: access, ready: true });
    assert.ok(hasV2Ui(client.language));
    assert.equal(getQuestionIndex(client.id).has(paidId), access);
    assert.equal(!!getBank(client.id).translations.es[paidId], access);
  }
});

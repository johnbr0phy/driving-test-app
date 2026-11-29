require('tsx/cjs');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { TOEICREAD } = require('../lib/v2/exams/toeicread.ts');
const { getBank, getQuestionIndex } = require('../lib/v2/bank.ts');
const { createSession, resolveAdaptive, scoreSession, sessionStagesOf, withLength } = require('../lib/v2/session.ts');
require('../lib/v2/banks/toeicread.ts');

const bank = getBank(TOEICREAD.id).questions;
const byId = getQuestionIndex(TOEICREAD.id);

test('both TOEIC forms default to four timed blocks, preserving every question and whole passage in order', () => {
  for (const { number } of TOEICREAD.tests) {
    const full = createSession(TOEICREAD, bank, number, 'full');
    const blocks = createSession(TOEICREAD, bank, number);
    assert.equal(blocks.length, 'blocks');
    assert.equal(blocks.key, full.key);
    assert.deepEqual(blocks.stages.flatMap(stage => stage.questionIds), full.stages[0].questionIds);
    const defs = sessionStagesOf(TOEICREAD, blocks.length);
    assert.equal(defs.length, 4);
    const passageBlocks = new Map();
    blocks.stages.forEach((stage, index) => {
      assert.equal(stage.questionIds.length, 25);
      assert.equal(stage.remaining, 1125);
      assert.equal(stage.runningSince, undefined);
      assert.deepEqual(Object.keys(stage.optionOrder), stage.questionIds);
      assert.equal(defs[index].module.questionCount, 25);
      assert.equal(defs[index].module.timeLimit, stage.remaining);
      assert.equal(resolveAdaptive(TOEICREAD, bank, blocks, index, byId), stage);
      for (const id of stage.questionIds) {
        const passage = byId.get(id).stimulusId;
        if (!passage) continue;
        if (passageBlocks.has(passage)) assert.equal(passageBlocks.get(passage), index, passage);
        passageBlocks.set(passage, index);
      }
    });
    assert.ok(passageBlocks.size > 0);
  }
});

test('block scoring accounts for all 100 questions once, including unanswered items, across saved breaks', () => {
  let blocks = createSession(TOEICREAD, bank, 2);
  const expected = [25, 15, 0, 12];
  for (const correct of expected) {
    const stage = blocks.stages[blocks.stage];
    stage.questionIds.slice(0, correct).forEach(id => { stage.answers[id] = byId.get(id).correct; });
    stage.submittedAt = new Date().toISOString();
    if (blocks.stage < blocks.stages.length - 1) {
      blocks.stage++;
      blocks = JSON.parse(JSON.stringify(blocks));
      assert.equal(withLength(TOEICREAD, bank, blocks, 'full'), blocks);
      assert.equal(blocks.stages[blocks.stage].remaining, 1125);
      assert.equal(blocks.stages[blocks.stage].runningSince, undefined);
    }
  }
  const result = scoreSession(TOEICREAD, blocks, byId);
  const section = result.sections[0];
  assert.equal(result.length, 'blocks');
  assert.equal(section.total, 100);
  assert.equal(section.raw, 52);
  assert.equal(section.scaled, 52);
  assert.equal(result.composite, 52);
  assert.deepEqual(section.byModule.map(module => module.raw), expected);
  assert.equal(result.items.length, 100);
  assert.equal(new Set(result.items.map(item => item.id)).size, 100);
});

test('full and half attempts saved before blocks retain their layout and time, and new attempts can choose either', () => {
  const previous = { ...TOEICREAD, practiceBlockSize: undefined };
  for (const [length, count, seconds] of [['full', 100, 4500], ['half', 50, 2250]]) {
    const legacy = JSON.parse(JSON.stringify(createSession(previous, bank, 1, length)));
    assert.equal(legacy.length, length === 'full' ? undefined : 'half');
    assert.equal(sessionStagesOf(TOEICREAD, legacy.length).length, 1);
    assert.equal(legacy.stages[0].remaining, seconds);
    const initial = { ...createSession(TOEICREAD, bank, 1), timing: 'untimed' };
    const chosen = withLength(TOEICREAD, bank, initial, length);
    assert.deepEqual(chosen.stages[0].questionIds, legacy.stages[0].questionIds);
    assert.equal(chosen.stages[0].questionIds.length, count);
    assert.equal(chosen.stages[0].remaining, seconds);
    assert.equal(chosen.timing, 'untimed');
    assert.equal(chosen.startedAt, initial.startedAt);
    assert.equal(withLength(TOEICREAD, bank, chosen, 'blocks').stages.length, 4);
  }
});

test('switching formats cannot erase work after pausing the first block', () => {
  const session = createSession(TOEICREAD, bank, 1);
  const first = session.stages[0];
  const id = first.questionIds[0];
  for (const saved of [{ answers: { [id]: [1] } }, { flagged: [id] }, { eliminated: { [id]: [0] } }, { remaining: first.remaining - 1 }]) {
    const paused = { ...session, stages: [{ ...first, ...saved }, ...session.stages.slice(1)] };
    assert.equal(withLength(TOEICREAD, bank, paused, 'full'), paused);
  }
});

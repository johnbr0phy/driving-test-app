// ID blocks from a hash of the exam id (lib/idBlocks.ts) and the open PR clash check
// (lib/openPrIds.ts, scripts/check-open-pr-ids.ts). Two builds cut from the same main must
// get different blocks, the blocks must stay inside their bands, and the check must find
// two branches that add the same block or the same question id prefix.
require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { ALL_EXAMS, examSetBase, examTestTotal } = require('../lib/exams.ts');
const { EXAM_HASH_BAND, EXAM_ID_BLOCK, examIdBaseFor, stateIdBaseFor, hashedBlock, fnv1a } = require('../lib/idBlocks.ts');
const { STATE_HASH_BAND, STATE_ID_BANDS, STATE_ID_BLOCK, inStateBand, isStateBlockBase } = require('../lib/stateIdBands.ts');
const { addedBlocks, blockClashes, idBasesIn, prefixesIn, questionPrefix } = require('../lib/openPrIds.ts');

const live = () =>
  ALL_EXAMS.flatMap((e) => [
    [e.idBase + 1, e.idBase + examTestTotal(e)],
    [examSetBase(e) + 1, examSetBase(e) + e.trainingSets.length],
  ]);

test('the hash is stable', () => {
  // Pinned so a change to the hash, which would move every future block, is a choice.
  assert.equal(fnv1a(''), 0x811c9dc5);
  assert.equal(fnv1a('a'), 0xe40c292c);
  assert.equal(examIdBaseFor('norway-car', []), examIdBaseFor('norway-car', []));
});

test('the hashed bands hold whole blocks, do not overlap each other and no live exam uses them', () => {
  assert.equal(EXAM_HASH_BAND.from % EXAM_ID_BLOCK, 0);
  assert.equal((EXAM_HASH_BAND.to + 1) % EXAM_ID_BLOCK, 0);
  assert.ok(STATE_ID_BANDS.includes(STATE_HASH_BAND));
  assert.ok(EXAM_HASH_BAND.to < STATE_HASH_BAND.from);
  for (const b of STATE_ID_BANDS) assert.ok(b.to < EXAM_HASH_BAND.from || b.from > EXAM_HASH_BAND.to);
  assert.ok(STATE_HASH_BAND.to < Number.MAX_SAFE_INTEGER);
  for (const e of ALL_EXAMS) {
    if (e.variantOf) continue;
    assert.ok(!inStateBand(e.idBase + 1), `${e.id} is inside a state band`);
  }
});

test('a new v1 exam gets an aligned block inside its band that no live exam uses', () => {
  const taken = live();
  for (const id of ['norway-car', 'cfa-l2', 'citb-ecs', 'pccn', 'hu-c']) {
    const base = examIdBaseFor(id, taken);
    assert.ok(base >= EXAM_HASH_BAND.from && base + EXAM_ID_BLOCK - 1 <= EXAM_HASH_BAND.to, `${id} ${base}`);
    assert.equal((base - EXAM_HASH_BAND.from) % EXAM_ID_BLOCK, 0);
    assert.ok(!inStateBand(base + 1));
    assert.ok(taken.every(([lo, hi]) => hi < base + 1 || lo > base + EXAM_ID_BLOCK), `${id} ${base} is taken`);
  }
});

test('a new state version gets a block of 50 that the state register accepts', () => {
  const base = stateIdBaseFor('security-wa', live());
  assert.ok(base >= STATE_HASH_BAND.from && base <= STATE_HASH_BAND.to);
  assert.ok(isStateBlockBase(base));
  assert.ok(inStateBand(base + STATE_ID_BLOCK));
});

test('two builds cut from the same main get different blocks', () => {
  // The old rule ("next unused hundred above the highest idBase") gave both the same block,
  // because it read only the branch. The hash reads the exam id too.
  const taken = live();
  assert.notEqual(examIdBaseFor('norway-car', taken), examIdBaseFor('cfa-l2', taken));
});

test('a taken block moves to the next free one, and many exams never overlap', () => {
  const band = { from: 1000, to: 1999 };
  const first = hashedBlock('x', band, 100, []);
  const second = hashedBlock('x', band, 100, [[first + 1, first + 3]]);
  assert.equal(second, first + 100 > band.to ? band.from : first + 100);
  assert.throws(() => hashedBlock('x', band, 100, [[1000, 1999]]), /No free ID block/);

  const taken = [];
  for (let i = 0; i < 3000; i++) {
    const base = examIdBaseFor(`exam-${i}`, taken);
    assert.ok(taken.every(([lo, hi]) => hi < base + 1 || lo > base + EXAM_ID_BLOCK), `exam-${i} overlaps`);
    assert.ok(base >= EXAM_HASH_BAND.from && base + EXAM_ID_BLOCK - 1 <= EXAM_HASH_BAND.to);
    taken.push([base + 1, base + EXAM_ID_BLOCK]);
  }
});

test('the open PR check finds the blocks a branch adds', () => {
  const main = 'const a: ExamConfig = {\n  idBase: 100,\n};\n{ "idBase": 35200 }';
  const head = main + '\nconst b: ExamConfig = {\n  idBase: 2478300,\n  setIdBase: 2478300,\n};\n{ "idBase": 19064500 }';
  assert.deepEqual(idBasesIn(main), [100, 35200]);
  const added = addedBlocks(main, head, 'lib/exams.ts');
  assert.deepEqual(added.map((b) => [b.base, b.width]), [[2478300, 100], [2478300, 100], [19064500, 50]]);
  assert.deepEqual(addedBlocks(main, main, 'lib/exams.ts'), []);
});

test('the open PR check flags overlapping blocks and nothing else', () => {
  const block = (base) => ({ base, width: inStateBand(base + 1) ? STATE_ID_BLOCK : EXAM_ID_BLOCK, file: 'lib/exams.ts' });
  assert.equal(blockClashes([block(71700)], [block(71700)]).length, 1);
  assert.equal(blockClashes([block(71700)], [block(71750)]).length, 1);
  assert.equal(blockClashes([block(71700)], [block(71800)]).length, 0);
  assert.equal(blockClashes([block(35200)], [block(35250)]).length, 0);
  assert.equal(blockClashes([block(35200)], [block(35200)]).length, 1);
});

test('the open PR check reads question id prefixes', () => {
  assert.equal(questionPrefix('SECTX-014'), 'SECTX-');
  assert.equal(questionPrefix('AAFCS-FND-001'), 'AAFCS-FND-');
  assert.deepEqual([...prefixesIn(JSON.stringify([{ questionId: 'NOR-B-001' }, { questionId: 'NOR-B-002' }]))], ['NOR-B-']);
  assert.deepEqual([...prefixesIn(JSON.stringify({ questions: [{ questionId: 'X-1' }] }))], ['X-']);
  assert.equal(prefixesIn('not json').size, 0);
});

// One register of the ID ranges that state versions use (Dec 2026).
//
// A state version (an ExamConfig with variantOf and jurisdiction) takes one block of 50
// ids: tests idBase+1.., training sets idBase+1... Before this file the free ranges were
// only written in docs/claude/v1-engine.md, so new exams were placed into old state ranges
// and the comments in lib/exams.ts went stale. tests/state-id-register.test.cjs keeps the
// register true: no other exam may use an id inside STATE_ID_BANDS, and every state
// version must sit in a legacy range or a band.

/** Size of one state version's ID block. */
export const STATE_ID_BLOCK = 50;

/** The band where new state versions get a block from a hash of their id (lib/idBlocks.ts). */
export const STATE_HASH_BAND = { from: 10_000_000, to: 19_999_999 } as const;

/**
 * Free bands for new state versions (rows in lib/stateVariantSpecs.json). Each band is
 * inclusive and holds whole blocks of 50: block bases run from `from` to `to + 1 - 50`.
 * Only state versions may use ids here.
 */
export const STATE_ID_BANDS: readonly { from: number; to: number }[] = [
  // CNA states use 37500 to 39999; security guard states (Dec 2026) take blocks from 36000.
  { from: 35200, to: 39999 },
  { from: 52000, to: 53999 },
  // Life & health and P&C state versions (Dec 2026): life & health blocks from 90000,
  // P&C blocks from 92000, so parallel builds of other families never meet them.
  { from: 90000, to: 93999 },
  // Hashed band (Dec 15 2026): stateIdBaseFor() in lib/idBlocks.ts places each new state
  // version here from a hash of its id, so two branches built at the same time do not pick
  // the same block. 200,000 blocks of 50.
  STATE_HASH_BAND,
];

/**
 * Ranges that the first 48 state versions (hand-written until Dec 12 2026, rows since) use. Kept so their ids never move.
 * Do not add new state versions here: use STATE_ID_BANDS. Other exams own the gaps
 * between and around these ranges (for example 40250 and up).
 */
export const LEGACY_STATE_ID_RANGES: readonly { from: number; to: number; what: string }[] = [
  { from: 3900, to: 5999, what: 'real estate, life & health and P&C, first two batches and LA' },
  { from: 40000, to: 40249, what: 'real estate MO 40000, MA 40050, MD 40150, CO 40200' },
  { from: 61900, to: 62049, what: 'notary CA 61900, NY 62000' },
];

/** True when id lies inside one of the free state bands. */
export function inStateBand(id: number): boolean {
  return STATE_ID_BANDS.some((b) => id >= b.from && id <= b.to);
}

/** True when a state version's idBase is a legacy block or a block base inside a band. */
export function isStateBlockBase(idBase: number): boolean {
  if (LEGACY_STATE_ID_RANGES.some((r) => idBase >= r.from && idBase <= r.to)) return true;
  return STATE_ID_BANDS.some((b) => idBase >= b.from && idBase + STATE_ID_BLOCK - 1 <= b.to && (idBase - b.from) % STATE_ID_BLOCK === 0);
}

/**
 * The lowest free block base in the bands, given the idBases already taken. Two branches
 * that call this at the same time get the same block, so new state versions use
 * stateIdBaseFor() in lib/idBlocks.ts (or `npx tsx scripts/next-id.ts --state <id>`).
 */
export function nextStateIdBase(taken: Iterable<number>): number {
  const used = new Set(taken);
  for (const b of STATE_ID_BANDS) {
    for (let base = b.from; base + STATE_ID_BLOCK - 1 <= b.to; base += STATE_ID_BLOCK) {
      if (!used.has(base)) return base;
    }
  }
  throw new Error('No free state ID block left in STATE_ID_BANDS: add a band to lib/stateIdBands.ts');
}

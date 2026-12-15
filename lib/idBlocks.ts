// ID blocks that do not depend on the branch (Dec 15 2026).
//
// Every exam takes a block of store ids: tests idBase+1.., training sets idBase+1... Until
// now a new exam took "the next unused hundred above the highest idBase" and a new state
// version took the lowest free block of 50. Both answers depend only on the branch they run
// on, so two builds cut from the same main picked the same block and one of them had to move
// its ids after review (four "move IDs" commits on Dec 12 2026 alone).
//
// Here the block comes from a hash of the exam's own id, inside a band large enough that two
// different exams almost never land on the same block (about 1 in 90,000 for a v1 exam,
// 1 in 200,000 for a state version). If the hashed block is taken on this branch, the next
// free block is used. scripts/check-open-pr-ids.ts is the net in CI for the rare clash
// between two open PRs. Existing exams keep their ids: this only places new ones.

import { STATE_HASH_BAND, STATE_ID_BLOCK } from "./stateIdBands";

/** Size of one v1 exam's ID block. The largest exam (CDL) uses 26 ids. */
export const EXAM_ID_BLOCK = 100;

/** The band where new v1 exams get a block from a hash of their id. 90,000 blocks of 100. */
export const EXAM_HASH_BAND = { from: 1_000_000, to: 9_999_999 } as const;

/** An inclusive range of ids already in use. */
export type IdRange = readonly [number, number];

/** 32-bit FNV-1a: small, stable across Node versions and machines. */
export function fnv1a(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/**
 * The block base for `key` inside `band`: the hashed block, or the next free one after it
 * (wrapping round the band). A block is free when none of ids base+1..base+size is in `taken`.
 */
export function hashedBlock(key: string, band: { from: number; to: number }, size: number, taken: Iterable<IdRange>): number {
  const ranges = [...taken].filter(([lo, hi]) => hi >= lo && hi >= band.from && lo <= band.to);
  const blocks = Math.floor((band.to + 1 - band.from) / size);
  const free = (base: number) => ranges.every(([lo, hi]) => hi < base + 1 || lo > base + size);
  const start = fnv1a(key) % blocks;
  for (let i = 0; i < blocks; i++) {
    const base = band.from + ((start + i) % blocks) * size;
    if (free(base)) return base;
  }
  throw new Error(`No free ID block of ${size} left in ${band.from}-${band.to}`);
}

/** idBase for a new v1 exam with this id. */
export function examIdBaseFor(examId: string, taken: Iterable<IdRange>): number {
  return hashedBlock(examId, EXAM_HASH_BAND, EXAM_ID_BLOCK, taken);
}

/** idBase for a new state version with this id (for example "security-wa"). */
export function stateIdBaseFor(variantId: string, taken: Iterable<IdRange>): number {
  return hashedBlock(variantId, STATE_HASH_BAND, STATE_ID_BLOCK, taken);
}

/** Taken ranges from bare idBase values (for scripts that read lib/exams.ts as text). */
export function rangesFromIdBases(idBases: Iterable<number>, size = EXAM_ID_BLOCK): IdRange[] {
  return [...idBases].map((b) => [b + 1, b + size] as const);
}

// Pure helpers for scripts/check-open-pr-ids.ts (Dec 15 2026): find the ID blocks and
// question id prefixes a branch adds over main, and the ones two branches both add.
// tests/exam-id-unique.test.cjs sees one tree only, so it cannot catch two open PRs that
// each pass alone and clash once both merge. This can.

import { EXAM_ID_BLOCK } from "./idBlocks";
import { inStateBand, STATE_ID_BLOCK } from "./stateIdBands";

/** One ID block a branch adds: ids base+1..base+width. */
export interface AddedBlock {
  base: number;
  width: number;
  file: string;
}

/** Every idBase and setIdBase value written in a file (lib/exams.ts or lib/stateVariantSpecs.json). */
export function idBasesIn(text: string): number[] {
  return [...text.matchAll(/"?(?:idBase|setIdBase)"?\s*:\s*(\d+)/g)].map((m) => +m[1]);
}

/** The width a block with this base reserves: 50 in the state bands, 100 elsewhere. */
export function blockWidth(base: number): number {
  return inStateBand(base + 1) ? STATE_ID_BLOCK : EXAM_ID_BLOCK;
}

/** The idBase values in `head` that `base` does not have (counted, so a moved value shows). */
export function addedBlocks(baseText: string, headText: string, file: string): AddedBlock[] {
  const left = new Map<number, number>();
  for (const v of idBasesIn(baseText)) left.set(v, (left.get(v) ?? 0) + 1);
  const added: AddedBlock[] = [];
  for (const v of idBasesIn(headText)) {
    const n = left.get(v) ?? 0;
    if (n > 0) left.set(v, n - 1);
    else added.push({ base: v, width: blockWidth(v), file });
  }
  return added;
}

/** Pairs of blocks, one from each list, whose id ranges overlap. */
export function blockClashes(mine: AddedBlock[], theirs: AddedBlock[]): [AddedBlock, AddedBlock][] {
  const out: [AddedBlock, AddedBlock][] = [];
  for (const m of mine) {
    for (const t of theirs) {
      if (m.base < t.base + t.width && t.base < m.base + m.width) out.push([m, t]);
    }
  }
  return out;
}

/** "SECTX-014" -> "SECTX-": the part of a question id before its number. */
export function questionPrefix(questionId: string): string {
  return questionId.replace(/\d+$/, "");
}

/** The question id prefixes in a question bank file's text. */
export function prefixesIn(bankText: string): Set<string> {
  const out = new Set<string>();
  try {
    const data = JSON.parse(bankText);
    const rows = Array.isArray(data) ? data : data?.questions ?? [];
    for (const q of rows) if (q && typeof q.questionId === "string") out.add(questionPrefix(q.questionId));
  } catch {
    // A file that does not parse is the bank checks' problem, not this one's.
  }
  return out;
}

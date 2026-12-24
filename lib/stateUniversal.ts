/**
 * State banks filled by reference. A state version's bank can hold more questions than its
 * full-length form (`bank` on its row in lib/stateVariantSpecs.json). The extra ones are either
 * copied into the state's own bank file or, as here, listed by ID: data/universal/<id>.json
 * names questions of the family's national bank under the state's own categories, and the
 * state's bank module (scripts/build-state-bank-modules.ts) adds them when it loads. A fix to
 * a national question then reaches every state that lists it.
 *
 * A listed question's ID is the state's prefix, "X" and the rest of the national ID
 * (PESTPA-XMGT-003). The X sorts it after the state's original questions in every category,
 * which keeps the full-length form as it was: the form takes the first IDs of each category.
 */
import type { Question } from "@/types";

export interface UniversalList {
  /** The state version, e.g. "pesticide-pa". */
  exam: string;
  /** The national bank file the IDs come from. */
  bank: string;
  /** National question IDs under the state's category keys. */
  categories: Record<string, string[]>;
  /** National questions kept out, by reason, for the next reader. Not used by the site. */
  left_out?: Record<string, string[]>;
  /** The independent state-fit read. tools/evidence/changes.py refuses a list without one. */
  review: { reader: string; date: string; list: string } | null;
}

const MARK = "X";

/** The national question behind a listed one ("PESTPA-XMGT-003" -> "PESTICIDE-MGT-003"), so a report on it reaches the bank that holds its text. */
export function nationalQuestionId(questionId: string, prefixes: { state: string; national: string }): string | null {
  const mark = prefixes.state + MARK;
  return questionId.startsWith(mark) ? prefixes.national + questionId.slice(mark.length) : null;
}

/** The state's own questions first, then the listed national ones under the state's IDs. */
export function withUniversal(own: Question[], national: Question[], list: UniversalList, state: string, prefixes: { state: string; national: string }): Question[] {
  const byId = new Map(national.map((q) => [q.questionId, q]));
  const used = new Set(own.map((q) => q.sourceQuestionId));
  const added = Object.entries(list.categories).flatMap(([category, ids]) =>
    ids.map((id): Question => {
      const q = byId.get(id);
      if (!q) throw new Error(`${list.exam}: ${id} is not in ${list.bank}`);
      if (used.has(id)) throw new Error(`${list.exam}: ${id} is already in the state bank or listed twice`);
      used.add(id);
      return {
        ...q,
        state,
        category: category as Question["category"],
        questionId: `${prefixes.state}${MARK}${id.slice(prefixes.national.length)}`,
        sourceQuestionId: id,
      };
    })
  );
  // The full-length form takes the first question IDs of each category: an added one must never be among them.
  for (const q of added) {
    const late = own.find((o) => o.category === q.category && o.questionId.localeCompare(q.questionId) >= 0);
    if (late) throw new Error(`${list.exam}: ${q.questionId} must sort after ${late.questionId}, or the full-length form changes`);
  }
  return [...own, ...added];
}

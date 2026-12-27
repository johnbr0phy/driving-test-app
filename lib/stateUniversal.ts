/**
 * State banks filled by reference. A state version's bank can hold more questions than its
 * full-length form (`bank` on its row in lib/stateVariantSpecs.json). The extra ones are either
 * copied into the state's own bank file or, as here, listed by ID: data/universal/<id>.json
 * names questions of the family's national bank, or of several sibling state banks (the four
 * beauty families also share theirs with each other, and title agent states list real estate broker questions), under the state's own categories, and the state's bank module (scripts/build-state-bank-modules.ts)
 * adds them when it loads. A fix to a question then reaches every state that lists it.
 *
 * A listed question's ID is the state's prefix, "X" and the rest of the ID it has at home:
 * PESTICIDE-MGT-003 is PESTPA-XMGT-003, and Alabama's REBRAL-PROP-024 is REBRTX-XAL-PROP-024
 * in Texas. A question from another family's bank keeps its whole ID: COSMOAL-INF-002 is
 * NAILTX-XCOSMOAL-INF-002. The X sorts it after the state's original questions in every category, which keeps
 * the full-length form as it was: the form takes the first IDs of each category.
 */
import type { Question } from "@/types";

export interface UniversalList {
  /** The state version, e.g. "pesticide-pa". */
  exam: string;
  /** The bank file the IDs come from: the national one, or a list of state banks (siblings, or a related family's), which may name the national one too. */
  bank: string | string[];
  /** Question IDs of those banks under the state's category keys. */
  categories: Record<string, string[]>;
  /** Questions kept out, by reason, for the next reader. Not used by the site. */
  left_out?: Record<string, string[]>;
  /** The independent state-fit read. tools/evidence/changes.py refuses a list without one. */
  review: { reader: string; date: string; list: string } | null;
}

const MARK = "X";

/** The question behind a listed one ("PESTPA-XMGT-003" -> "PESTICIDE-MGT-003", "REBRTX-XAL-PROP-024" -> "REBRAL-PROP-024"), so a report on it reaches the bank that holds its text. */
export function nationalQuestionId(questionId: string, prefixes: { state: string; national: string }): string | null {
  const mark = prefixes.state + MARK;
  if (!questionId.startsWith(mark)) return null;
  const rest = questionId.slice(mark.length);
  // Another family's question keeps its whole ID: a prefix of six letters or more, the state code included.
  if (/^[A-Z]{6,}-[A-Z]/.test(rest)) return rest;
  // A sibling's ID keeps its state code, and every state prefix is the family's letters, the code and "-".
  return (/^[A-Z]{2}-[A-Z]/.test(rest) ? prefixes.state.slice(0, -3) : prefixes.national) + rest;
}

/** The state's own questions first, then the listed ones (`source` holds their rows) under the state's IDs. */
export function withUniversal(own: Question[], source: Question[], list: UniversalList, state: string, prefixes: { state: string; national: string }): Question[] {
  const byId = new Map(source.map((q) => [q.questionId, q]));
  // A sibling's question can itself adapt a national one (sourceQuestionId): two adaptations of it never meet in one bank.
  const used = new Set(own.map((q) => q.sourceQuestionId));
  const added = Object.entries(list.categories).flatMap(([category, ids]) =>
    ids.map((id): Question => {
      const q = byId.get(id);
      if (!q) throw new Error(`${list.exam}: ${id} is not in ${list.bank}`);
      const root = q.sourceQuestionId ?? id;
      if (used.has(id) || used.has(root)) throw new Error(`${list.exam}: ${id} is already in the state bank or listed twice`);
      used.add(id).add(root);
      const letters = prefixes.state.slice(0, -3);
      const home = id.startsWith(prefixes.national) ? prefixes.national.length : id.startsWith(letters) ? letters.length : 0;
      const questionId = `${prefixes.state}${MARK}${id.slice(home)}`;
      if (nationalQuestionId(questionId, prefixes) !== id) throw new Error(`${list.exam}: ${id} cannot be read back from ${questionId}`);
      return { ...q, state, category: category as Question["category"], questionId, sourceQuestionId: id };
    })
  );
  // The full-length form takes the first question IDs of each category: an added one must never be among them.
  // Not compared: a row copied into the state's own file (title agent), which carries the X and names its origin. Those
  // sort after the form's questions too, and tests/state-universal.test.cjs compares the whole form, question by question.
  const originals = own.filter((o) => !(o.questionId.startsWith(prefixes.state + MARK) && o.sourceQuestionId && o.sourceQuestionId !== o.questionId));
  for (const q of added) {
    const late = originals.find((o) => o.category === q.category && o.questionId.localeCompare(q.questionId) >= 0);
    if (late) throw new Error(`${list.exam}: ${q.questionId} must sort after ${late.questionId}, or the full-length form changes`);
  }
  return [...own, ...added];
}

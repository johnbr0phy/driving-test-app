/**
 * Universal questions in a state version. A state exam can be short (Pennsylvania's
 * pesticide core has 50 questions), so its bank is topped up to 200 with questions
 * from the family's national bank. They are never copied: data/universal/<id>.json
 * lists national question IDs under the state's own categories, and the state's bank
 * module (scripts/build-state-bank-modules.ts) adds them here when it loads. A fix to
 * a national question reaches every state that lists it.
 *
 * A universal question's ID is the state's prefix, "UNI-" and the rest of the national
 * ID (PESTPA-UNI-MGT-003), so progress stays with the state version.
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

const MARK = "UNI-";

export function isUniversalQuestion(q: Pick<Question, "questionId">, statePrefix: string): boolean {
  return q.questionId.startsWith(statePrefix + MARK);
}

/** The national question behind a universal one ("PESTPA-UNI-MGT-003" -> "PESTICIDE-MGT-003"), so a report on it reaches the bank that holds its text. */
export function nationalQuestionId(questionId: string, prefixes: { state: string; national: string }): string | null {
  return isUniversalQuestion({ questionId }, prefixes.state) ? prefixes.national + questionId.slice(prefixes.state.length + MARK.length) : null;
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
  return [...own, ...added];
}

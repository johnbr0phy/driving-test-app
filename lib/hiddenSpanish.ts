import ids from "./hiddenSpanish.json";

/**
 * Exams whose Spanish version is switched off until its translation is
 * repaired (docs/claude/v1-engine.md, "Hidden Spanish versions"). One list for
 * v1 exams, state versions and v2 exams. The banks, copy and landing pages stay
 * in the repo: deleting an id from lib/hiddenSpanish.json brings its Spanish
 * back everywhere.
 */
export const HIDDEN_SPANISH: readonly string[] = ids;

export function isSpanishHidden(id: string, hidden: readonly string[] = HIDDEN_SPANISH): boolean {
  return hidden.includes(id);
}

/** The exam without its Spanish translation when that is hidden, else the same object. */
export function withoutHiddenSpanish<T extends { id: string; translations?: { es?: unknown } }>(
  exam: T, hidden: readonly string[] = HIDDEN_SPANISH,
): T {
  if (!exam.translations?.es || !isSpanishHidden(exam.id, hidden)) return exam;
  const { es: _es, ...others } = exam.translations;
  return { ...exam, translations: Object.keys(others).length ? others : undefined };
}

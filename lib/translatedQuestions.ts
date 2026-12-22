import type { Question } from "@/types";

const textFields = ["question", "optionA", "optionB", "optionC", "optionD", "explanation"] as const;
type QuestionText = Pick<Question, typeof textFields[number]>;

// New translations need only the six displayed strings, keyed by canonical
// question ID. Existing full JSON banks pass through the same validation.
export type TranslatedSource = Record<string, QuestionText> | Question[];

export function translatedQuestions(base: Question[], source: TranslatedSource, label: string): Question[] {
  const rows = new Map<string, QuestionText>();
  if (Array.isArray(source)) {
    for (const row of source) {
      if (rows.has(row.questionId)) throw new Error(`Duplicate translation for ${label} ${row.questionId}`);
      rows.set(row.questionId, row);
    }
  } else {
    for (const [id, text] of Object.entries(source)) rows.set(id, text);
  }

  const result = base.map(q => {
    const text = rows.get(q.questionId);
    const where = `${label} ${q.questionId}`;
    if (!text) throw new Error(`Missing translation for ${where}`);
    rows.delete(q.questionId);
    if (Array.isArray(source)) {
      const row = text as Question;
      for (const field of ["type", "state", "sourceQuestionId", "category", "correctAnswer", "correctIndex", "optionOrder"] as const) {
        if (row[field] !== q[field]) throw new Error(`Mismatched ${field} for ${where}`);
      }
    } else if (Object.keys(text).length !== textFields.length) {
      throw new Error(`Expected only translated text for ${where}`);
    }
    // Never spread translated metadata over the canonical scoring key.
    const translated = { ...q };
    for (const field of textFields) {
      if (typeof text[field] !== "string" || !text[field].trim()) {
        throw new Error(`Missing ${field} for ${where}`);
      }
      translated[field] = text[field];
    }
    return translated;
  });
  if (rows.size) throw new Error(`Unknown question ID for ${label}: ${rows.keys().next().value}`);
  return result;
}

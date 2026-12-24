import { Question } from "@/types";
import type { ExamId } from "./exams";
import type { TestLanguage } from "@/i18n";
import { isSpanishHidden } from "./hiddenSpanish";
import { translatedQuestions, type TranslatedSource } from "./translatedQuestions";

// The server registers source banks. The browser registers only its scoped response.
const BANKS: Partial<Record<ExamId, Question[]>> = {};

type Translations<T> = Partial<Record<TestLanguage, T>>;
const TRANSLATED_BANKS: Partial<Record<ExamId, Translations<Question[]>>> = {};

// Validate the complete source once on registration. A scoped browser
// response already has canonical rows, some with all their text withheld.
export function registerExamBanks(
  banks: Partial<Record<ExamId, Question[]>>,
  translations: Partial<Record<ExamId, Translations<TranslatedSource>>> = {},
) {
  const localized: typeof TRANSLATED_BANKS = {};
  for (const id of Object.keys(translations) as ExamId[]) {
    const base = banks[id];
    if (!base) throw new Error(`Missing base bank for ${id}`);
    const sources = translations[id]!;
    const resolved: Translations<Question[]> = {};
    for (const lang of Object.keys(sources) as TestLanguage[]) {
      resolved[lang] = translatedQuestions(base, sources[lang]!, `${id}/${lang}`);
    }
    localized[id] = resolved;
  }
  Object.assign(BANKS, banks);
  for (const id of Object.keys(banks) as ExamId[]) TRANSLATED_BANKS[id] = localized[id];
}

/** A declared translation must have its own bank. Never serve the base under its name. */
export function getTranslatedExamQuestions(id: ExamId, lang: TestLanguage): Question[] {
  const bank = TRANSLATED_BANKS[id]?.[lang];
  if (!bank) throw new Error(`Missing translated bank for ${id}/${lang}`);
  return bank;
}

export function getExamQuestions(examId: ExamId, language?: TestLanguage): Question[] {
  // No language means the exam's own bank (a native exam's English translation is never a default).
  // A hidden Spanish bank stays registered, so its text keeps being checked, but is never served.
  if (language === "es" && isSpanishHidden(examId)) language = undefined;
  const bank = (language ? TRANSLATED_BANKS[examId]?.[language] : undefined) ?? BANKS[examId];
  if (!bank) throw new Error(`No question bank registered for ${examId}: import "@/lib/banks/${examId}" in the page`);
  return bank;
}

// Paid-only rows keep the index metadata used by deterministic test slices,
// progress migration and counts. No prompt, choices, answer or explanation.
type BankRow = Question | Pick<Question, "questionId" | "type" | "state" | "category" | "sourceQuestionId">;
export interface ExamBankPayload {
  questions: BankRow[];
  translations: Partial<Record<TestLanguage, BankRow[]>>;
}

export function hasExamBank(id: ExamId) { return !!BANKS[id]; }

const fullBanks = new Set<ExamId>();
export function hasFullBank(id: ExamId) {
  return fullBanks.has(id);
}

export function installExamBank(id: ExamId, bank: ExamBankPayload, fullAccess: boolean) {
  const restore = (rows: BankRow[]): Question[] => rows.map(q => "question" in q ? q : {
    ...q, question: "", optionA: "", optionB: "", optionC: "", optionD: "",
    correctAnswer: "", correctIndex: -1, explanation: "",
  });
  const translations: Partial<Record<TestLanguage, Question[]>> = {};
  for (const [lang, rows] of Object.entries(bank.translations)) translations[lang as TestLanguage] = restore(rows);
  BANKS[id] = restore(bank.questions);
  TRANSLATED_BANKS[id] = translations;
  if (fullAccess) fullBanks.add(id);
  else fullBanks.delete(id);
}

// A resumed attempt has an immutable answer order. Only change its display
// text when the stored order still maps the key to the same answer.
export function translateAttempt(id: ExamId, questions: Question[], lang: TestLanguage): Question[] {
  const bank = getExamQuestions(id, lang);
  const byId = new Map(bank.map(q => [q.questionId, q]));
  return questions.map(saved => {
    const row = byId.get(saved.questionId);
    const order = saved.optionOrder;
    if (!row?.question || !order || [...order].sort().join("") !== "ABCD" ||
        order[saved.correctIndex] !== row.correctAnswer) return saved;
    const options = [row.optionA, row.optionB, row.optionC, row.optionD];
    const [optionA, optionB, optionC, optionD] = [...order].map(key => options["ABCD".indexOf(key)]);
    return { ...saved, question: row.question, explanation: row.explanation, optionA, optionB, optionC, optionD };
  });
}

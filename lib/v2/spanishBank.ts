// Server only. Overlay visible text on the bank *after* access filtering.
// Keep original option positions, answer keys, skill filters and score rules.
import type { TestLanguage } from "@/i18n";
import type { QuestionBank, QuestionV2, Stimulus } from "./types";

type QuestionText = Pick<QuestionV2,
  "skillLabel" | "stem" | "explanation" | "passage" | "options" | "rows" | "columns" | "blanks" | "groups" | "figure"
>;

export interface SpanishV2Bank {
  questions: Record<string, QuestionText>;
  stimuli: Record<string, Omit<Stimulus, "id">>;
}

function checkedText(value: string | undefined, id: string): string {
  if (typeof value !== "string" || !value.trim()) throw new Error("Missing translated text for " + id);
  return value;
}

function checkedList<T>(items: T[] | undefined, count: number, id: string): T[] {
  if (!Array.isArray(items) || items.length !== count) throw new Error("Mismatched translated choices for " + id);
  return items;
}

function choices(items: string[] | undefined, count: number, id: string) {
  return checkedList(items, count, id).map(item => checkedText(item, id));
}

function translateQuestion(source: QuestionV2, es: QuestionText): QuestionV2 {
  const { id } = source;
  const q = { ...source, stem: checkedText(es?.stem, id), explanation: checkedText(es?.explanation, id) };
  if (source.passage) q.passage = checkedText(es.passage, id);
  for (const key of ["options", "rows", "columns"] as const) {
    if (source[key]) q[key] = choices(es[key], source[key].length, id);
  }
  if (source.blanks) {
    const blanks = checkedList(es.blanks, source.blanks.length, id);
    q.blanks = source.blanks.map((blank, i) => choices(blanks[i], blank.length, id));
  }
  if (source.groups) {
    const groups = checkedList(es.groups, source.groups.length, id);
    q.groups = source.groups.map((group, i) => ({
      ...group,
      label: checkedText(groups[i].label, id),
      options: choices(groups[i].options, group.options.length, id),
    }));
  }
  if (source.figure) q.figure = { ...source.figure, alt: checkedText(es.figure?.alt, id) };
  return q;
}

export function spanishBank(examId: string, bank: QuestionBank, es: SpanishV2Bank): QuestionBank {
  return translatedBank(examId, bank, es, "es");
}

export function translatedBank(examId: string, bank: QuestionBank, es: SpanishV2Bank, language: TestLanguage): QuestionBank {
  const englishPassages = new Set<string>();
  const questions = bank.questions.map(q => {
    if (q.redacted) return q;
    // MAP Growth offers Reading and Math in Spanish, but Language Usage
    // assesses English grammar and editing, including its shared passages.
    if (language === "es" && examId === "mapgrowth" && q.section === "language") {
      if (q.stimulusId) englishPassages.add(q.stimulusId);
      return q;
    }
    const text = es.questions[q.id];
    const translated = translateQuestion(q, text);
    if (language !== "es" && q.skill) translated.skillLabel = checkedText(text.skillLabel, q.id);
    return translated;
  });

  const stimuli: QuestionBank["stimuli"] = {};
  for (const [id, source] of Object.entries(bank.stimuli)) {
    if (englishPassages.has(id)) {
      stimuli[id] = source;
      continue;
    }
    const tr = es.stimuli[id];
    const item = { ...source, text: checkedText(tr?.text, id) };
    if (source.title) item.title = checkedText(tr.title, id);
    if (source.figure) item.figure = { ...source.figure, alt: checkedText(tr.figure?.alt, id) };
    stimuli[id] = item;
  }
  return { questions, stimuli };
}

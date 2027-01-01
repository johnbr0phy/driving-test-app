import { pickV2 } from "@/lib/landingTryQuestion";
import { getV2BankForAccess } from "./bankAccess";
import { localizeV2 } from "./languages";
import { isPrintable } from "./printable";
import { v2Routes } from "./registry";
import { heldOutTests } from "./training";
import type { ExamV2Config, QuestionV2 } from "./types";

/** The public landing only receives samples from the guest bank. Keep the
 * redacted slots in place until the hero's drill selection has run. */
export async function spanishLandingQuestions(original: ExamV2Config) {
  return translatedLandingQuestions(original, "es");
}

export async function translatedLandingQuestions(original: ExamV2Config, language: "es" | "fr" | "zh" | "ko" | "ja" | "de" | "ar") {
  const bank = await getV2BankForAccess(original, false, language);
  const copy = language === "es" ? bank.spanishCopy : bank.localizedCopy?.language === language ? bank.localizedCopy.copy : undefined;
  if (!copy && original.language !== language) throw new Error("Missing landing data for " + original.id + "." + language);
  const exam = copy ? localizeV2(original, copy, language) : original;
  const held = heldOutTests(exam);
  const ids = new Set<string>();
  const questions = bank.questions.map(q => {
    if (q.redacted || held.includes(q.test) || (language === "es" && exam.id === "mapgrowth" && q.section === "language")) return q;
    // The shared printable renderer resolves ids in the original English
    // bank. Inline the accessible translated passage instead, for this page only.
    if (q.stimulusId) {
      const s = bank.stimuli[q.stimulusId];
      if (!s || s.figure || q.passage) return q;
      const passage = s.title ? "**" + s.title + "**\n\n" + s.text : s.text;
      q = { ...q, stimulusId: undefined, passage };
    }
    if (isPrintable(exam.id, q, "any")) ids.add(q.id);
    return q;
  });
  const first = pickV2(v2Routes(exam).dashboard + "?lang=" + language, language, { ids }, questions);
  if (!first) throw new Error("No free translated practice question for " + exam.id);

  const sample: QuestionV2[] = [];
  const candidates = questions.filter(q => ids.has(q.id) && q.id !== first.questionId)
    .sort((a, b) => Number(!!a.passage) - Number(!!b.passage) || a.id.localeCompare(b.id));
  // Prefer different topics. On passage-based exams avoid repeating a text.
  for (const q of candidates) {
    if (sample.some(other => other.domain === q.domain)) continue;
    if (q.passage && (first.passage?.text === q.passage || sample.some(other => other.passage === q.passage))) continue;
    sample.push(q);
    if (sample.length === 4) break;
  }
  if (!sample.length) throw new Error("No translated sample questions for " + exam.id);
  return { exam, first, sample };
}

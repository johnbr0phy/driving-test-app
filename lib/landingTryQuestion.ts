import { getExamTrainingSetQuestions } from "@/lib/examTestGenerator";
import { examBaseLanguage, examSetId, getExamById, getExamByPath, localizeExam, trainingParts } from "@/lib/exams";
import { getExamRoutes } from "@/lib/examRoutes";
import { getSignIdForQuestion } from "@/lib/signImages";
import { lockedTrainingParts } from "@/lib/examLocks";
import type { Question } from "@/types";
import { hasPositionDependentAnswers } from "@/lib/shuffleOptions";
import { getBank } from "@/lib/v2/bank";
import { relabelChoices } from "@/lib/v2/grading";
import { isDrillLocked } from "@/lib/v2/premium";
import { isPrintable, samplePassage } from "@/lib/v2/printable";
import { getExamV2ByPath, v2Routes } from "@/lib/v2/registry";
import { drillKey, drillQuestions } from "@/lib/v2/training";
import type { DrillDef, QuestionV2 } from "@/lib/v2/types";
import type { TestLanguage } from "@/i18n";

// ─── "Try one now" on a landing ──────────────────────────────────────────────
// One real question from a free training set or drill. Record the answer
// in its original step and open that same step on "Keep going".
// Picked on the server from the bank the page already imports for its sample
// questions; a page that does not import its bank shows no card.

export type LandingTryQuestion = {
  examId: string;
  setId: number;
  questionId: string;
  category: string;
  stem: string;
  /** Options as shown, rotated so keys do not always sit at one letter. */
  options: string[];
  correctIndex: number;
  /** Bank letter of each shown option ("CDAB"), for the option pick counts. */
  optionOrder: string;
  explanation: string;
  practiceHref: string;
  /** Set on v2 exams: the answer goes to this drill, not a training set. */
  v2?: { drillKey: string; domain: string; order: number[]; carryOver?: { legacyKey: string; questionIds: string[] } };
  /**
   * v2 only: the text carries bank markup (bold, line breaks, KaTeX), so the
   * server hero draws it with RichTextStatic instead of as plain text.
   */
  rich?: boolean;
  /** v2 only: the short shared passage the question is about (rich text). */
  passage?: { title?: string; text: string };
};

const LETTERS = ["A", "B", "C", "D"] as const;
const LETTERS6 = ["A", "B", "C", "D", "E", "F"];
/** Markup the card cannot draw: KaTeX, bold, underline, tables, lists, line breaks. */
const RICH = /\$|\*\*|__|\||\{\{|\[\[|\n/;
const POSITIONAL = /\b(all|none) of the above\b|\b(both|either|neither)\b.*\b[A-F]\b|\b[A-F]\s+(and|or)\s+[A-F]\b/i;

/** Languages whose pages are written in Latin script. */
const LATIN_LANGS = new Set<string>(["en", "es", "vi", "de", "fr", "it", "pl", "nl", "pt", "sv", "da", "fi", "hu", "ro"]);

/**
 * True when most letters in the text are Latin script. A v2 bank can hold a
 * section in another language (the Hindi part of REET, UPTET, UP Police...),
 * and those questions are often the shortest, so without this check an
 * English landing opened on a Hindi grammar question.
 */
export function mostlyLatin(text: string): boolean {
  const letters = text.match(/\p{L}/gu)?.length ?? 0;
  if (!letters) return true;
  const latin = text.match(/\p{Script=Latin}/gu)?.length ?? 0;
  return latin * 2 >= letters;
}

/** A topic can narrow the free pool. Never fall back to an unrelated question. */
export type TryTopic = { ids: ReadonlySet<string>; drillKey?: string };

/** Soft budget with wrapping included. Exam titles, scripts and device widths vary. */
export const TRY_FITS_CHARS = 220;
// Aim for a short first read (about 20 words). If set 1 needs more room,
// look across every free set before settling on the most compact item.
const FIRST_SET_TARGET = 120;

/**
 * Rank the whole card. On a narrow phone the stem gets about 26 characters
 * per line and a choice gets 19 after the badge and arrow. Weight a full
 * extra button more than another line of the stem. Wrapped choices can
 * use some existing padding. Never trim the question or drop a choice.
 */
function cardCost(stem: string, options: string[]): number {
  const wraps = (text: string, width: number) =>
    text.split(/\n+/).reduce((lines, s) => lines + Math.max(1, Math.ceil(s.length / width)), 0) - 1;
  let cost = stem.length + wraps(stem, 26) * 18 + Math.max(0, options.length - 4) * 45;
  for (const option of options) cost += option.length + wraps(option, 19) * 10;
  return cost;
}

/** Prefer a compact plain question, then a standalone question, then a passage. */
export function pickV2(
  dashboardHref: string, lang?: TestLanguage, topic?: TryTopic,
  // Access-filtered, localized questions for a translated landing. Never
  // register these in the process-wide bank used by the English page.
  localized?: QuestionV2[],
): LandingTryQuestion | null {
  const exam = getExamV2ByPath(dashboardHref);
  if (!exam) return null;
  const pageLang = lang ?? exam.language ?? "en";
  // On a Latin-script page, prefer questions written in Latin script; fall
  // back to any question only when the exam has none.
  const scriptOk = (x: QuestionV2) => !LATIN_LANGS.has(pageLang) || mostlyLatin([x.stem, ...x.options!].join(" "));
  let bank;
  try {
    bank = localized ?? getBank(exam.id).questions;
  } catch {
    return null;
  }
  let best: { q: QuestionV2; drill: DrillDef; rich: boolean; tier: number; score: number } | undefined;
  for (const drill of exam.drills) {
    if (topic?.drillKey && drill.key !== topic.drillKey) continue;
    if (isDrillLocked(exam, drill.key, false)) continue;
    for (const q of drillQuestions(bank, drill, exam)) {
      if (q.redacted || (topic && !topic.ids.has(q.id))) continue;
      if (!isPrintable(exam.id, q, "any") || !q.options || q.options.length > 6 || !q.explanation) continue;
      if (/\||\{\{|\[\[/.test(q.explanation) || q.options.some((o) => /\||\{\{|\[\[|\n/.test(o))) continue;
      const passage = samplePassage(exam.id, q);
      const rich = !!passage || [q.stem, q.explanation, ...q.options].some((t) => RICH.test(t));
      const cost = cardCost(q.stem, q.options);
      // A short, printable rich item can beat an oversized plain one.
      // Keep the page's script first and a whole passage last.
      const shape = passage ? 2 : rich || cost > TRY_FITS_CHARS ? 1 : 0;
      const tier = (scriptOk(q) ? 0 : 3) + shape;
      const score = cost + (passage?.text.length ?? 0) + (rich ? 24 : 0);
      if (!best || tier < best.tier || (tier === best.tier && score < best.score)) {
        best = { q, drill, rich, tier, score };
      }
    }
  }
  if (!best) return null;
  const { q, drill, rich } = best;
  const explicitLanguage = new URLSearchParams(dashboardHref.split("?")[1]).get("lang");
  const languageQuery = explicitLanguage === pageLang ? "&lang=" + pageLang : "";
  const passage = samplePassage(exam.id, q);
  const n = q.options!.length;
  // A KaTeX option counts as a number only when it is one ("$-4$", not "$2x$").
  const nums = q.options!.map((o) => {
    const t = o.trim();
    const m = t.match(/^\$(-?\d[\d,]*(?:\.\d+)?)\$$/);
    if (m) return parseFloat(m[1].replace(/,/g, ""));
    return /^-?\d/.test(t) && !t.includes("$") ? parseFloat(t.replace(/,/g, "")) : NaN;
  });
  let order: number[];
  if (nums.every((v) => !Number.isNaN(v))) {
    // Number answers read smallest first, as the banks write them.
    order = nums.map((_, i) => i).sort((a, b) => nums[a] - nums[b]);
  } else {
    const r = q.lockedOrder || q.options!.some((o) => POSITIONAL.test(o)) ? 0 : hash(q.id) % n;
    order = Array.from({ length: n }, (_, i) => (i + r) % n);
  }
  return {
    examId: exam.id,
    setId: 0,
    questionId: q.id,
    category: q.domain,
    stem: q.stem,
    options: order.map((i) => q.options![i]),
    correctIndex: order.indexOf(q.correct![0]),
    optionOrder: order.map((i) => LETTERS6[i]).join(""),
    explanation: relabelChoices(q.explanation, order),
    practiceHref: v2Routes(exam).drillQuestions(drill.key) + languageQuery,
    v2: {
      drillKey: drillKey(exam.id, drill.key), domain: q.domain, order,
      ...(drill.legacyKey ? { carryOver: {
        legacyKey: drillKey(exam.id, drill.legacyKey),
        questionIds: drillQuestions(bank, drill, exam).map(item => item.id),
      } } : {}),
    },
    ...(rich ? { rich: true } : {}),
    ...(passage ? { passage: { ...(passage.title ? { title: passage.title } : {}), text: passage.text } } : {}),
  };
}

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

/** Reading-comprehension items: a whole passage never fits a hero. */
const PASSAGE_STEM = /^\s*(read the passage|passage:)/i;
/**
 * Trick wording that makes a first question harder than it needs to be. The
 * banks carry no difficulty rating and pick accuracy lives in Firestore, so
 * a short, direct question without these is the best offline proxy for easy.
 */
const TRICKY_STEM = /\b(not|except|least|never|false|incorrect|untrue)\b/i;
/** How many characters of length trick wording costs a candidate. */
const TRICKY_PENALTY = 150;

/**
 * `opts.examId`: the exact exam, for a state version, whose URL resolves to
 * its family. `opts.mention`: prefer questions whose stem names this (a state
 * landing passes the state, so the card asks about that state's own law);
 * falls back to any question when none in the free sets does.
 */
export function pickLandingTryQuestion(dashboardHref: string, lang?: TestLanguage, opts: { examId?: string; mention?: string; topic?: TryTopic } = {}): LandingTryQuestion | null {
  const { mention, topic } = opts;
  if (topic && !topic.ids.size) return null;
  const base = (opts.examId ? getExamById(opts.examId) : undefined) ?? getExamByPath(dashboardHref);
  if (!base) return pickV2(dashboardHref, lang, topic);
  const language = lang ?? examBaseLanguage(base);
  const exam = localizeExam(base, language);
  // Prefer set 1 if it has a short, direct question. Otherwise compare
  // every free set, keeping passages last and penalizing trick wording.
  const locked = new Set(lockedTrainingParts(base).map((p) => `${p.set.setNumber}:${p.part}`));
  type Pick = { q: Question; setNumber: number; part?: number; score: number };
  let best = null as Pick | null;
  const sets = [...exam.trainingSets].sort((a, b) => a.setNumber - b.setNumber);
  for (const def of sets) {
    const parts = trainingParts(def);
    for (const part of parts) {
      if (locked.has(`${def.setNumber}:${part.part}`)) continue;
      const partNo = parts.length > 1 ? part.part : undefined;
      let pool: Question[];
      try {
        pool = getExamTrainingSetQuestions(exam, def.setNumber, partNo, language);
      } catch {
        pool = [];
      }
      // An empty first set means the page did not import its bank: no card.
      if (!pool.length && def === sets[0] && part.part === 1) return null;
      for (const x of pool) {
        if (topic && !topic.ids.has(x.questionId)) continue;
        if (getSignIdForQuestion(x.questionId) || hasPositionDependentAnswers(x) || !x.explanation || !x.optionD) continue;
        if (mention && !x.question.includes(mention)) continue;
        const cost = cardCost(x.question, [x.optionA, x.optionB, x.optionC, x.optionD]);
        const score = cost + (PASSAGE_STEM.test(x.question) ? 100_000 : 0) + (TRICKY_STEM.test(x.question) ? TRICKY_PENALTY : 0);
        if (!best || score < best.score) best = { q: x, setNumber: def.setNumber, part: partNo, score };
      }
    }
    if (def === sets[0] && best && best.score <= TRY_FITS_CHARS) {
      const { question, optionA, optionB, optionC, optionD } = best.q;
      if (question.length + optionA.length + optionB.length + optionC.length + optionD.length <= FIRST_SET_TARGET) break;
    }
  }
  if (!best) return mention ? pickLandingTryQuestion(dashboardHref, lang, { examId: opts.examId, topic }) : null;
  const { q, setNumber, part } = best;
  const bank = [q.optionA, q.optionB, q.optionC, q.optionD];
  const key = Math.max(0, LETTERS.indexOf(q.correctAnswer as (typeof LETTERS)[number]));
  const r = hash(q.questionId) % 4;
  const order = [0, 1, 2, 3].map((i) => (i + r) % 4);
  const routes = getExamRoutes(base.id, language);
  const practice = routes.training(setNumber, part);
  // A learner can open the sample link in a new tab before the dashboard
  // saves the language. Keep a split training set's part parameter intact.
  const explicit = (language === "ko" || language === "de" || language === "zh") && base.translations?.[language];
  return {
    examId: base.id,
    setId: examSetId(base, setNumber),
    questionId: q.questionId,
    category: q.category,
    stem: q.question,
    options: order.map((i) => bank[i]),
    correctIndex: order.indexOf(key),
    optionOrder: order.map((i) => LETTERS[i]).join(""),
    explanation: q.explanation,
    practiceHref: explicit ? practice + (practice.includes("?") ? "&" : "?") + "lang=" + language : practice,
  };
}

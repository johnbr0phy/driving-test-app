import type { Language } from "@/i18n";
import type { StudyLanguage, TranslationMap } from "./studyTranslations";
/**
 * Tigertest v2: question model and exam configuration for sectioned, timed,
 * navigable exams (SAT, ACT, AP, ASVAB, GED). Lives beside the v1 flow and
 * shares nothing with it: separate store, routes, components and banks.
 */

export type QuestionFormat = "single" | "multi" | "numeric" | "order" | "highlight" | "matrix" | "cloze" | "bowtie";

/** One side (or the middle) of a bowtie item: choose `pick` of `options`. */
export interface BowtieGroup {
  label: string;
  pick: number;
  options: string[];
}

export interface Figure {
  src: string;
  alt: string;
}

export interface NumericAnswer {
  /** Every accepted spelling: "12", "3/4", "0.75", ".75", "-2". */
  answers: string[];
  /** Absolute tolerance when comparing numerically. 0 = exact. */
  tolerance?: number;
  /** Whole-number answers only (times tables): a digits keypad and plain "Type a number" copy, no fraction or decimal hints. */
  wholeNumber?: boolean;
}

export interface QuestionV2 {
  /** A slot for drill sizing and progress only. Never render or grade it. */
  redacted?: true;
  id: string;
  section: string;
  test: number;
  module: number;
  /** Adaptive module variant. Items without a variant belong to every variant. */
  variant?: "lower" | "upper";
  domain: string;
  skill?: string;
  /** The Basics skill (lib/v2/basics) this item really tests, for the "Brush up" card under a miss. Set by hand; absent means no card. */
  basics?: string;
  difficulty: 1 | 2 | 3;
  format: QuestionFormat;
  /** Inline stimulus (passage, notes, data) rendered beside or above the stem. */
  passage?: string;
  /** Shared stimulus id, resolved against the bank's stimuli. */
  stimulusId?: string;
  stem: string;
  /** single, multi and order: the choices (order: the steps, shown shuffled). */
  options?: string[];
  /**
   * The key, by format (data/v2/SCHEMA.md): option indices (single, multi),
   * every option index in sequence (order), marker indices (highlight), the
   * column per row (matrix), the choice per blank (cloze), flat indices across
   * the groups (bowtie).
   */
  correct?: number[];
  /** multi: exactly this many to choose ("Choose two."). Unset means select all that apply. */
  select?: number;
  /** matrix: one statement per row, and the column headings to classify them under. */
  rows?: string[];
  columns?: string[];
  /** cloze: choices for each [[n]] placeholder in the stem, in order. */
  blanks?: string[][];
  /** bowtie: actions to take, condition most likely, parameters to monitor. */
  groups?: BowtieGroup[];
  numeric?: NumericAnswer;
  lockedOrder?: boolean;
  figure?: Figure;
  calculator?: boolean;
  explanation: string;
}

export interface Stimulus {
  id: string;
  title?: string;
  text: string;
  figure?: Figure;
}

export interface QuestionBank {
  questions: QuestionV2[];
  stimuli: Record<string, Stimulus>;
  /** Only for a full Spanish version, separate from bilingual drill hints. */
  spanishCopy?: SpanishV2Copy;
  translations?: Partial<Record<StudyLanguage, TranslationMap>>;
  /** Set by the browser loader from the server's decision for this request. */
  fullAccess?: boolean;
}

/**
 * Student answer: option indices for choice items (in tap order for order
 * items; one entry per row or blank, -1 unanswered, for matrix and cloze),
 * raw string for numeric.
 */
export type AnswerValue = number[] | string;

export interface ModuleDef {
  module: number;
  questionCount: number;
  /** Seconds. 0 = untimed (no clock, never auto-submits). */
  timeLimit: number;
  /** Adaptive: pick the variant of this module from the previous module's accuracy. */
  adaptive?: { threshold: number };
}

export interface SectionDef {
  key: string;
  name: string;
  shortName: string;
  modules: ModuleDef[];
  calculator?: boolean;
  /**
   * Computer-adaptive style (ASVAB): questions are answered in order, no
   * going back, no palette jumping, no review screen; each question must be
   * answered before Next.
   */
  linear?: boolean;
  /**
   * Whether a break follows this section. When no section sets it, every
   * section change gets the exam's break; when any does, only those do.
   */
  breakAfter?: boolean;
  /** Reference sheet (rich text) shown in the tools drawer. */
  reference?: string;
  /** Rich text shown on the section intro screen. */
  directions: string;
  /** Scaled score for this section from raw correct count. */
  scale: ScaleSpec;
  /**
   * Scale for a sitting routed to the lower (easier) adaptive module. Its top
   * is the cap that path can reach, as on the real digital SAT; without it
   * both paths use `scale`.
   */
  lowerScale?: ScaleSpec;
  /** Domain keys in this section, in reporting order. */
  domains: string[];
}

export interface ScaleSpec {
  min: number;
  max: number;
  /** Index = raw correct; value = scaled score. Length = max raw + 1. */
  table: number[];
  /** Band around the estimate shown in results. */
  band: number;
}

export interface DrillDef {
  key: string;
  /**
   * A retired drill whose saved progress seeds this one (filtered to this
   * drill's questions) until it has progress of its own. Lets a drill be
   * split without anyone losing what they mastered.
   */
  legacyKey?: string;
  name: string;
  section: string;
  domains: string[];
  blurb: string;
  /** Select a subtopic within a domain using the bank's skill labels. */
  skillFilter?: { include: string[] } | { exclude: string[] };
  /**
   * Basics skill ids (data/v2/basics/skills.json) this drill opens with:
   * short rule cards and one-line questions before the exam-level items.
   * Follows the parent drill’s access settings.
   */
  basics?: string[];
  /** Localise shared introductory lessons without changing their IDs or US copy. */
  basicsLocale?: "en-GB";
  /** Exam-level questions this drill runs; overrides the exam's `drillSize`. */
  size?: number;
}

export interface ExamV2Config {
  /** Keep started legacy drills open after dividing them into smaller dashboard steps. */
  preserveSplitDrillAccess?: boolean;
  /** Default to timed blocks on a single fixed module. Choose boundaries that keep each passage together. */
  practiceBlockSize?: number;
  id: string;
  slug: string;
  /** SEO landing page, the only URL of the exam meant to rank. */
  landingPath: string;
  name: string;
  shortName: string;
  fullName: string;
  tagline: string;
  /** Header and catalog icon key (see TestIcon). */
  icon: string;
  /** The exam's own language when it is not English (base bank and copy), as on ExamConfig. */
  language?: Language;
  locale?: string;
  /** English names for English surfaces (catalog, /tests, llms.txt, admin) when `language` is set. */
  english?: { name: string; shortName: string; fullName: string };
  review?: Partial<Record<Language, "machine" | "model" | "native">>;
  /** Theme brand colour tokens (HSL triplets like the v1 themes). */
  theme: { brand: string; brandDark: string; brandLight: string };
  sections: SectionDef[];
  /** Order of sections in a full test and a break between each pair. */
  breakSeconds: number;
  /** Break screen copy when the real exam has no timed break, e.g. papers sat on different days. */
  breakNote?: string;
  /** Full tests. A held-out test's items never appear in drills, so it stays a clean measurement. */
  tests: { number: number; name: string; heldOut?: boolean }[];
  domainLabels: Record<string, string>;
  /**
   * Exam-level questions per drill, an even spread of the drill's pool by
   * difficulty. Unset means the whole pool (TEAS, HESI, ASVAB, ACCUPLACER,
   * whose banks are 200 items). SAT and ACT cap at 20 so a drill is one
   * sitting after Basics.
   */
  drillSize?: number;
  drills: DrillDef[];
  /**
   * An exam that moved from the v1 engine: the v1 training set ids whose mastered
   * and wrong-queue questions seed each drill (by drill key) the first time it is
   * opened with no v2 progress (components/v2/V1ProgressCarryOver.tsx). Question
   * ids are the same in both engines.
   */
  fromV1?: { drills: Record<string, number[]> };
  /** Composite from the scored sections (scaled, raw and total per section, in exam order). */
  composite: { name: string; min: number; max: number; combine: (sections: SectionResult[]) => number };
  /** Default goal for the goal picker. */
  /** Fixed targets skip the picker and override previously saved goals. */
  fixedGoal?: number;
  defaultGoal: number;
  goalChoices: number[];
  /** One line under each goal choice, e.g. "Top 25% of test takers". */
  goalNotes: Record<number, string>;
  /** Total test time shown on the test step, e.g. "2 hr 14 min". */
  testLength: string;
  /**
   * What the one-time Tigertest Premium unlocks on this exam (lib/v2/premium).
   * Omitted means the whole exam is free.
   */
  premium?: {
    /** Full tests that need Premium. A test already in progress stays open. */
    lockedTests: number[];
    /** Drill keys that need Premium (the last drill in each section). The rest are fully free. */
    lockedDrills: string[];
    /** Premium bullets for the paywall, in this exam's words. */
    benefits: string[];
  };
  copy: {
    /** Optional completion heading; otherwise the dashboard uses its standard heading. */
    completedTitle?: string;
    /** Optional guidance shown beside goal selection and dashboard progress. */
    progressNote?: string;
    /** Optional results label replacing the default composite estimate label. */
    scoreLabel?: string;
    /** Use only exam-specific subtitles when generic pass/readiness copy is unsuitable. */
    heroSubsOnly?: boolean;
    /** Five hero subtitles for 0%, <40%, <70%, <100%, 100% of steps complete. */
    heroSubs: [string, string, string, string, string];
    sourceLine: string;
    /** One line under the composite on the results page saying what the score is. */
    scoreNote: string;
  };
}

/** Text fields only. Sections, tests and drills follow registry order. */
export type SpanishV2Copy = Pick<ExamV2Config,
  "name" | "shortName" | "fullName" | "tagline" | "domainLabels" | "goalNotes" | "testLength" | "copy" | "breakNote"
> & {
  compositeName: string;
  sections: Pick<SectionDef, "name" | "shortName" | "directions" | "reference">[];
  drills: Pick<DrillDef, "name" | "blurb">[];
  tests: { name: string }[];
  benefits?: string[];
};

export type SessionLength = "full" | "half" | "blocks";

/** One in-progress or finished practice test. */
export interface TestSessionV2 {
  /** Missing on older sessions, which used the exam's original language. */
  language?: Language;
  /** Untimed practice is chosen before the first module starts. */
  timing?: "standard" | "untimed";
  /** A saved session without a length uses the original full-length format. */
  length?: SessionLength;
  key: string;
  examId: string;
  testNumber: number;
  startedAt: string;
  completedAt?: string;
  /** Index into this session's stages (one per module or practice block). */
  stage: number;
  /** Phase within the current stage. */
  phase: "intro" | "questions" | "review" | "break";
  /** Question ids per stage, in presented order, with options in presented order. */
  stages: StageState[];
}

export interface StageState {
  section: string;
  module: number;
  variant?: "lower" | "upper";
  questionIds: string[];
  /** Per question: presented option order (index into original options). */
  optionOrder: Record<string, number[]>;
  answers: Record<string, AnswerValue>;
  flagged: string[];
  /** Option indices (original) struck out per question. */
  eliminated: Record<string, number[]>;
  /** Seconds remaining when last saved. */
  remaining: number;
  /** ISO time the clock was last running from, when it is running. */
  runningSince?: string;
  current: number;
  submittedAt?: string;
}

export interface SectionResult {
  section: string;
  raw: number;
  total: number;
  scaled: number;
  byDomain: Record<string, { correct: number; total: number }>;
  byModule: { module: number; variant?: string; raw: number; total: number }[];
}

export interface TestResultV2 {
  language?: Language;
  timing?: "standard" | "untimed";
  /** Only half-length sittings estimate section scores from a subset of the form. */
  length?: SessionLength;
  key: string;
  examId: string;
  testNumber: number;
  completedAt: string;
  sections: SectionResult[];
  composite: number;
  /** Every question with the student's answer, for the review screen. */
  items: { id: string; answer?: AnswerValue; correct: boolean; section: string; domain: string }[];
}

export interface DrillState {
  /** Only a question issued before a drill split was answered. The rest of this drill stays locked. */
  pendingAttemptOnly?: true;
  masteredIds: string[];
  wrongQueue: string[];
  seen: number;
  correct: number;
}

/** Drill answers to one question: n answered, w wrong (lib/v2/questionStats). */
export interface QuestionTally {
  n: number;
  w: number;
}

/** One learned Basics skill (lib/v2/basics), keyed `${examId}:${skillId}`. */
export interface BasicsSkillState {
  done: boolean;
  /** Questions answered right on the first try in the run that completed it. */
  firstTry: number;
  total: number;
  completedAt: string;
}

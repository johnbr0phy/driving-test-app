/**
 * Year-end review (scripts/year-review.ts, .github/workflows/year-review.yml,
 * docs/claude/question-quality.md "Year-end review"). Every November to January
 * each exam is screened once by Claude Code on the Claude subscription (no API
 * credits): it reads the exam's official pages, its facts and
 * the questions that state dates, money and limits, and says whether next
 * year's exam changes anything Tigertest asks or states. A change becomes a
 * dated event in lib/examFreshness.json, which the exam upkeep makes from the
 * official sources with a second reviewer. The screen itself edits no question.
 *
 * Pure rules only, pinned by tests/year-review.test.cjs.
 */

/** November to January, when exam bodies publish next year's outlines, laws and fees. */
export const YEAR_END_MONTHS: readonly number[] = [11, 12, 1];
/** A screen that failed this many times is recorded as failed and not tried again this season. */
export const YEAR_REVIEW_MAX_ATTEMPTS = 2;

const EVENT_KINDS = new Set(["outline", "law", "format", "sunset", "notice"]);

/**
 * Facts that go out of date. STRONG (years, money, fees, "currently", fines, ages, officeholders) is
 * asked about first; WEAK (percent, limits, rates) also matches plain arithmetic, so it only fills
 * what is left of a prompt.
 */
export const STRONG_VOLATILE =
  /\b(19|20)\d{2}\b|\$|£|€|₹|¥|\bfees?\b|\bcurrent(ly)?\b|\bas of\b|\bpenalt|\bfine[sd]?\b|\bthreshold\b|\ballowance\b|\bminister\b|\bpresident\b|\byears? old\b|\bage of\b/i;
export const WEAK_VOLATILE = /\blimit\b|\bmaximum\b|\bminimum\b|\brate\b|\bpercent\b|%/i;

/** Questions to show a screen: strong matches first, then weak ones, at most `max`. */
export function volatileFirst<T extends { stem: string; options: string[]; explanation: string }>(questions: T[], max: number): T[] {
  const text = (q: T) => `${q.stem} ${q.options.join(" ")} ${q.explanation}`;
  const strong = questions.filter((q) => STRONG_VOLATILE.test(text(q)));
  const weak = questions.filter((q) => !STRONG_VOLATILE.test(text(q)) && WEAK_VOLATILE.test(text(q)));
  return [...strong, ...weak].slice(0, max);
}

/** Whether a date falls in the review months (November to January). */
export function inYearEnd(d: Date = new Date()): boolean {
  return YEAR_END_MONTHS.includes(d.getUTCMonth() + 1);
}

/** The year whose exams a review looks at: November and December look ahead, January to October is this year. */
export function seasonOf(d: Date = new Date()): number {
  const y = d.getUTCFullYear();
  return d.getUTCMonth() + 1 >= 11 ? y + 1 : y;
}

export interface FreshEvent {
  exam: string;
  date: string;
  kind: string;
  what: string;
  action: string;
  source: string;
  done?: string;
  recheck?: string;
}

export interface ScreenChange {
  date: string;
  kind: string;
  what: string;
  action: string;
  source: string;
}

export interface ScreenResult {
  /** no_change: nothing we ask or state moves. change: at least one change. unsure: the pages did not say. */
  verdict: "no_change" | "change" | "unsure";
  summary: string;
  changes: ScreenChange[];
  /** Questions that may state an old rule, figure or date, by bank id. */
  questions: { id: string; why: string; source?: string }[];
}

export interface SeasonEntry {
  at: string;
  verdict: ScreenResult["verdict"] | "failed";
  summary: string;
  /** Events this screen added to lib/examFreshness.json. */
  events: number;
  questions: string[];
}

export interface SeasonFile {
  season: number;
  exams: Record<string, SeasonEntry>;
  /** Failed screens per exam; at YEAR_REVIEW_MAX_ATTEMPTS the exam is recorded as failed. */
  attempts?: Record<string, number>;
}

/** Exams this season still has to screen, in the order given. */
export function examsToScreen(ordered: string[], file: SeasonFile, max = Infinity): string[] {
  return ordered.filter((id) => !file.exams[id] && (file.attempts?.[id] ?? 0) < YEAR_REVIEW_MAX_ATTEMPTS).slice(0, max);
}

const isDate = (s: unknown): s is string => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));
const isHttps = (s: unknown): s is string => typeof s === "string" && /^https:\/\/[^\s]+$/.test(s);
const text = (s: unknown, max: number) => (typeof s === "string" ? s.replace(/\s+/g, " ").trim().slice(0, max) : "");

/** The JSON object in a model reply (bare, or in a code fence), checked and trimmed; null when there is none. */
export function parseScreen(reply: string): ScreenResult | null {
  const fenced = reply.match(/```(?:json)?\s*(\{[\s\S]*?\})\s*```/);
  let raw = fenced?.[1];
  if (!raw) {
    const start = reply.indexOf("{");
    const end = reply.lastIndexOf("}");
    if (start < 0 || end <= start) return null;
    raw = reply.slice(start, end + 1);
  }
  let v: Record<string, unknown>;
  try {
    v = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!["no_change", "change", "unsure"].includes(v.verdict as string)) return null;
  const changes = (Array.isArray(v.changes) ? v.changes : [])
    .map((c: Record<string, unknown>) => ({
      date: c?.date as string,
      kind: c?.kind as string,
      what: text(c?.what, 400),
      action: text(c?.action, 600),
      source: c?.source as string,
    }))
    .filter((c) => isDate(c.date) && EVENT_KINDS.has(c.kind) && c.what && c.action && isHttps(c.source));
  const questions = (Array.isArray(v.questions) ? v.questions : [])
    .map((q: Record<string, unknown>) => ({ id: text(q?.id, 60), why: text(q?.why, 200), ...(isHttps(q?.source) ? { source: q.source as string } : {}) }))
    .filter((q) => q.id);
  const verdict = v.verdict === "change" && !changes.length && !questions.length ? "unsure" : (v.verdict as ScreenResult["verdict"]);
  return { verdict, summary: text(v.summary, 600), changes, questions };
}

/**
 * The events a screen adds for one exam. Each change with an official https
 * source becomes an event, unless the exam already has one of that kind on
 * that date. Questions flagged without a dated change become one "review"
 * event dated today, naming them, so the upkeep checks them against the
 * official source; only ids in the exam's bank count.
 */
export function eventsFrom(
  exam: string,
  season: number,
  result: ScreenResult,
  existing: FreshEvent[],
  today: string,
  bankIds: Set<string>,
  fallbackSource: string | undefined,
): FreshEvent[] {
  const out: FreshEvent[] = [];
  const has = (date: string, kind: string) =>
    [...existing, ...out].some((e) => e.exam === exam && e.date === date && e.kind === kind);
  const questions = result.questions.filter((q) => bankIds.has(q.id));
  const list = questions.map((q) => `${q.id}${q.why ? ` (${q.why})` : ""}`).join("; ");

  for (const c of result.changes) {
    if (has(c.date, c.kind)) continue;
    out.push({
      exam,
      date: c.date,
      kind: c.kind,
      what: `${c.what} [year-end review ${season}]`,
      action: out.length === 0 && list ? `${c.action} Questions the review flagged: ${list}.` : c.action,
      source: c.source,
    });
  }
  const review = questions.length && !out.length ? (result.changes[0]?.source ?? questions.find((q) => q.source)?.source ?? fallbackSource) : undefined;
  if (review && isHttps(review) && !has(today, "review")) {
    out.push({
      exam,
      date: today,
      kind: "review",
      what: `Year-end review ${season}: questions that may state an old rule, figure or date.`,
      action: `Check each against the official source and fix only what moved: ${list}.`,
      source: review,
    });
  }
  return out;
}

/** Plain text of an HTML page: no scripts, styles or tags, entities decoded, whitespace squeezed. */
export function pageText(html: string): string {
  return html
    .replace(/<(script|style|noscript|svg|nav|footer)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<br\s*\/?>|<\/(p|div|li|h\d|tr)>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/[ \t]+/g, " ")
    .replace(/ *\n\s*/g, "\n")
    .trim();
}

/** What Claude Code is told to do for each exam in a batch (written to INSTRUCTIONS.md by --pick). */
export function screenInstructions(today: string, season: number, dir: string): string {
  return `# Year-end review ${season}: screening instructions

You keep a practice test site in step with the real exams. Today is ${today}. For each exam in
${dir}/tasks.json, check whether the real exam changes in ${season} (or changed in the past year)
in a way that makes something the site asks or states out of date.

For each exam id, in order:
1. Read ${dir}/<id>.md: what the site states (facts, fees), the bank's sources, the official
   pages fetched for you (they may be cut or unreadable), and the questions that state dates,
   money, limits or ages.
2. Check the official sources. WebFetch an official page when the fetched text is cut, failed or
   says nothing about ${season}; at most one WebSearch per exam, for "<exam> ${season} changes" or
   similar, to find the official page. Spend no more than a few minutes on one exam.
3. Write ${dir}/results/<id>.json, one JSON object and nothing else:
   {"verdict": "no_change" | "change" | "unsure",
    "summary": "one or two sentences: what you checked and what you found",
    "changes": [{"date": "YYYY-MM-DD it takes effect (the 1st when only a month is given)",
                 "kind": "outline" | "law" | "format" | "notice" | "sunset",
                 "what": "the change, one sentence",
                 "action": "what the practice test must change, one sentence",
                 "source": "https URL of the official page that says it"}],
    "questions": [{"id": "question id from the list", "why": "what it states that is or will be out of date",
                   "source": "https URL of the official page that shows it"}]}

Only official sources count: the exam owner's, the government's or the regulator's own pages, or
the primary law or standard. Prep sites, news and forums are never enough; a change with no
official source goes in the summary only.

Kinds: outline = syllabus, content outline, blueprint, handbook or standard edition; law =
statute, regulation, rule or a figure set in law; format = number of questions, time, pass mark,
delivery; notice = fee or policy; sunset = the exam is retired or replaced.

"change" needs at least one change or question. Include a change already in effect if the facts
or questions still state the old rule. Use "no_change" when the official pages match what the
site states and announce nothing for ${season}; "unsure" only when no official page could be read.
Do not report wording you would merely write differently, or questions that are right as written.

Edit no other file: no question, bank, fact or page. The exam upkeep makes each change later from
the official source, with a second reviewer. If you run short of turns, stop after a finished
result file; exams without one are screened on the next run.
`;
}

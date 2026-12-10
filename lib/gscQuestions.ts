/**
 * Question queries for the weekly Search Console report (scripts/gsc-report.ts,
 * docs/claude/seo.md). Picks the searches phrased as questions ("how many
 * questions on the ca permit test") and says what to do with each: add a FAQ
 * entry to the page Google already ranks, fix that page's title, or note that
 * no page serves it. Pure functions so tests can run them without the API.
 */

/** A search phrased as a question: starts with a question word. */
export const QUESTION_QUERY = /^(how|what|why|when|where|which|who|can|should|is|are|does|do|will|did)\b/i;

/** Typical click rate by position 1 to 5 (rounded from public studies). */
export const EXPECTED_CTR = [0.28, 0.15, 0.1, 0.07, 0.05];

/** Words that carry no intent on their own. "many", "much", "old", "long" stay: they say what is asked. */
const STOP = new Set(
  "how what why when where which who can should is are does do will did a an the of on in to for at by with and or my i you your it its be get i'm im there their this that from as if".split(" ")
);

/** Content words of a query or FAQ question, lowercased, plural "s" dropped. */
export function contentWords(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9' ]+/g, " ")
    .split(/\s+/)
    .filter((w) => w && !STOP.has(w))
    .map((w) => (w.length > 3 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w));
}

/** FAQ questions from a page's FAQPage JSON-LD. */
export function faqQuestionsFromHtml(html: string): string[] {
  const out: string[] = [];
  for (const m of html.matchAll(/"@type"\s*:\s*"Question"\s*,\s*"name"\s*:\s*"((?:[^"\\]|\\.)*)"/g)) {
    try {
      out.push(JSON.parse(`"${m[1]}"`));
    } catch {
      out.push(m[1]);
    }
  }
  return out;
}

/**
 * The page FAQ question that answers the query, if any. Words that appear in
 * half or more of the page's FAQ questions (the exam's name, "permit", "test")
 * say nothing about which question it is, so only the query's other words
 * count: two thirds of them must be in one FAQ question.
 */
export function faqMatch(query: string, faqs: string[]): string | null {
  if (!faqs.length) return null;
  const sets = faqs.map((f) => new Set(contentWords(f)));
  const freq = new Map<string, number>();
  for (const s of sets) for (const w of s) freq.set(w, (freq.get(w) ?? 0) + 1);
  const topic = (w: string) => faqs.length >= 3 && (freq.get(w) ?? 0) >= faqs.length / 2;
  const words = [...new Set(contentWords(query))].filter((w) => !topic(w));
  if (!words.length) return null;
  let best: { faq: string; score: number } | null = null;
  sets.forEach((s, i) => {
    const score = words.filter((w) => s.has(w)).length / words.length;
    if (!best || score > best.score) best = { faq: faqs[i], score };
  });
  const b = best as { faq: string; score: number } | null;
  return b && b.score >= 2 / 3 ? b.faq : null;
}

export type QuestionAction = "Title fix" | "Add FAQ" | "No page" | "Answered";

/**
 * What to do with a question query, given where we rank, our click rate and
 * whether the ranking page's FAQ already answers it.
 */
export function questionAction(q: { position: number; ctr: number; answeredBy: string | null }): QuestionAction {
  if (q.position < 5.5 && q.ctr < 0.5 * EXPECTED_CTR[Math.max(0, Math.round(q.position) - 1)]) return "Title fix";
  if (q.answeredBy) return "Answered";
  if (q.position > 20) return "No page";
  return "Add FAQ";
}

export const QUESTION_ACTION_HINT: Record<QuestionAction, string> = {
  "Title fix": "Ranks on page 1 but few click: put the question's words in the title and description.",
  "Add FAQ": "Add the question and a short answer to the page's FAQ (official source for any fee or pass mark).",
  "No page": "Nothing ranks well: answer it on the closest landing's FAQ, or a topic page if several questions share it.",
  Answered: "The page's FAQ already answers it.",
};

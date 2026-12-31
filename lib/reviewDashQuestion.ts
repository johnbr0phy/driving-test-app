import type { HeldDecision, HeldReportCard } from "@/lib/heldReportCard";

// A held student report as a question on John's review dashboard (John, Dec 14
// 2026: send them to the Cloudflare review dashboard, laid out as "Question said
// this. Answer is this, student said "xxxxx". I've researched and found this out
// but I still don't know. Should we do this, this or this?").
//
// The dashboard (a Cloudflare Worker, REVIEW_DASHBOARD_URL, its code only in
// Cloudflare) already asks John questions for agents: POST /api/questions with
// a title (text), a Markdown body (context: bold, bullets, line breaks), 2 to 4
// buttons (options) and an "Answer something else" box (free_text). So each
// card goes there as one question, with no change to the Worker. Pure here;
// lib/server/reviewDash.ts posts them and acts on the answers.
// See docs/claude/review-dashboard.md.

/** The dashboard's own limits (src/questions.js LIMITS in the Worker). */
export const DASH_LIMITS = { text: 500, option: 120, options: 4, context: 4000, short: 200 } as const;

/** Every held-report question carries this session, so the sync only reads its own. */
export const DASH_SESSION = "tigertest-held-reports";
/** Shown as the asker on each card. */
export const DASH_LANE = "Tigertest student reports";

/** Which buttons a card gets, in this order, at most 4. The rest are typed. */
const BUTTON_ORDER: HeldDecision[] = ["change", "right", "kept", "fixed", "removed", "reword", "none"];

export interface DashChoice {
  decision: HeldDecision;
  detail?: string;
}

export interface DashQuestion {
  body: { text: string; context: string; options: string[]; free_text: true; session: string; lane: string; issue: string };
  /** Button label to John's call: kept on the report, read back when he answers. */
  buttons: Record<string, DashChoice>;
}

const cut = (s: string, max: number) => (s.length <= max ? s : `${s.slice(0, max - 1).trimEnd()}…`);
const oneLine = (s: string) => s.replace(/\s+/g, " ").trim();
// The dashboard's Markdown is escaped first, then reads ** and ` and leading "- ".
const plain = (s: string) => oneLine(s).replace(/\*\*/g, "*").replace(/`/g, "'");

export function toDashQuestion(card: HeldReportCard, lastProblem?: string): DashQuestion {
  // The audit settled it: he is only asked to okay the email.
  const okayOnly = card.outcome !== "kept";
  const ask = okayOnly ? "okay the reply to the student who reported it?" : "a student says it's wrong. What should we do?";
  const text = cut(`${card.examName}, question ${card.questionId}: ${ask}`, DASH_LIMITS.text);

  const usable = card.choices.filter((c) => !c.needsDetail || c.detail);
  const picked = BUTTON_ORDER.map((d) => usable.find((c) => c.decision === d)).filter((c): c is NonNullable<typeof c> => Boolean(c));
  const buttons: Record<string, DashChoice> = {};
  for (const c of picked) {
    if (Object.keys(buttons).length >= DASH_LIMITS.options) break;
    const label = cut(c.label, DASH_LIMITS.option);
    if (buttons[label]) continue;
    buttons[label] = c.detail ? { decision: c.decision, detail: c.detail } : { decision: c.decision };
  }
  const shown = new Set(Object.values(buttons).map((b) => b.decision));

  const build = (found: string[], dropped: number) => {
    const L: string[] = [];
    if (lastProblem) L.push(`**Your last answer could not be used:** ${plain(lastProblem)}`, "");
    if (card.question) {
      L.push(`**Question said:** ${plain(card.question)}`);
      card.options.forEach((o, i) => {
        const marked = card.markedAnswer && oneLine(o) === oneLine(card.markedAnswer);
        L.push(`- ${"ABCDEF"[i] ?? i + 1}) ${marked ? `**${plain(o)}** (marked right)` : plain(o)}`);
      });
      L.push(`**Answer is:** ${plain(card.markedAnswer ?? "none marked")}`);
    } else {
      L.push("**Question said:** this question is no longer in the bank.");
    }
    const words = card.studentSaid.words ? ` "${plain(card.studentSaid.words)}"` : " (no words left)";
    L.push(`**Student said:** ${plain(card.studentSaid.reason)}.${words}`);
    L.push("", "**I've researched and found:**");
    if (dropped) L.push(`- (${dropped} older ${dropped === 1 ? "note" : "notes"} left out to fit; all are on the Ops tab)`);
    for (const f of found) L.push(`- ${plain(f)}`);
    L.push("", `**${okayOnly ? "What is left" : "I still don't know"}:** ${plain(card.unclear)}`);
    L.push("", "**Should we do this, this or this?**");
    for (const c of card.choices) {
      if (!shown.has(c.decision)) continue;
      L.push(`- **${plain(c.label)}:** ${plain(c.question)} ${plain(c.email)}`);
    }
    const typed: string[] = [];
    if (!shown.has("change") && card.question) typed.push('"change: <the right answer>" to change the answer');
    if (!shown.has("reword") && card.question) typed.push("any other words to have the question reworded that way");
    if (!shown.has("none")) typed.push('"close" to close it with no email');
    if (typed.length) L.push(`- **Answer something else:** type ${typed.join(", or ")}.`);
    if (!card.hasEmail) L.push("", "The student left no email, so no choice emails anyone.");
    return L.join("\n");
  };

  // Too long: leave out the oldest research first, so the call itself stays whole.
  let found = card.found;
  let context = build(found, 0);
  while (context.length > DASH_LIMITS.context && found.length > 1) {
    found = found.slice(1);
    context = build(found, card.found.length - found.length);
  }
  context = cut(context, DASH_LIMITS.context);

  return {
    body: { text, context, options: Object.keys(buttons), free_text: true, session: DASH_SESSION, lane: DASH_LANE, issue: cut(card.questionId, DASH_LIMITS.short) },
    buttons,
  };
}

/** John's answer as a decision: a button he pressed, or what he typed. */
export function dashAnswerToDecision(answer: string, buttons: Record<string, DashChoice>, hasQuestion: boolean): DashChoice | null {
  const a = answer.trim();
  if (!a) return null;
  if (buttons[a]) return buttons[a];
  if (/^(close|no email)\b/i.test(a)) return { decision: "none" };
  if (!hasQuestion) return null;
  const change = /^change\b[:\s-]*([\s\S]*)$/i.exec(a);
  if (change) return change[1].trim() ? { decision: "change", detail: `Change the answer to ${change[1].trim()}` } : null;
  return { decision: "reword", detail: a };
}

import { FieldValue, type Firestore } from "firebase-admin/firestore";
import { REVIEW_DASHBOARD_URL } from "@/lib/adminTabs";
import type { HeldReportCard } from "@/lib/heldReportCard";
import { DASH_SESSION, dashAnswerToDecision, toDashQuestion, type DashChoice } from "@/lib/reviewDashQuestion";
import { decideHeldReport } from "@/lib/server/heldReportDecision";

// Puts each held student report on John's review dashboard as a question and
// acts on his answer (John, Dec 14 2026; lib/reviewDashQuestion.ts, docs/claude/review-dashboard.md).
// Run by /api/cron/review-dash every hour.
//
// The dashboard's /api is behind a Cloudflare Access service token: the same
// one its other agents use (API_CLIENT_ID on the Worker). Its id and secret are
// set on Vercel as REVIEW_DASH_CLIENT_ID and REVIEW_DASH_CLIENT_SECRET. Not set:
// nothing is sent, and held reports stay on the /admin Ops tab only.
//
// On each report (questionReports): dashQuestionId (the dashboard's "Q-12"),
// dashButtons (button label to decision, read back when John answers),
// dashPostedAt, and dashProblem (why his last answer could not be used; the
// report is asked again with it on top).

export interface DashQuestionRow {
  id: string;
  session: string | null;
  status: "open" | "answered" | "closed";
  answer: string | null;
  relayed_at: string | null;
}

export interface DashClient {
  openItems(): Promise<DashQuestionRow[]>;
  add(body: object): Promise<{ id: string }>;
  relayed(id: string): Promise<void>;
  close(id: string, reason: string): Promise<void>;
}

const MAX_POSTS = 30;

export function dashConfigured(): boolean {
  return Boolean(process.env.REVIEW_DASH_CLIENT_ID && process.env.REVIEW_DASH_CLIENT_SECRET);
}

export function dashClient(fetchImpl: typeof fetch = fetch): DashClient {
  const base = REVIEW_DASHBOARD_URL.replace(/\/+$/, "");
  const headers = {
    "CF-Access-Client-Id": process.env.REVIEW_DASH_CLIENT_ID ?? "",
    "CF-Access-Client-Secret": process.env.REVIEW_DASH_CLIENT_SECRET ?? "",
    "Content-Type": "application/json",
  };
  const call = async (path: string, init: { method: string; body?: object }) => {
    const res = await fetchImpl(`${base}${path}`, { method: init.method, headers, body: init.body ? JSON.stringify(init.body) : undefined, redirect: "manual" });
    const text = await res.text();
    if (!res.ok) throw new Error(`review dashboard ${init.method} ${path}: ${res.status} ${text.slice(0, 200)}`);
    try {
      return JSON.parse(text);
    } catch {
      // An Access login page instead of JSON means the token was not accepted.
      throw new Error(`review dashboard ${init.method} ${path}: not JSON (is the service token allowed on /api?)`);
    }
  };
  return {
    openItems: async () => (await call(`/api/open-items?session=${encodeURIComponent(DASH_SESSION)}`, { method: "GET" })).questions ?? [],
    add: async (body) => call("/api/questions", { method: "POST", body }),
    relayed: async (id) => void (await call(`/api/questions/${encodeURIComponent(id)}/relayed`, { method: "POST", body: {} })),
    close: async (id, reason) => void (await call(`/api/questions/${encodeURIComponent(id)}/close`, { method: "POST", body: { reason } })),
  };
}

export interface DashSyncResult {
  answered: number;
  problems: number;
  closed: number;
  posted: number;
  /** Held reports not on the dashboard yet (before this run posted them). */
  waiting: number;
  errors: string[];
}

/**
 * One pass: act on John's answers, close questions he settled on the Ops tab,
 * then ask about every held report not yet on the dashboard. `cards` are the
 * held reports now (buildHeldReportFeed()).
 */
export async function syncHeldReportsToDash(db: Firestore, client: DashClient, cards: HeldReportCard[], opts: { dry?: boolean } = {}): Promise<DashSyncResult> {
  const out: DashSyncResult = { answered: 0, problems: 0, closed: 0, posted: 0, waiting: 0, errors: [] };
  const heldIds = new Set(cards.map((c) => c.id));
  const items = (await client.openItems()).filter((q) => q.session === DASH_SESSION);

  for (const q of items) {
    const snap = await db.collection("questionReports").where("dashQuestionId", "==", q.id).limit(1).get();
    const doc = snap.docs[0];
    try {
      if (q.status === "answered") {
        if (opts.dry) {
          out.answered++;
          continue;
        }
        if (!doc || !heldIds.has(doc.id)) {
          // Settled some other way meanwhile: nothing left to do with this answer.
          await client.relayed(q.id);
          continue;
        }
        const r = doc.data();
        const card = cards.find((c) => c.id === doc.id);
        const choice = dashAnswerToDecision(q.answer ?? "", (r.dashButtons ?? {}) as Record<string, DashChoice>, Boolean(card?.question));
        const res = choice ? await decideHeldReport(db, doc.id, choice.decision, choice.detail ?? "") : { status: 400, body: { error: `"${(q.answer ?? "").slice(0, 80)}" is not one of the choices` } };
        if (res.status === 200) {
          await doc.ref.update({ dashAnsweredAt: new Date().toISOString(), dashProblem: FieldValue.delete() });
          out.answered++;
        } else {
          // Ask again, with why this answer could not be used on top.
          await doc.ref.update({ dashQuestionId: FieldValue.delete(), dashButtons: FieldValue.delete(), dashProblem: res.body.error ?? `error ${res.status}` });
          out.problems++;
        }
        await client.relayed(q.id);
      } else if (q.status === "open" && (!doc || !heldIds.has(doc.id))) {
        if (opts.dry) {
          out.closed++;
          continue;
        }
        await client.close(q.id, "Settled on the /admin Ops tab, or no longer held.");
        if (doc) await doc.ref.update({ dashQuestionId: FieldValue.delete(), dashButtons: FieldValue.delete() });
        out.closed++;
      }
    } catch (e) {
      out.errors.push(String((e as Error).message ?? e));
    }
  }

  // Re-read: answers above may have changed which reports still wait or are on the dashboard.
  const refs = cards.map((c) => db.doc(`questionReports/${c.id}`));
  const docs = refs.length ? await db.getAll(...refs) : [];
  for (const d of docs) {
    const r = d.data();
    const card = cards.find((c) => c.id === d.id);
    if (!r || !card || r.dashQuestionId) continue;
    out.waiting++;
    if (opts.dry || out.posted >= MAX_POSTS) continue;
    try {
      const { body, buttons } = toDashQuestion(card, typeof r.dashProblem === "string" ? r.dashProblem : undefined);
      const q = await client.add(body);
      await d.ref.update({ dashQuestionId: q.id, dashButtons: buttons, dashPostedAt: new Date().toISOString() });
      out.posted++;
    } catch (e) {
      out.errors.push(String((e as Error).message ?? e));
    }
  }
  return out;
}

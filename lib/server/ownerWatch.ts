import type { Firestore } from "firebase-admin/firestore";
import type { DigestPr, HandledWeek, JobHeartbeat, JobProblem, WatchdogState } from "@/lib/ownerWatch";
import FRESHNESS from "@/lib/examFreshness.json";
import REVIEWS from "@/lib/examReviews.json";
import type { GscTotals } from "@/lib/server/weeklyMoney";
import { SENT_COLLECTION, SENT_DOC } from "@/lib/indexNowSent.mjs";
import { isHeldForOwner } from "@/lib/reportOutcome";

// Firestore and GitHub reads for the watchdog and the weekly owner digest
// (lib/ownerWatch.ts has the rules).

export const WATCHDOG_DOC = "analytics/watchdog";

const iso = (v: unknown): string | null => (typeof v === "string" && v ? v : null);

/**
 * The newest timestamp each scheduled job left behind. A job is listed here
 * only when a finished run always writes one, so a quiet day is never mistaken
 * for a broken job.
 */
export async function readJobHeartbeats(db: Firestore): Promise<JobHeartbeat[]> {
  const [stats, flags, source, brief, audit, aiAnswers, gsc, tiger, gifts, teacherHello, paymentWatch, indexNow] = await Promise.all([
    db.doc("globalStats/studyTimes").get(),
    db.doc("globalStats/questionFlags").get(),
    db.collection("sourceWatch").orderBy("checkedAt", "desc").limit(1).get(),
    db.collection("dailyBriefs").orderBy("date", "desc").limit(1).get(),
    db.collection("questionAudits").orderBy("at", "desc").limit(1).get(),
    db.collection("aiAnswerChecks").orderBy("date", "desc").limit(1).get(),
    db.collection("gscReports").orderBy("date", "desc").limit(1).get(),
    db.doc("globalStats/tigerTime").get(),
    db.doc("globalStats/giftDelivery").get(),
    db.doc("globalStats/teacherHello").get(),
    db.doc("globalStats/paymentWatch").get(),
    db.doc(`${SENT_COLLECTION}/${SENT_DOC}`).get(),
  ]);
  const jobs: JobHeartbeat[] = [
    {
      id: "indexnow-nightly",
      title: "Nightly send of changed pages to Bing",
      lastAt: iso(indexNow.data()?.lastRun?.nightly?.at),
      maxAgeHours: 36,
      hint: "Check /api/indexnow/ping in the Vercel logs.",
    },
    {
      id: "indexnow-deploy",
      title: "Send of changed pages to Bing after each deploy",
      lastAt: iso(indexNow.data()?.lastRun?.deploy?.at),
      // Runs only when production deploys; a week allows a quiet stretch.
      maxAgeHours: 7 * 24,
      hint: "Check the indexnow job of the Release to production workflow in GitHub Actions.",
    },
    {
      id: "payment-watch",
      title: "Hourly payment watch (emails you if Premium payments stop or fail to unlock)",
      lastAt: iso(paymentWatch.data()?.updatedAt),
      maxAgeHours: 6,
      hint: "Check /api/cron/payment-watch in the Vercel logs.",
    },
    {
      id: "gift-delivery",
      title: "Hourly Gift Premium emails (scheduled gifts reach their recipients)",
      lastAt: iso(gifts.data()?.updatedAt),
      maxAgeHours: 6,
      hint: "Check /api/cron/gift-delivery in the Vercel logs.",
    },
    {
      id: "teacher-hello",
      title: "Hourly hello email to teachers who made their first class",
      lastAt: iso(teacherHello.data()?.updatedAt),
      maxAgeHours: 6,
      hint: "Check /api/cron/teacher-hello in the Vercel logs.",
    },
    {
      id: "tiger-time",
      title: "Daily Tiger Time winner",
      lastAt: iso(tiger.data()?.updatedAt),
      maxAgeHours: 36,
      hint: "Check /api/cron/tiger-time in the Vercel logs.",
    },
    {
      id: "aggregate-stats",
      title: "Nightly community stats (Common Mistakes, exit questions, study times)",
      lastAt: iso(stats.data()?.updatedAt),
      maxAgeHours: 36,
      hint: "Check /api/cron/aggregate-stats in the Vercel logs.",
    },
    {
      id: "question-health",
      title: "Nightly question flags",
      lastAt: iso(flags.data()?.updatedAt),
      maxAgeHours: 36,
      hint: "Check /api/cron/question-health in the Vercel logs.",
    },
    {
      id: "source-watch",
      title: "Daily read of the official source pages",
      lastAt: iso(source.docs[0]?.data().checkedAt),
      maxAgeHours: 36,
      hint: "Check /api/cron/source-watch in the Vercel logs.",
    },
    {
      id: "question-audit",
      title: "Weekly question audit",
      lastAt: iso(audit.docs[0]?.data().at),
      // Mondays; nine days allows one late or re-run week before it is a problem.
      maxAgeHours: 9 * 24,
      hint: "Check the Question audit workflow in GitHub Actions.",
    },
    {
      id: "ai-answers",
      title: "AI answer check (monthly)",
      lastAt: iso(aiAnswers.docs[0]?.data().at),
      // Allow a 31-day month and two days of scheduling delays.
      maxAgeHours: 33 * 24,
      hint: "Check the AI answer check workflow in GitHub Actions.",
    },
    {
      id: "gsc-report",
      title: "Weekly Search Console report",
      lastAt: iso(gsc.docs[0]?.data().at),
      // Mondays; nine days allows one late or re-run week.
      maxAgeHours: 9 * 24,
      hint: "Check the Search Console report workflow in GitHub Actions (the service account must stay a user on the property).",
    },
  ];
  // Weekdays only, and only where the key that writes it is set.
  if (process.env.ANTHROPIC_API_KEY || process.env.OPENAI_API_KEY) {
    jobs.push({
      id: "daily-brief",
      title: "Daily update on the /admin Today tab",
      lastAt: iso(brief.docs[0]?.data().generatedAt),
      maxAgeHours: 4 * 24,
      hint: "Check /api/cron/daily-brief in the Vercel logs.",
    });
  }
  return jobs;
}

export async function readWatchdogState(db: Firestore): Promise<WatchdogState & { problems?: JobProblem[]; checkedAt?: string }> {
  return ((await db.doc(WATCHDOG_DOC).get()).data() ?? {}) as WatchdogState & { problems?: JobProblem[]; checkedAt?: string };
}

/**
 * Open pull requests on the site's repository, or null when GitHub cannot be
 * read. The repository is public, so no token is needed; GITHUB_TOKEN, when
 * set, only lifts the rate limit.
 */
export async function readOpenPrs(): Promise<DigestPr[] | null> {
  const owner = process.env.VERCEL_GIT_REPO_OWNER;
  const repo = process.env.VERCEL_GIT_REPO_SLUG;
  // Deploys built on GitHub Actions (Dec 2026) may not carry Vercel's Git
  // variables at runtime, so fall back to the public repository's name.
  const slug = process.env.GITHUB_REPOSITORY || (owner && repo ? `${owner}/${repo}` : "johnbr0phy/driving-test-app");
  if (!slug) return null;
  try {
    const res = await fetch(`https://api.github.com/repos/${slug}/pulls?state=open&per_page=50`, {
      headers: {
        accept: "application/vnd.github+json",
        "user-agent": "owner-digest",
        ...(process.env.GITHUB_TOKEN ? { authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
      },
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    if (!res.ok) return null;
    const rows = (await res.json()) as { number: number; title: string; html_url: string; created_at: string; draft?: boolean }[];
    return rows.map((r) => ({ number: r.number, title: r.title, url: r.html_url, createdAt: r.created_at, draft: r.draft === true }));
  } catch {
    return null;
  }
}

/** What the question automation settled by itself in the last 7 days (the digest's footer). */
export async function readHandledWeek(db: Firestore, now = Date.now()): Promise<HandledWeek> {
  const since = new Date(now - 7 * 86_400_000).toISOString();
  const day = since.slice(0, 10);
  const [findings, replies, sources] = await Promise.all([
    db.collection("questionAuditFindings").where("closedAt", ">=", since).select("status").get(),
    db.collection("questionReports").where("emailedAt", ">=", since).select().get(),
    db.collection("sourceWatch").where("triage.at", ">=", since).select("triage").get(),
  ]);
  const upkeep =
    (FRESHNESS.events as { done?: string }[]).filter((e) => e.done && e.done >= day).length +
    Object.values(REVIEWS as Record<string, string>).filter((d) => d >= day).length;
  return {
    fixed: findings.docs.filter((d) => d.data().status === "fixed").length,
    kept: findings.docs.filter((d) => d.data().status === "dismissed").length,
    replies: replies.size,
    sources: sources.docs.filter((d) => d.data().triage?.verdict !== "needs_person").length,
    upkeep,
  };
}

/**
 * Google clicks from the newest weekly Search Console report
 * (scripts/gsc-report.ts writes gscReports/{date}): 28 days against the 28
 * before. Null when there is no report or it cannot be read, and the digest
 * then leaves the line out.
 */
export async function readGscTotals(db: Firestore): Promise<GscTotals | null> {
  try {
    const snap = await db.collection("gscReports").orderBy("date", "desc").limit(1).get();
    const t = snap.docs[0]?.data().totals;
    if (!t || typeof t.clicks !== "number" || typeof t.prevClicks !== "number") return null;
    return { clicks: t.clicks, prevClicks: t.prevClicks };
  } catch (e) {
    console.error("[owner-digest] Search Console report not read:", e);
    return null;
  }
}

/** How far back a held report is still listed for John (the /admin Questions tab and the digest). */
export const HELD_REPORT_DAYS = 60;

/**
 * Student reports the audit could not settle that wait for John's reply
 * (lib/reportOutcome.ts isHeldForOwner). Null when they cannot be read, and
 * the digest then leaves the section out.
 */
export async function readHeldReportCount(db: Firestore, now = Date.now()): Promise<number | null> {
  try {
    const since = new Date(now - HELD_REPORT_DAYS * 86_400_000).toISOString();
    const snap = await db.collection("questionReports").where("closedAt", ">=", since).get();
    return snap.docs.filter((d) => isHeldForOwner(d.data())).length;
  } catch (e) {
    console.error("[owner-digest] held reports not read:", e);
    return null;
  }
}

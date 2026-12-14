// The two things that let the site run without someone watching it:
//
// 1. The watchdog (/api/cron/watchdog, daily): every scheduled job leaves a
//    timestamp behind. When one is older than it should be, the job stopped
//    or keeps failing, and John gets one email about it (jobAlerts()).
// 2. The owner digest (/api/cron/owner-digest, Mondays): one email listing
//    only what needs a person (buildOwnerDigest()): stopped jobs and open pull
//    requests, under a short "Last week" money section (sales, costs, profit,
//    Google clicks) that is for information only. Question quality appears
//    there only as student reports the audit could not settle, which wait for
//    John before the student is emailed (John, Dec 12 2026); what the
//    automation settled by itself is a count in the last line, nothing more.
// 3. The held reports notice (heldReportsEmail()): one email from the daily
//    report reply run when new "Not confirmed" reports wait for John.
//
// Pure functions only, pinned by tests/owner-watch.test.cjs. The Firestore and
// GitHub reads are in lib/server/ownerWatch.ts.

const HOUR = 3_600_000;
const DAY = 24 * HOUR;

/** One scheduled job and the newest timestamp it left behind. */
export interface JobHeartbeat {
  id: string;
  /** What stops working when it stops, in plain words. */
  title: string;
  /** ISO time of its last finished run; null when it never left one. */
  lastAt: string | null;
  /** Older than this and the job has missed a run. */
  maxAgeHours: number;
  /** Where to look. */
  hint: string;
}

export interface JobProblem {
  id: string;
  title: string;
  detail: string;
}

function ago(ms: number): string {
  const h = Math.round(ms / HOUR);
  if (h < 48) return `${h} hours ago`;
  return `${Math.round(ms / DAY)} days ago`;
}

/** The jobs whose last run is too old. */
export function staleJobs(jobs: JobHeartbeat[], now = Date.now()): JobProblem[] {
  const out: JobProblem[] = [];
  for (const j of jobs) {
    const at = j.lastAt ? Date.parse(j.lastAt) : NaN;
    if (Number.isNaN(at)) {
      out.push({ id: j.id, title: j.title, detail: `It has never recorded a run. ${j.hint}` });
    } else if (now - at > j.maxAgeHours * HOUR) {
      out.push({ id: j.id, title: j.title, detail: `It last finished ${ago(now - at)} (expected within ${j.maxAgeHours} hours). ${j.hint}` });
    }
  }
  return out;
}

export interface WatchdogState {
  /** Problem ids already emailed about. */
  alertedIds?: string[];
  alertedAt?: string | null;
}

/** A problem that stays broken is emailed again after this long. */
export const REPEAT_ALERT_DAYS = 3;

/**
 * Whether to email: a problem John has not been told about, or the same
 * problems still there `repeatDays` (REPEAT_ALERT_DAYS unless given) after the
 * last email. No problems, no email.
 */
export function shouldAlert(problems: JobProblem[], state: WatchdogState, now = Date.now(), repeatDays = REPEAT_ALERT_DAYS): boolean {
  if (problems.length === 0) return false;
  const told = new Set(state.alertedIds ?? []);
  if (problems.some((p) => !told.has(p.id))) return true;
  const at = state.alertedAt ? Date.parse(state.alertedAt) : NaN;
  return Number.isNaN(at) || now - at > repeatDays * DAY;
}

// ── The weekly digest ────────────────────────────────────────────────────────

export interface DigestPr {
  number: number;
  title: string;
  url: string;
  createdAt: string;
  draft?: boolean;
}

export interface DigestInput {
  now?: number;
  siteUrl: string;
  /** Open pull requests; null when GitHub could not be read. */
  prs: DigestPr[] | null;
  jobs: JobProblem[];
  /** What the automation settled on its own in the last 7 days, for the footer. */
  handled: HandledWeek;
  /**
   * How the business did last week (lib/server/weeklyMoney.ts lastWeekSection):
   * shown first, for information only, so it never counts as something that
   * needs John. Left out when absent.
   */
  lastWeek?: { title: string; lines: string[] } | null;
  /**
   * Student reports the audit could not settle ("Not confirmed"), waiting for
   * John to pick a reply (lib/reportOutcome.ts isHeldForOwner). Left out when absent.
   */
  heldReports?: number | null;
}

/**
 * Question quality is not in the digest: the daily audit, the source triage
 * and the weekly exam upkeep settle findings, student reports, flags, changed
 * pages, dated exam changes and yearly reviews themselves (John, Nov 19 2026:
 * he does not review question banks). Only these counts are reported. The one
 * exception is a student report the audit could not settle: it waits for John
 * (John, Dec 12 2026) and is listed as DigestInput.heldReports.
 */
export interface HandledWeek {
  /** Questions changed by a merged fix. */
  fixed: number;
  /** Findings checked against the source and kept as they were. */
  kept: number;
  /** Students emailed how their report ended. */
  replies: number;
  /** Changed or broken official pages the triage settled. */
  sources: number;
  /** Dated exam changes and yearly reviews merged. */
  upkeep: number;
}

export interface DigestSection {
  title: string;
  lines: { text: string; href?: string }[];
  /** Where to act on the whole section. */
  href?: string;
}

export interface OwnerDigest {
  /** Things that need a person. Zero means the email says so in one line. */
  count: number;
  subject: string;
  sections: DigestSection[];
  footer: string;
  /** The "Last week" money section, as given, or null. */
  lastWeek: { title: string; lines: string[] } | null;
  html: string;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export function buildOwnerDigest(input: DigestInput): OwnerDigest {
  const now = input.now ?? Date.now();
  const sections: DigestSection[] = [];
  const daysOld = (iso: string) => Math.max(0, Math.floor((now - Date.parse(iso)) / DAY));

  if (input.jobs.length) {
    sections.push({
      title: "Jobs that stopped running",
      lines: input.jobs.map((j) => ({ text: `${j.title}. ${j.detail}` })),
    });
  }

  // Automatic fix PRs merge or close themselves, so what is left open is new tests and work started by hand.
  const prs = (input.prs ?? []).filter((p) => !p.draft);
  if (prs.length) {
    sections.push({
      title: "Pull requests waiting for you",
      lines: prs
        .slice()
        .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
        .map((p) => ({ text: `#${p.number} ${p.title} (open ${plural(daysOld(p.createdAt), "day", "days")})`, href: p.url })),
    });
  }

  const held = input.heldReports ?? 0;
  if (held > 0) {
    const href = `${input.siteUrl}${QUESTIONS_TAB_PATH}`;
    sections.push({
      title: "Student reports waiting for you",
      lines: [{ text: `${plural(held, "report the audit could not settle", "reports the audit could not settle")}. No student is emailed until you pick a reply.`, href }],
      href,
    });
  }

  const count = sections.reduce((n, s) => n + s.lines.length, 0);
  const subject = count === 0 ? "Tigertest: nothing needs you this week" : `Tigertest: ${plural(count, "thing needs", "things need")} you`;
  const h = input.handled;
  const done: string[] = [];
  if (h.fixed) done.push(`${plural(h.fixed, "question", "questions")} fixed`);
  if (h.kept) done.push(`${plural(h.kept, "doubted question", "doubted questions")} checked and kept`);
  if (h.replies) done.push(`${plural(h.replies, "student", "students")} told how their report ended`);
  if (h.sources) done.push(`${plural(h.sources, "changed official page", "changed official pages")} handled`);
  if (h.upkeep) done.push(`${plural(h.upkeep, "exam update", "exam updates")} merged`);
  const footerParts: string[] = [];
  if (done.length) footerParts.push(`Handled without you in the last 7 days: ${done.join(", ")}`);
  if (input.prs === null) footerParts.push("GitHub could not be read, so open pull requests are not listed");
  const footer = footerParts.length ? `${footerParts.join(". ")}.` : "";

  const body = count === 0
    ? `<p>Nothing needs you this week. The audits, source triage, exam upkeep and nightly jobs all ran.</p>`
    : sections
        .map((s) => {
          const items = s.lines
            .map((l) => `<li>${l.href ? `<a href="${esc(l.href)}">${esc(l.text)}</a>` : esc(l.text)}</li>`)
            .join("");
          const where = s.href ? ` <a href="${esc(s.href)}">Open</a>` : "";
          return `<p><strong>${esc(s.title)}</strong>${where}</p><ul>${items}</ul>`;
        })
        .join("");
  const lastWeek = input.lastWeek && input.lastWeek.lines.length ? input.lastWeek : null;
  const money = lastWeek
    ? `<p><strong>${esc(lastWeek.title)}</strong></p><ul>${lastWeek.lines.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>`
    : "";
  const html = `${money}${body}${footer ? `<p style="color:#666">${esc(footer)}</p>` : ""}`;

  return { count, subject, sections, footer, lastWeek, html };
}

// ── Held student reports ─────────────────────────────────────────────────────

/** Where John picks a reply for a held report: /admin, Ops, Questions (lib/adminTabs.ts adminHref). */
export const QUESTIONS_TAB_PATH = "/admin?tab=ops&view=questions";

export interface HeldReportLine {
  examId: string;
  questionId: string;
  /** The reason label the student picked. */
  reason: string;
  /** The student's own words, if any. */
  note: string;
  /** False for a guest who left no address: John can only close it. */
  hasEmail: boolean;
}

/**
 * The email to John when the daily reply run finds new reports the audit
 * could not settle (John, Dec 12 2026: "flag to me before emailing the user
 * back"). Null when there are none.
 */
/** dashUrl: John's review dashboard, when held reports are sent there (lib/server/reviewDash.ts). */
export function heldReportsEmail(items: HeldReportLine[], siteUrl: string, dashUrl?: string): { subject: string; html: string } | null {
  if (items.length === 0) return null;
  const href = dashUrl || `${siteUrl}${QUESTIONS_TAB_PATH}`;
  const where = dashUrl ? "your review dashboard" : "the Questions tab in /admin";
  const subject = `Tigertest: ${plural(items.length, "question report needs", "question reports need")} you`;
  const rows = items
    .map((i) => {
      const note = i.note ? ` "${esc(i.note.slice(0, 300))}"` : "";
      const mail = i.hasEmail ? "" : " (guest, no email)";
      return `<li><strong>${esc(i.examId)} · ${esc(i.questionId)}</strong>: ${esc(i.reason)}${note}${mail}</li>`;
    })
    .join("");
  const html =
    `<p><strong>The audit could not settle ${items.length === 1 ? "this student report" : "these student reports"} after 3 fix runs, so the question was kept as it is.</strong></p>` +
    `<ul>${rows}</ul>` +
    `<p>No student has been emailed. Pick a reply, or close it with no email, on <a href="${esc(href)}">${where}</a>.</p>`;
  return { subject, html };
}

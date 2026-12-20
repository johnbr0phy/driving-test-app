import { emailLanguageForUser, johnSender } from "@/lib/emailLanguage";
import type { Language } from "@/i18n";
/**
 * Shared helpers for Vercel cron email routes.
 *
 * Smart design:
 * - buildAuthMap() does ONE auth.listUsers() call → Map<uid, {email, creationTime}>
 *   instead of N individual auth.getUser() calls
 * - getEligibleUsers() queries only consented, non-unsubscribed users from Firestore
 * - processBatch() caps at MAX_BATCH emails per run → stays well inside Vercel timeout,
 *   and claims every send against the account-wide daily budget (lib/email-quota)
 */

import { getAdminDb, getAdminAuth } from "@/lib/firebase-admin";
import type { EmailRetryPolicy } from '@/lib/server/emailRetryPolicy';
import { sendDurableEmail, type DurableOutcome } from "@/lib/server/durableEmail";
import { EmailVoice, resolveUserExamId, voiceFor } from "@/lib/email-voice";
import {
  QuotaExhaustedError,
  CAMPAIGN_BUDGET,
  CAMPAIGN_CRON_COUNT,
} from "@/lib/email-quota";
import { listUnsubscribeHeaders, unsubscribeToken } from "@/lib/unsubscribe";

/**
 * Every campaign email is from John, and replies should reach him. Most go
 * out from noreply@ with this as the Reply-To; a campaign can pass
 * JOHN_SENDER to come from john@tigertest.io itself.
 */
export const CAMPAIGN_REPLY_TO = process.env.EMAIL_REPLY_TO ?? "john@tigertest.io";

/** Sent as John himself, so a reply lands in his tigertest.io inbox. */
export interface Sender {
  from: string;
  replyTo: string;
}
export const JOHN_SENDER: Sender = {
  from: johnSender(),
  replyTo: "john@tigertest.io",
};

/**
 * Per-run cap. Defaults to this cron's fair share of the daily campaign budget
 * so the 09:00 job can't spend the whole day's allowance before the 15:00 one
 * runs. The global counter in lib/email-quota is the real ceiling.
 */
const configuredBatch = Number(
  process.env.CRON_MAX_BATCH ??
    Math.max(1, Math.floor(CAMPAIGN_BUDGET / CAMPAIGN_CRON_COUNT))
);
export const MAX_BATCH = Number.isSafeInteger(configuredBatch) && configuredBatch >= 0 ? configuredBatch : 0;

// ── Auth helpers ──────────────────────────────────────────────────────────────

export interface AuthRecord {
  email: string;
  creationTime: Date;
}

/**
 * Build a UID → {email, creationTime} map in a single Auth list call.
 * Cached per request — call once and pass around.
 */
export async function buildAuthMap(): Promise<Map<string, AuthRecord>> {
  const auth = getAdminAuth();
  const map = new Map<string, AuthRecord>();
  let pageToken: string | undefined;

  do {
    const result = await auth.listUsers(1000, pageToken);
    for (const u of result.users) {
      if (u.email && !u.disabled) {
        map.set(u.uid, {
          email: u.email,
          creationTime: new Date(u.metadata.creationTime),
        });
      }
    }
    pageToken = result.pageToken;
  } while (pageToken);

  return map;
}

// ── Firestore helpers ─────────────────────────────────────────────────────────

export interface PaywallHit {
  key: string;
  label: string;
  location: string;
  itemId: string;
  at: Date;
}

export interface UserDoc {
  uid: string;
  email: string;
  creationTime: Date;
  completedTests: any[];
  emailsSent: string[];
  subscription: any;
  lastEmailSent: Date | null;
  lastUpdated: Date | null;
  /** Total questions answered across training and tests (denormalized _stats). */
  questionsAnswered: number;
  /** Most recent paywall the user bounced off, or null if never. */
  lastPaywallHit: PaywallHit | null;
  /** When they first reached 8/8. Latched, so it never moves once set. */
  superAmazingUnlockedAt: Date | null;
  /** Most recent sign of life: a save, a finished test, or signing up. */
  lastActiveAt: Date;
  /** "dmv" or the registry exam this person is studying (lib/email-voice). */
  examId: string;
  /** Words, counts and links for that exam, for the templates. */
  voice: EmailVoice;
  /** The whole users/{uid} doc, for campaigns that read fields not above. */
  raw: FirebaseFirestore.DocumentData;
}

/** The small fields read before deciding whose full record to download. */
const LIGHT_FIELDS = [
  "emailConsent",
  "unsubscribed",
  "lastUpdated",
  "v2.updatedAt",
  "emailsSent",
  "lastEmailSent",
  "language",
  "languageChosen",
  "emailLanguage",
  "region",
  "firstSignupExamId",
];

/** What a prefilter sees: the small fields only. */
export interface LightUser {
  uid: string;
  email: string;
  creationTime: Date;
  emailsSent: string[];
  lastEmailSent: Date | null;
  lastUpdated: Date | null;
  language: string | null;
  /** Last save, v2 sync or signup. The full record can only make it later. */
  lastActiveAt: Date;
  /** The country they picked, as stored. */
  region: unknown;
  /** Same value as UserDoc.examId. */
  examId: string;
}

/** Prefilter for a once-only campaign with the usual frequency cap. */
export function notSentAndNotRecent(emailKey: string, gapMs = MIN_EMAIL_GAP_MS) {
  return (u: LightUser) =>
    !u.emailsSent.includes(emailKey) &&
    !(u.lastEmailSent && Date.now() - u.lastEmailSent.getTime() < gapMs);
}

/** Per-event active-study windows: three days for DMV, fourteen for other exams.
 * getEligibleUsers applies only a broad candidate ceiling; active routes apply
 * this stricter rule after binding the actual triggering exam. Win-back routes
 * retain their separately bounded inactivity windows.
 */
export const DAY_MS = 24 * 60 * 60 * 1000;
export function maxInactiveMs(voice: EmailVoice): number {
  return voice.inactiveDays * DAY_MS;
}

/**
 * Query Firestore for users who have consented to email.
 * Cross-references with authMap to get email + creationTime.
 * Returns only users present in both (consented + have an email).
 *
 * The legacy argument is kept for callers using positional filters. It no
 * longer widens the query to accounts that cannot receive marketing mail.
 */
export async function getEligibleUsers(
  authMap: Map<string, AuthRecord>,
  _includeMissingConsent = false,
  /**
   * Skip the broad candidate activity window. Win-back and announcement
   * campaigns impose their own explicit staleness ceilings.
   */
  includeInactive = false,
  /**
   * A cheap check on the small fields (already sent this campaign, emailed
   * recently, language...). Only accounts that pass it have their full record
   * downloaded, so it must never reject someone the route would keep.
   */
  prefilter?: ((u: LightUser) => boolean) | {
    /** Extra fields required only by this campaign, never the answer history. */
    fields: string[];
    matches: (u: LightUser, data: FirebaseFirestore.DocumentData) => boolean;
  },
  /**
   * For a large audience: gets everyone who passed the prefilter and returns
   * the ones to download, usually today's batch. Downloading thousands of
   * full records takes longer than a cron is allowed to run.
   */
  choose?: (users: LightUser[]) => LightUser[]
): Promise<UserDoc[]> {
  const db = getAdminDb();

  // NOTE: do NOT filter on `unsubscribed` here. Firestore's != operator only
  // matches documents where the field EXISTS, and nothing has written
  // `unsubscribed: false` to new users since 595bd4b (2026-05-02) removed it
  // from the client save. Every user created after that date was silently
  // excluded from every campaign. The opt-out is enforced in code below
  // instead, which treats a missing field as "not unsubscribed".
  const query = db.collection("users").where("emailConsent", "==", true);

  // Two steps, to keep Firestore egress down (Nov 2026: about ten daily
  // campaigns each downloaded every consented account's whole record, answer
  // history included). First only the small fields, then the full record for
  // the accounts that can still qualify.
  const extra = typeof prefilter === "object" ? prefilter.fields : [];
  const matches = typeof prefilter === "object" ? prefilter.matches : prefilter;
  const lightSnap = await query.select(...LIGHT_FIELDS, ...extra).get();
  const light: LightUser[] = [];
  for (const doc of lightSnap.docs) {
    const authRecord = authMap.get(doc.id);
    if (!authRecord) continue;
    const d = doc.data();
    if (d.unsubscribed === true || d.emailConsent !== true) continue;
    const emailLower = authRecord.email.toLowerCase();
    if (emailLower.includes("@johnbrophy.net") || emailLower.includes("@stensul.com")) continue;
    const lastUpdated = toDate(d.lastUpdated);
    const lightActiveAt = new Date(
      Math.max(
        lastUpdated?.getTime() ?? 0,
        toDate(d.v2?.updatedAt)?.getTime() ?? 0,
        authRecord.creationTime.getTime()
      )
    );
    // Finishing a test also saves lastUpdated, so the light date is enough
    // to rule an account out. With no lastUpdated at all, keep it and let
    // the full record (its completedTests) decide.
    if (!includeInactive && lastUpdated && Date.now() - lightActiveAt.getTime() > 14 * DAY_MS) continue;
    const u: LightUser = {
      uid: doc.id,
      email: authRecord.email,
      creationTime: authRecord.creationTime,
      emailsSent: Array.isArray(d.emailsSent) ? d.emailsSent : [],
      lastEmailSent: toDate(d.lastEmailSent),
      lastUpdated,
      language: emailLanguageForUser(d),
      lastActiveAt: lightActiveAt,
      region: d.region,
      examId: resolveUserExamId(d),
    };
    if (matches && !matches(u, d)) continue;
    light.push(u);
  }
  const refs = new Map(lightSnap.docs.map((doc) => [doc.id, doc.ref]));
  const candidates = (choose ? choose(light) : light).map((u) => refs.get(u.uid)!);

  const fullDocs: FirebaseFirestore.DocumentSnapshot[] = [];
  for (let i = 0; i < candidates.length; i += 200) {
    const chunk = candidates.slice(i, i + 200);
    if (chunk.length) fullDocs.push(...(await db.getAll(...chunk)));
  }

  const users: UserDoc[] = [];

  for (const doc of fullDocs) {
    if (!doc.exists) continue;
    const authRecord = authMap.get(doc.id);
    if (!authRecord) continue; // not a real user

    const d = doc.data() ?? {};

    // Recheck opt-outs and consent in case they changed after the light scan.
    if (d.unsubscribed === true) continue;
    if (d.emailConsent !== true) continue; // Missing consent never authorizes marketing.

    // Skip internal/test accounts
    const emailLower = authRecord.email.toLowerCase();
    if (emailLower.includes("@johnbrophy.net") || emailLower.includes("@stensul.com")) continue;

    const stats = d._stats || {};

    // Most recent sign of life. lastUpdated covers any save, completedTests
    // covers finishing a test, and creationTime keeps brand-new accounts in
    // play even if their first save has not landed yet.
    const lastTest = (Array.isArray(d.completedTests) ? d.completedTests : []).reduce(
      (latest: Date | null, t: any) => {
        const at = toDate(t?.completedAt);
        if (!at) return latest;
        return !latest || at > latest ? at : latest;
      },
      null as Date | null
    );
    const lastActiveAt = new Date(
      Math.max(
        toDate(d.lastUpdated)?.getTime() ?? 0,
        // A v2 sync is conservative account activity, never proof of an exam event.
        toDate(d.v2?.updatedAt)?.getTime() ?? 0,
        lastTest?.getTime() ?? 0,
        authRecord.creationTime.getTime()
      )
    );

    // Which exam the emails should talk about, and how long its study cycle is.
    const examId = resolveUserExamId(d);
    const voice = voiceFor(examId);

    // This is only a broad candidate window. Signup identity is not the
    // triggering exam: a DMV signup can later study CCMA. Each active route
    // must apply maxInactiveMs AFTER binding its actual study/unlock event.
    if (!includeInactive && Date.now() - lastActiveAt.getTime() > 14 * DAY_MS) continue;

    users.push({
      lastActiveAt,
      examId,
      voice,
      raw: d,
      uid: doc.id,
      email: authRecord.email,
      creationTime: authRecord.creationTime,
      completedTests: Array.isArray(d.completedTests) ? d.completedTests : [],
      emailsSent: Array.isArray(d.emailsSent) ? d.emailsSent : [],
      subscription: d.subscription || {},
      lastEmailSent: toDate(d.lastEmailSent),
      lastUpdated: toDate(d.lastUpdated),
      questionsAnswered:
        (stats.trainingQuestionsAnswered || 0) + (stats.testQuestionsAnswered || 0),
      lastPaywallHit: latestPaywallHit(d.paywallHits),
      // The dedicated latch field if the client ever writes one; otherwise the
      // moment they first switched the mode on (written since PR #285), which
      // can also only happen at 8/8.
      superAmazingUnlockedAt:
        toDate(d.superAmazingUnlockedAt) ?? toDate(d.superAmazing?.firstEnabledAt),
    });
  }

  return users;
}

/**
 * Firestore date fields here are inconsistent: `lastEmailSent` is a real
 * Timestamp (serverTimestamp), while `lastUpdated` is an ISO string written by
 * the client store. The old `?.toDate?.()` call silently returned null for the
 * string case, which meant inactive-share-request could never see lastUpdated.
 */
function toDate(v: any): Date | null {
  if (!v) return null;
  const d = typeof v.toDate === "function" ? v.toDate() : new Date(v);
  return isNaN(d.getTime()) ? null : d;
}

/**
 * The most recent entry in the user's `paywallHits` map, which is written by
 * /api/analytics/paywall on every logged-in paywall view.
 */
export function latestPaywallHit(hits: any): PaywallHit | null {
  if (!hits || typeof hits !== "object") return null;

  let best: PaywallHit | null = null;
  for (const [key, hit] of Object.entries<any>(hits)) {
    if (!hit?.lastAt) continue;
    const at = new Date(hit.lastAt);
    if (isNaN(at.getTime())) continue;
    if (!best || at > best.at) {
      best = {
        key,
        label: typeof hit.label === "string" ? hit.label : "",
        location: typeof hit.location === "string" ? hit.location : "",
        itemId: typeof hit.itemId === "string" ? hit.itemId : "",
        at,
      };
    }
  }
  return best;
}

/**
 * Global frequency cap. A user can now qualify for several campaigns within
 * hours of each other (welcome, stalled study, paywall abandon, upgrade
 * pitch), so every cron checks this before sending.
 */
export const MIN_EMAIL_GAP_MS = 24 * 60 * 60 * 1000;

/**
 * The gap is shorter for time-critical campaigns. /api/send-welcome-email also
 * stamps lastEmailSent, so a flat 24-hour cap would silently suppress the
 * paywall-abandon email for any user who signs up and hits a paywall the same
 * day, which is precisely the audience it exists for.
 */
export function emailedRecently(
  u: UserDoc,
  now = Date.now(),
  gapMs = MIN_EMAIL_GAP_MS
): boolean {
  if (!u.lastEmailSent) return false;
  return now - u.lastEmailSent.getTime() < gapMs;
}

// ── Email sender ──────────────────────────────────────────────────────────────

export type CronSendOutcome = DurableOutcome;

/**
 * Send one campaign email and record it.
 *
 * Re-reads the opt-out flag right before sending. getEligibleUsers() already
 * filters unsubscribed users, but this is the last line of defence: it covers
 * someone who unsubscribes between the query and their turn in the batch, and
 * any caller that builds its own audience (the Stripe webhook does). Nobody
 * who has unsubscribed gets campaign mail, full stop.
 *
 * The emailKey is a permanent "already sent this campaign" marker, so it is
 * only written after Resend actually accepted the message. Marking it on a
 * rejected send (which is what happened when the account hit its daily quota)
 * means the user never gets that email and is never retried.
 *
 * Throws QuotaExhaustedError when there is no budget left — callers should stop
 * the run rather than keep looping.
 */
export async function sendCronEmail(
  uid: string,
  email: string,
  subject: string,
  html: string,
  emailKey: string,
  /** Extra fields merged into the user doc with the sent marker (e.g. a split-test variant). */
  record: Record<string, unknown> = {},
  /** Overrides the default noreply@ sender and Reply-To. */
  sender?: Sender,
  safeguards: { lang?: Language; successTimestampPaths?: string[]; retryPolicy?: EmailRetryPolicy; gapMs?: number; eligible?: (data: Record<string, any>) => boolean } = {}
): Promise<CronSendOutcome> {
  try {
    return await sendDurableEmail({
      uid,
      dedupeKey: `campaign:${emailKey}`,
      emailKey,
      record,
      gapMs: safeguards.gapMs,
      retryPolicy: safeguards.retryPolicy,
      successTimestampPaths: safeguards.successTimestampPaths,
      eligible: safeguards.eligible,
      payload: {
        to: email, subject, html, kind: "campaign",
        ...(sender ? { from: sender === JOHN_SENDER ? johnSender(safeguards.lang) : sender.from } : {}),
        replyTo: sender?.replyTo ?? CAMPAIGN_REPLY_TO,
        headers: listUnsubscribeHeaders(uid, safeguards.lang),
      },
    });
  } catch (error) {
    if ((error as { quotaExhausted?: boolean })?.quotaExhausted) {
      throw new QuotaExhaustedError((error as Error).message);
    }
    throw error;
  }
}

// ── Batch runner ──────────────────────────────────────────────────────────────

export interface BatchOptions {
  /** Log prefix, e.g. "reengagement". */
  label: string;
  /** Permanent per-campaign marker written to the user doc on success. */
  emailKey: string;
  /** Fixed subject, or a per-user builder (paywall-abandon names the paywall). */
  subject: string | ((user: UserDoc) => string);
  /** Rendered template, or a per-user builder (normally `(u) => T(u.voice)`). */
  template: string | ((user: UserDoc) => string);
  users: UserDoc[];
  /** Extra {{placeholders}} for this user, merged into the template. */
  extras?: (user: UserDoc) => Record<string, string>;
  /** Fields written to the user doc on a successful send, e.g. the split-test variant. */
  record?: (user: UserDoc) => Record<string, unknown>;
  /** Send as someone other than noreply@, e.g. JOHN_SENDER. */
  sender?: Sender;
  /** Rechecked atomically at claim and again immediately before the provider call. */
  eligible?: (data: Record<string, any>, user: UserDoc) => boolean;
  /** Existing time-critical campaigns explicitly retain their four-hour exception. */
  gapMs?: number;
  successTimestampPaths?: (user: UserDoc) => string[];
  retryPolicy?: (user: UserDoc) => EmailRetryPolicy;
  /** This run's cap, when the campaign has its own instead of MAX_BATCH. */
  maxBatch?: number;
  /** How many sends run at once (default 1). Each person is still sent to once. */
  concurrency?: number;
  /** Stop starting new sends at this time (ms), so a large run ends before the function limit. */
  deadlineAt?: number;
}

export interface BatchResult {
  sent: number;
  failed: number;
  /** Unsubscribed between the audience query and the send. Never retried. */
  skipped: number;
  eligible: number;
  attempted: number;
  stoppedForQuota: boolean;
  /** The run reached `deadlineAt` with people still to send to. */
  stoppedForTime: boolean;
}

/**
 * Send up to MAX_BATCH emails (or the campaign's own `maxBatch`), stopping
 * immediately if the daily budget runs out, or at `deadlineAt`, so the
 * remaining users stay eligible for tomorrow's run.
 */
export async function processBatch(opts: BatchOptions): Promise<BatchResult> {
  const cap = Number.isSafeInteger(opts.maxBatch) && opts.maxBatch! >= 0 ? opts.maxBatch! : MAX_BATCH;
  const batch = opts.users.slice(0, cap);
  let sent = 0;
  let failed = 0;
  let skipped = 0;
  let attempted = 0;
  let stoppedForQuota = false;
  let stoppedForTime = false;
  let next = 0;

  const worker = async () => {
    while (!stoppedForQuota && !stoppedForTime && next < batch.length) {
      if (opts.deadlineAt && Date.now() >= opts.deadlineAt) {
        stoppedForTime = true;
        break;
      }
      const user = batch[next++];
      attempted++;
      try {
        const template =
          typeof opts.template === "function" ? opts.template(user) : opts.template;
        const html = buildHtml(template, user.uid, opts.extras?.(user) ?? {});
        const subject =
          typeof opts.subject === "function" ? opts.subject(user) : opts.subject;
        const lang = emailLanguageForUser(user.raw);
        const outcome = await sendCronEmail(user.uid, user.email, subject, html, opts.emailKey, opts.record?.(user) ?? {}, opts.sender, {
          lang,
          gapMs: opts.gapMs,
          successTimestampPaths: opts.successTimestampPaths?.(user),
          retryPolicy: opts.retryPolicy?.(user),
          eligible: (data) => emailLanguageForUser(data) === lang && (!opts.eligible || opts.eligible(data, user)),
        });
        if (outcome === "sent") sent++;
        else skipped++;
      } catch (err) {
        if (err instanceof QuotaExhaustedError) {
          attempted--;
          if (!stoppedForQuota) {
            console.warn(
              `[${opts.label}] daily email budget exhausted — stopping after ${sent} sent`
            );
          }
          stoppedForQuota = true;
          break;
        }
        failed++;
        console.error(`[${opts.label}] Failed for ${user.uid}:`, err);
      }
    }
  };
  const lanes = Math.max(1, Math.min(8, Math.floor(opts.concurrency ?? 1)));
  await Promise.all(Array.from({ length: lanes }, worker));

  console.log(
    `[${opts.label}] sent=${sent} failed=${failed} skipped=${skipped} eligible=${opts.users.length}` +
      (stoppedForQuota ? " stoppedForQuota=true" : "") +
      (stoppedForTime ? " stoppedForTime=true" : "")
  );

  return { sent, failed, skipped, eligible: opts.users.length, attempted, stoppedForQuota, stoppedForTime };
}

// ── Cron auth ─────────────────────────────────────────────────────────────────

export function verifyCronSecret(req: Request): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    // Fail CLOSED in production. These routes send mail to the whole user
    // base, so an unset CRON_SECRET (typo, deleted var, fresh environment)
    // must not silently turn them into public send-anything endpoints.
    // Locally, no secret still means no auth, so cron routes stay easy to run.
    return process.env.NODE_ENV !== "production";
  }
  const auth = req.headers.get("authorization");
  return auth === `Bearer ${secret}`;
}

// ── Template helper ───────────────────────────────────────────────────────────

export function buildHtml(template: string, uid: string, extras: Record<string, string> = {}): string {
  const token = encodeURIComponent(unsubscribeToken(uid));
  let html = template.replace(/\{\{unsubscribeToken\}\}/g, token);
  for (const [key, val] of Object.entries(extras)) {
    html = html.split(`{{${key}}}`).join(val);
  }
  return html;
}

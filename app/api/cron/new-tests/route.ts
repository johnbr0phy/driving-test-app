/**
 * Cron: SAT and ACT launch + "what should we build next?"
 * Schedule: daily at 13:00 UTC (vercel.json)
 *
 * One-off campaign to the whole consented base. Sends to users who:
 * - Signed up 7+ days ago (newer accounts are mid-onboarding and saw the
 *   current catalog at signup)
 * - Were active within the last 365 days. Older addresses bounce and get
 *   flagged, which hurts delivery of the transactional mail too.
 * - Haven't received this email yet
 * - Haven't received any other cron email in the last 24 hours
 *
 * Exempt from the quiet-days rule on purpose: the people it is for are the
 * ones who finished with Tigertest and may need it for something else.
 *
 * Paused unless NEW_TESTS_CAMPAIGN=send. Paused schedules skip the audience
 * scan. Use ?dry=1 to preview the counts without sending, even when enabled.
 *
 * English-speaking DMV readers are split across the variants in lib/email-launch (one per
 * user, stable by uid, recorded as emailVariants.newTests2026 on send);
 * everyone else gets the short "what should we build next?" version and is
 * not part of the test. Results are on the /admin Growth tab.
 *
 * Drains at MAX_BATCH per day, most recently active first, so the freshest
 * addresses go out while the budget is tightest. Set CRON_MAX_BATCH and
 * RESEND_DAILY_LIMIT higher for the run if the audience is large.
 */

import { NextRequest, NextResponse } from "next/server";
import { makeSnapshotRetryPolicy } from "@/lib/server/emailRetryPolicy";
import {
  type UserDoc,
  buildAuthMap,
  getEligibleUsers,
  processBatch,
  verifyCronSecret,
  emailedRecently,
  DAY_MS,
  JOHN_SENDER,
  notSentAndNotRecent,
} from "@/lib/cron-email";
import { emailLanguageForUser } from "@/lib/emailLanguage";
import { announcementInbox } from "@/lib/announcementEmailCopy";
import { EMAIL_TEMPLATES } from "@/lib/email-templates";
import { LAUNCH_EXPERIMENT, SENDING_VARIANTS, pickLaunchVariant } from "@/lib/email-launch";

// The historical subject experiment compares specific English copy.
const inExperiment = (u: UserDoc) => u.voice.id === "dmv" && emailLanguageForUser(u.raw) === "en";
const EMAIL_KEY = LAUNCH_EXPERIMENT;
const INCLUDE_LEGACY = process.env.INCLUDE_LEGACY_CONSENT === "true";
const MIN_ACCOUNT_AGE_MS = 7 * DAY_MS;
const MAX_STALE_MS = 365 * DAY_MS;

export async function GET(req: NextRequest) {
  if (!verifyCronSecret(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const dry = req.nextUrl.searchParams.get("dry") === "1";
  const enabled = process.env.NEW_TESTS_CAMPAIGN === "send";
  if (!enabled && !dry) return NextResponse.json({ paused: true });

  try {
    const now = Date.now();
    const authMap = await buildAuthMap();
    const canEmail = notSentAndNotRecent(EMAIL_KEY);
    const users = await getEligibleUsers(authMap, INCLUDE_LEGACY, true, (u) =>
      canEmail(u) && u.creationTime.getTime() <= now - MIN_ACCOUNT_AGE_MS);

    const eligible = users
      .filter((u) => {
        if (emailedRecently(u)) return false;
        if (u.emailsSent.includes(EMAIL_KEY)) return false;
        if (u.creationTime.getTime() > now - MIN_ACCOUNT_AGE_MS) return false;
        if (u.lastActiveAt.getTime() < now - MAX_STALE_MS) return false;
        return true;
      })
      .sort((a, b) => b.lastActiveAt.getTime() - a.lastActiveAt.getTime());

    if (dry) {
      const dmvUsers = eligible.filter((u) => inExperiment(u));
      const byVariant = Object.fromEntries(SENDING_VARIANTS.map((v) => [v.id, 0]));
      for (const u of dmvUsers) byVariant[pickLaunchVariant(u.uid).id]++;
      const summary = { paused: true, eligible: eligible.length, dmv: dmvUsers.length, other: eligible.length - dmvUsers.length, byVariant };
      console.log(`[new-tests] dry run: ${JSON.stringify(summary)}`);
      return NextResponse.json(summary);
    }

    const result = await processBatch({
      label: "new-tests",
      emailKey: EMAIL_KEY,
      subject: (u) =>
        inExperiment(u)
          ? pickLaunchVariant(u.uid).subject
          : announcementInbox("newTests", emailLanguageForUser(u.raw)).subject,
      template: (u) =>
        inExperiment(u) ? pickLaunchVariant(u.uid).html() : EMAIL_TEMPLATES.newTests(u.voice, emailLanguageForUser(u.raw)),
      record: (u) =>
        inExperiment(u)
          ? { emailVariants: { [LAUNCH_EXPERIMENT]: { variant: pickLaunchVariant(u.uid).id } } }
          : {},
      successTimestampPaths: (u) => inExperiment(u) ? [`emailVariants.${LAUNCH_EXPERIMENT}.sentAt`] : [],
      users: eligible,
      retryPolicy: (u) => makeSnapshotRetryPolicy(u.raw, { expiresAt: u.lastActiveAt.getTime() + MAX_STALE_MS, campaignGate: "NEW_TESTS_CAMPAIGN" }),
      sender: JOHN_SENDER,
    });

    return NextResponse.json(result);
  } catch (err: any) {
    console.error("[new-tests] Error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

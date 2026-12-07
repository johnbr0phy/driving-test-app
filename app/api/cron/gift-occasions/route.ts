/**
 * Cron: gift season campaign ("Give Tigertest Premium for Diwali")
 * Schedule: daily at 15:30 UTC (vercel.json)
 *
 * Before each market's gift season (lib/giftOccasions.ts: the December holidays, Three
 * Kings' Day in Spain, Lunar New Year, Eid, Hari Raya, Diwali), tells people
 * in that market they can give Premium as a gift (/gift). The window opens
 * 14 days before the day (17 for the December holidays, so Dec 8) and closes
 * 4 days before it. Each person gets it
 * once per occasion per year, and only if they:
 * - agreed to marketing email and have not opted out (getEligibleUsers)
 * - are in that market: the country they picked on Tigertest, else the
 *   country of the exam they study (regionOfTest)
 * - were active within the last 365 days, signed up 7+ days ago
 * - are not studying a children's test (isChildPath)
 * - had no other Tigertest email in the last 24 hours
 *
 * John's decision (Dec 5 2026): an exception to "email Premium only after an
 * action the person took", because it sells a gift for someone else.
 *
 * It has its own cap per run, GIFT_CRON_MAX_BATCH (default 500), not the
 * shared CRON_MAX_BATCH: the December audience is several thousand people and
 * all of them should hear before the window closes (John, Dec 7 2026). It
 * still spends the shared daily campaign budget. Sends go three at a time and
 * stop starting at 240s; whoever is left gets it on a later day.
 *
 * On a day with no open window it returns at once without reading accounts.
 * PAUSED unless GIFT_CAMPAIGN=send; `?dry=1` counts who would get it per
 * occasion. `?today=YYYY-MM-DD` (dry only) previews another day.
 */

import { NextRequest, NextResponse } from "next/server";
import { makeSnapshotRetryPolicy } from "@/lib/server/emailRetryPolicy";
import {
  buildAuthMap, getEligibleUsers, processBatch, verifyCronSecret, emailedRecently,
  DAY_MS, JOHN_SENDER, type UserDoc,
} from "@/lib/cron-email";
import { giftSeasonEmail, giftSeasonSubject } from "@/lib/email-templates";
import { giftCampaignKey, occasionWording, openCampaigns } from "@/lib/giftOccasions";
import { giftDateLabel } from "@/lib/gift";
import { isRegion, regionOfTest, type Region } from "@/lib/region";
import { isChildPath } from "@/lib/privacyRegion";

export const maxDuration = 300;

const INCLUDE_LEGACY = process.env.INCLUDE_LEGACY_CONSENT === "true";
const MIN_ACCOUNT_AGE_MS = 7 * DAY_MS;
const MAX_STALE_MS = 365 * DAY_MS;
const ENABLED = process.env.GIFT_CAMPAIGN === "send";
const configuredBatch = Number(process.env.GIFT_CRON_MAX_BATCH ?? 500);
const GIFT_MAX_BATCH = Number.isSafeInteger(configuredBatch) && configuredBatch >= 0 ? configuredBatch : 0;
/** Stop starting sends here, well inside maxDuration. */
const SEND_WINDOW_MS = 240_000;

/** Which market a person is in, for the gift calendar. */
function marketOf(u: Pick<UserDoc, "raw" | "examId">): Region | null {
  if (isRegion(u.raw?.region)) return u.raw.region;
  const fromExam = regionOfTest(u.examId);
  return isRegion(fromExam) ? fromExam : null;
}

export async function GET(req: NextRequest) {
  if (!verifyCronSecret(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const dry = req.nextUrl.searchParams.get("dry") === "1" || !ENABLED;
  const askedDay = req.nextUrl.searchParams.get("today");
  const today = dry && askedDay && /^\d{4}-\d{2}-\d{2}$/.test(askedDay) ? askedDay : new Date().toISOString().slice(0, 10);
  const open = openCampaigns(today);
  if (!open.length) return NextResponse.json({ today, open: [] });

  try {
    const now = Date.now();
    const deadlineAt = now + SEND_WINDOW_MS;
    const keys = open.map(({ occasion, date }) => giftCampaignKey(occasion.id, date));
    const authMap = await buildAuthMap();
    const users = await getEligibleUsers(authMap, INCLUDE_LEGACY, true, (u) => !keys.every((k) => u.emailsSent.includes(k)));
    const base = users.filter((u) =>
      !emailedRecently(u) &&
      u.creationTime.getTime() <= now - MIN_ACCOUNT_AGE_MS &&
      u.lastActiveAt.getTime() >= now - MAX_STALE_MS &&
      !isChildPath(u.voice.dashboardPath));

    const summary: Record<string, unknown>[] = [];
    let budget = GIFT_MAX_BATCH;
    for (const { occasion, date } of open) {
      const key = giftCampaignKey(occasion.id, date);
      const audience = base
        .filter((u) => !u.emailsSent.includes(key))
        .filter((u) => {
          const m = marketOf(u);
          return !!m && occasion.markets.includes(m);
        })
        .sort((a, b) => b.lastActiveAt.getTime() - a.lastActiveAt.getTime());
      if (dry) {
        summary.push({ occasion: occasion.id, date, eligible: audience.length });
        continue;
      }
      if (budget <= 0) break;
      const dateLabel = giftDateLabel(`${date}T12:00:00Z`, "UTC");
      const result = await processBatch({
        label: `gift-occasions:${occasion.id}`,
        emailKey: key,
        subject: giftSeasonSubject(occasionWording(occasion).forLabel),
        template: (u) => giftSeasonEmail(u.voice, { id: occasion.id, dateLabel, ...occasionWording(occasion) }),
        users: audience.slice(0, budget),
        maxBatch: budget,
        concurrency: 3,
        deadlineAt,
        retryPolicy: (u) => makeSnapshotRetryPolicy(u.raw, { expiresAt: Date.parse(`${date}T00:00:00Z`), campaignGate: "GIFT_CAMPAIGN" }),
        sender: JOHN_SENDER,
      });
      budget -= result.attempted;
      summary.push({ occasion: occasion.id, date, ...result });
      if (result.stoppedForQuota || result.stoppedForTime) break;
    }
    console.log(`[gift-occasions] ${dry ? "dry " : ""}${today}: ${JSON.stringify(summary)}`);
    return NextResponse.json({ today, paused: !ENABLED, results: summary });
  } catch (err) {
    console.error("[gift-occasions] Error:", err);
    return NextResponse.json({ error: err instanceof Error ? err.message : "Unknown error" }, { status: 500 });
  }
}

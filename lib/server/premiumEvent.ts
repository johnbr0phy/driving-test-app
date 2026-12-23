import { track } from '@vercel/analytics/server';
import { isInternalEmail } from '@/lib/internal';
import { EXAMS } from '@/lib/exams';
import { EXAMS_V2 } from '@/lib/v2/registry';
import { SITE_URL } from '@/lib/siteUrl';

/** Vercel Web Analytics custom event name for a new Premium purchase. */
export const PREMIUM_EVENT = 'premium';

/**
 * Where the event is posted. Left alone, `track()` posts to the deployment's
 * own *.vercel.app address (VERCEL_URL), which Vercel Authentication guards on
 * this project ("all except custom domains"), so every event was turned away
 * without an error. The public domain is not guarded.
 */
export const PREMIUM_EVENT_ENDPOINT = `${SITE_URL}/_vercel/insights/event`;

/** Points `track()` at the public domain in production, unless an endpoint is already set. */
export function pointAtSiteEndpoint(env: NodeJS.ProcessEnv = process.env): void {
  if (env.VERCEL_ENV === 'production' && !env.VERCEL_WEB_ANALYTICS_ENDPOINT) env.VERCEL_WEB_ANALYTICS_ENDPOINT = PREMIUM_EVENT_ENDPOINT;
}

const EXAM_ID = /^[A-Za-z0-9][A-Za-z0-9_-]{0,79}$/;

/**
 * The properties of the event: the exam the buyer paid from (its id and its
 * short name) and nothing else. No amount, currency, email, account, session
 * or payment id. An unknown or odd exam id is sent as "unknown".
 */
export function premiumEventProps(exam: string | null | undefined): { exam: string; name: string } {
  if (typeof exam !== 'string' || !EXAM_ID.test(exam)) return { exam: 'unknown', name: 'Unknown' };
  if (exam === 'dmv') return { exam, name: 'DMV' };
  const config = EXAMS_V2.find((e) => e.id === exam) ?? EXAMS.find((e) => e.id === exam);
  return { exam, name: (config?.shortName || exam).slice(0, 60) };
}

/** Live purchases by real buyers only: never test mode or an internal account. */
export function shouldTrackPremium(livemode: boolean | null | undefined, email: string | null | undefined): boolean {
  return livemode !== false && !isInternalEmail(email);
}

/**
 * Sends one anonymous "premium" event to Vercel Web Analytics, so the owner's
 * traffic widget can read the newest Premium exam with the Vercel connector
 * (`aggregate_events` by `eventData/exam`). Best effort: a failure is logged
 * and never fails the purchase.
 */
export async function trackPremiumPurchase(
  exam: string | null | undefined,
  { livemode, email, headers }: { livemode: boolean | null | undefined; email: string | null | undefined; headers: Headers },
): Promise<void> {
  if (!shouldTrackPremium(livemode, email)) return;
  try {
    pointAtSiteEndpoint();
    const props = premiumEventProps(exam);
    await track(PREMIUM_EVENT, props, { headers });
    console.log(`[premium event] sent for ${props.exam}`);
  } catch (err) {
    console.error('[premium event] not sent:', err);
  }
}

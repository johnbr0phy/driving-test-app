import type { Firestore } from 'firebase-admin/firestore';
import type Stripe from 'stripe';
import { classExamNameById } from '@/lib/classes';
import { isInternalEmail } from '@/lib/internal';
import { paymentNetUsdCents } from '@/lib/pricing';
import { TIGER_WINNERS } from '@/lib/server/dailyRank';
import { readWatchdogState } from '@/lib/server/ownerWatch';
import { buildNeedsYou, type NeedsYouInput, type NeedsYouItem } from '@/lib/needsYou';

// Reads for the "Needs you" list on the /admin Home page (rules in
// lib/needsYou.ts). Every read is small: two docs the watch crons write, the
// last week of refunds, classes and school links, one Tiger Time day, and
// Stripe's disputes from the last week (read-only). One failing read never
// hides the rest; it shows as its own line. The daily brief's lines are added
// on the page from the brief it already loads (briefNeedsYou).

const WEEK_MS = 7 * 86_400_000;

export interface NeedsYouPayload {
  generatedAt: string;
  items: NeedsYouItem[];
}

async function tryRead<T>(name: string, errors: string[], read: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await read();
  } catch (error) {
    console.error(`[admin/needs-you] ${name}:`, error);
    errors.push(name);
    return fallback;
  }
}

async function readDisputes(stripe: Stripe | null, sinceMs: number): Promise<Pick<NeedsYouInput, 'disputes' | 'disputesError'>> {
  if (!stripe) return { disputes: null, disputesError: 'Stripe is not configured.' };
  try {
    const out: NonNullable<NeedsYouInput['disputes']> = [];
    for await (const d of stripe.disputes.list({ created: { gte: Math.floor(sinceMs / 1000) }, limit: 100 })) {
      out.push({ at: new Date(d.created * 1000).toISOString(), amount: d.amount, currency: d.currency, status: d.status, reason: d.reason });
      if (out.length >= 50) break;
    }
    return { disputes: out };
  } catch (error) {
    return { disputes: null, disputesError: error instanceof Error ? error.message.slice(0, 160) : 'Stripe read failed.' };
  }
}

export async function buildNeedsYouAdmin(db: Firestore, stripe: Stripe | null, internalUids: Set<string>, now = Date.now()): Promise<NeedsYouPayload> {
  const since = new Date(now - WEEK_MS).toISOString();
  const errors: string[] = [];
  const [paymentWatch, watchdog, refunds, disputes, tigerTime, newClasses, newSchools] = await Promise.all([
    tryRead('the payment watch', errors, async () => ((await db.doc('analytics/paymentWatch').get()).data() ?? null) as NeedsYouInput['paymentWatch'], null),
    tryRead('the watchdog', errors, async () => (await readWatchdogState(db)) as NeedsYouInput['watchdog'], null),
    tryRead('refunds', errors, async () => {
      const snap = await db.collection('payments').where('refundedAt', '>=', since).get();
      return snap.docs.flatMap((doc) => {
        const p = doc.data();
        const userId = typeof p.userId === 'string' ? p.userId : null;
        if ((userId && internalUids.has(userId)) || isInternalEmail(p.email as string | undefined)) return [];
        const refunded = typeof p.refundedCents === 'number' ? p.refundedCents : 0;
        return [{
          at: String(p.refundedAt),
          usdCents: paymentNetUsdCents(p, 0) - paymentNetUsdCents(p, refunded),
          partial: p.status === 'partially_refunded',
        }];
      });
    }, [] as NeedsYouInput['refunds']),
    readDisputes(stripe, now - WEEK_MS),
    tryRead('Tiger Time', errors, async () => {
      const stats = (await db.doc('globalStats/tigerTime').get()).data();
      const day = typeof stats?.lastDay === 'string' ? stats.lastDay : null;
      if (!day) return null;
      const status = typeof stats?.lastStatus === 'string' ? stats.lastStatus : null;
      // The cron keeps the passed-over accounts only on a day that had a winner.
      const winner = (await db.collection(TIGER_WINNERS).doc(day).get()).data();
      const passedOver = Array.isArray(winner?.passedOver) ? winner.passedOver.length : winner ? 0 : null;
      return { day, status, passedOver };
    }, null as NeedsYouInput['tigerTime']),
    tryRead('new classes', errors, async () => {
      const snap = await db.collection('classes').where('createdAt', '>=', since).get();
      return snap.docs.flatMap((doc) => {
        const c = doc.data();
        if (internalUids.has(c.teacherUid) || isInternalEmail(c.teacherEmail)) return [];
        return [{ at: String(c.createdAt), exam: typeof c.examId === 'string' ? classExamNameById(c.examId, c.state) : 'A class', school: typeof c.school === 'string' && c.school ? c.school : null }];
      });
    }, [] as NeedsYouInput['newClasses']),
    tryRead('school links', errors, async () => {
      const snap = await db.collection('schoolReferrals').where('firstSeen', '>=', since).get();
      return snap.docs.map((doc) => ({ at: String(doc.get('firstSeen')), host: doc.id, kind: String(doc.get('kind') ?? '') }));
    }, [] as NeedsYouInput['newSchools']),
  ]);
  return {
    generatedAt: new Date(now).toISOString(),
    items: buildNeedsYou({ now, paymentWatch, watchdog, refunds, ...disputes, tigerTime, newClasses, newSchools, readErrors: errors }),
  };
}

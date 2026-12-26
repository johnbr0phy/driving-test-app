import { reportPayments } from "@/lib/server/paymentReports";
import type { Firestore } from 'firebase-admin/firestore';
import { isInternalEmail } from '@/lib/internal';
import { paymentNetUsdCents } from '@/lib/pricing';
import { API_DAILY_SINCE } from '@/lib/costs';
import { readCostSources } from '@/lib/server/costsAdmin';
import {
  FIXED_COSTS_DOC, dayKeyOf, dayRange, moneyFrom, readFixedCosts, uncoveredDays,
  type FixedCost, type MoneyData,
} from '@/lib/money';

// Reads for the /admin Money page and the Home scoreboard (docs/claude/admin.md,
// "Money"). The sums and the profit math are in lib/money.ts; this file only
// gathers revenue by day from `payments` and costs by day from the Costs tab's
// sources (lib/server/costsAdmin.ts readCostSources) over about six months.

/**
 * Net revenue and purchases by UTC day from `payments`, in US cents after
 * refunds (paymentNetUsdCents, refundedCents from the Stripe webhook).
 * Internal accounts and grants without a payment never count.
 */
export async function readRevenueByDay(db: Firestore, internalUids: Set<string>, from: string) {
  const snap = await db.collection('payments').where('createdAt', '>=', `${from}T00:00:00.000Z`).get();
  const revenueByDay: Record<string, number> = {};
  const purchasesByDay: Record<string, number> = {};
  const missingByDay: Record<string, number> = {};
  for (const p of await reportPayments(snap.docs)) {
    const userId = typeof p.userId === 'string' ? p.userId : null;
    if ((userId && internalUids.has(userId)) || isInternalEmail(p.email as string | undefined)) continue;
    const t = typeof p.createdAt === 'string' ? Date.parse(p.createdAt) : NaN;
    if (Number.isNaN(t)) continue;
    const day = dayKeyOf(t);
    const cents = paymentNetUsdCents(p);
    if (cents === null) missingByDay[day] = (missingByDay[day] ?? 0) + 1;
    else revenueByDay[day] = (revenueByDay[day] ?? 0) + cents;
    purchasesByDay[day] = (purchasesByDay[day] ?? 0) + 1;
  }
  return { missingByDay, revenueByDay, purchasesByDay };
}

export async function buildMoneyAdmin(db: Firestore, internalUids: Set<string>, now = new Date()): Promise<MoneyData> {
  const today = dayKeyOf(now.getTime());
  const from = moneyFrom(today);
  const days = dayRange(from, today);
  const [revenue, costs] = await Promise.all([readRevenueByDay(db, internalUids, from), readCostSources(db, days)]);
  return {
    builtAt: now.toISOString(),
    today,
    from,
    ...revenue,
    costByDay: costs.bySource,
    uncovered: uncoveredDays({
      days,
      sources: costs.sources,
      costByDay: costs.bySource,
      vercelFailedDays: costs.vercelFailedDays,
      apiDailySince: API_DAILY_SINCE,
      claudeMonths: costs.claudeMonth,
      openaiUndatedCents: costs.openaiUndated,
    }),
    sources: costs.sources,
    claudeMonths: costs.claudeMonth,
  };
}

/** The fixed monthly bills John entered on the Money page. Read fresh on every request (one small doc). */
export async function getFixedCosts(db: Firestore): Promise<{ costs: FixedCost[]; updatedAt: string | null }> {
  const data = (await db.doc(FIXED_COSTS_DOC).get()).data();
  return { costs: readFixedCosts(data), updatedAt: typeof data?.updatedAt === 'string' ? data.updatedAt : null };
}

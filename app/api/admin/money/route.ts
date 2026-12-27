import { NextRequest, NextResponse } from 'next/server';
import { getAdminDb } from '@/lib/firebase-admin';
import { requireAdmin } from '@/lib/server/adminAuth';
import { cachedAdminPayload, cachedJson, wantsRefresh } from '@/lib/server/adminCache';
import { getInternalUids } from '@/lib/server/internalUsers';
import { buildMoneyAdmin, getFixedCosts } from '@/lib/server/moneyAdmin';

// Data for the /admin Money page and the Home scoreboard
// (lib/server/moneyAdmin, math in lib/money.ts): about six months of revenue
// and costs by day. Vercel's billing data is read in 31-day pieces and lags by
// hours, so the payload is fresh for an hour; an older copy is served at once
// while a rebuild runs after the response. The fixed bills are one small doc,
// read fresh every time so an edit shows at once.
export const maxDuration = 120;

export async function GET(request: NextRequest) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  try {
    const db = getAdminDb();
    const [{ payload, cache, at }, fixed] = await Promise.all([
      cachedAdminPayload({
        // Bump the version when MoneyData changes shape, so an old cached copy is never served.
        key: 'money-v1-usd',
        ttlMs: 3_600_000,
        staleMs: 7 * 24 * 3_600_000,
        refresh: wantsRefresh(request),
        build: async () => buildMoneyAdmin(db, await getInternalUids()),
      }),
      getFixedCosts(db),
    ]);
    return cachedJson({ ...payload, fixedCosts: fixed.costs, fixedCostsUpdatedAt: fixed.updatedAt }, cache, at);
  } catch (error) {
    console.error('[admin/money]', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error instanceof Error ? error.message : 'Unknown' },
      { status: 500 },
    );
  }
}

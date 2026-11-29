import { NextRequest, NextResponse } from 'next/server';
import { FieldPath } from 'firebase-admin/firestore';
import { getAdminDb } from '@/lib/firebase-admin';
import { requireAdmin } from '@/lib/server/adminAuth';
import { cachedAdminPayload, cachedJson, wantsRefresh } from '@/lib/server/adminCache';
import { TIGER_ENGAGEMENT_DAYS, emptyTigerCounts, type TigerEngagementPayload } from '@/lib/tigerTimeEngagement';
import { tigerDay } from '@/lib/dailyRank';

export async function GET(request: NextRequest) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  try {
    const { payload, cache, at } = await cachedAdminPayload<TigerEngagementPayload>({
      key: 'tiger-time-engagement-1', ttlMs: 60_000, staleMs: 24 * 3_600_000,
      refresh: wantsRefresh(request),
      build: async () => {
        const today = tigerDay();
        const cutoff = new Date(`${today}T12:00:00Z`);
        cutoff.setUTCDate(cutoff.getUTCDate() - 89);
        // The ascending document-name index needs no new Firestore index.
        const snap = await getAdminDb().collection(TIGER_ENGAGEMENT_DAYS)
          .where(FieldPath.documentId(), '>=', cutoff.toISOString().slice(0, 10))
          .where(FieldPath.documentId(), '<=', today).limit(90).get();
        return { today, days: snap.docs.map(d => ({ ...emptyTigerCounts(), ...d.data(), day: d.id, startedAt: d.get('startedAt') ?? '' })).reverse() };
      },
    });
    return cachedJson(payload, cache, at);
  } catch (error) {
    console.error('[admin/tiger-time]', error);
    return NextResponse.json({ error: 'unavailable' }, { status: 500 });
  }
}

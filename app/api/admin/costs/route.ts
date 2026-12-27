import { NextRequest, NextResponse } from 'next/server';
import { getAdminDb } from '@/lib/firebase-admin';
import { requireAdmin } from '@/lib/server/adminAuth';
import { cachedAdminPayload, cachedJson, wantsRefresh } from '@/lib/server/adminCache';
import { buildCostsAdmin } from '@/lib/server/costsAdmin';

// Data for the /admin Costs tab (lib/server/costsAdmin). Read-only. Vercel's
// billing data lags by hours, so the payload is fresh for an hour; an older
// copy is served at once while a rebuild runs after the response.
export const maxDuration = 60;

export async function GET(request: NextRequest) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  try {
    const { payload, cache, at } = await cachedAdminPayload({
      // Bump the version when CostsPayload changes shape, so an old cached copy is never served.
      key: 'costs-v3-usd',
      ttlMs: 3_600_000,
      staleMs: 7 * 24 * 3_600_000,
      refresh: wantsRefresh(request),
      build: () => buildCostsAdmin(getAdminDb()),
    });
    return cachedJson(payload, cache, at);
  } catch (error) {
    console.error('[admin/costs]', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error instanceof Error ? error.message : 'Unknown' },
      { status: 500 },
    );
  }
}

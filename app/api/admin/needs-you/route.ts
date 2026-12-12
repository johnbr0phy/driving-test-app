import { NextRequest, NextResponse } from 'next/server';
import { getAdminDb } from '@/lib/firebase-admin';
import { requireAdmin } from '@/lib/server/adminAuth';
import { cachedAdminPayload, cachedJson, wantsRefresh } from '@/lib/server/adminCache';
import { getInternalUids } from '@/lib/server/internalUsers';
import { buildNeedsYouAdmin } from '@/lib/server/needsYouAdmin';
import { getStripe } from '@/lib/stripe';

// The "Needs you" list on the /admin Home page (lib/server/needsYouAdmin,
// rules in lib/needsYou.ts). Read-only, small reads; fresh for five minutes.
export const maxDuration = 60;

export async function GET(request: NextRequest) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  try {
    const { payload, cache, at } = await cachedAdminPayload({
      key: 'needs-you-v1',
      ttlMs: 5 * 60_000,
      staleMs: 24 * 3_600_000,
      refresh: wantsRefresh(request),
      build: async () => {
        let stripe = null;
        try {
          stripe = getStripe();
        } catch {
          // Not configured: the list says disputes could not be checked.
        }
        return buildNeedsYouAdmin(getAdminDb(), stripe, await getInternalUids());
      },
    });
    return cachedJson(payload, cache, at);
  } catch (error) {
    console.error('[admin/needs-you]', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error instanceof Error ? error.message : 'Unknown' },
      { status: 500 },
    );
  }
}

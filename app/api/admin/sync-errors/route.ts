import { NextRequest, NextResponse } from 'next/server';
import { syncErrorAccount, type SyncErrorAccount } from '@/lib/syncErrorsAdmin';
import { getAdminDb } from '@/lib/firebase-admin';
import { requireAdmin } from '@/lib/server/adminAuth';
import { getInternalUids } from '@/lib/server/internalUsers';
import { cachedAdminPayload, cachedJson, wantsRefresh } from '@/lib/server/adminCache';

// Accounts whose pages failed to load or save their progress
// (syncErrors/{uid}, written by /api/sync-error). Internal accounts are left
// out of the counts and the list; only how many there were is returned.
export async function GET(request: NextRequest) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  try {
    const { payload, cache, at } = await cachedAdminPayload({
      key: 'sync-errors-2',
      ttlMs: 60_000,
      staleMs: 24 * 3_600_000,
      refresh: wantsRefresh(request),
      build: async () => {
        const [snap, internal] = await Promise.all([getAdminDb().collection('syncErrors').get(), getInternalUids()]);
        let internalAccounts = 0;
        const accounts: SyncErrorAccount[] = [];
        for (const doc of snap.docs) {
          if (internal.has(doc.id)) { internalAccounts++; continue; }
          accounts.push(syncErrorAccount(doc.id, doc.data()));
        }
        accounts.sort((a, b) => b.lastAt.localeCompare(a.lastAt));
        return { accounts, internalAccounts };
      },
    });
    return cachedJson(payload, cache, at);
  } catch (error) {
    console.error('[admin/sync-errors]', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

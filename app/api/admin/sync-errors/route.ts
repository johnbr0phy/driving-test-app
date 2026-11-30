import { NextRequest, NextResponse } from 'next/server';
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
      key: 'sync-errors-1',
      ttlMs: 60_000,
      staleMs: 24 * 3_600_000,
      refresh: wantsRefresh(request),
      build: async () => {
        const [snap, internal] = await Promise.all([getAdminDb().collection('syncErrors').get(), getInternalUids()]);
        let internalAccounts = 0;
        const accounts: {
          uid: string; total: number; load: number; save: number; lastAt: string; lastKind: string; lastCode: string;
          lastMessage: string; lastPath: string; docBytes: number | null; completedTests: number | null; answerHistory: number | null;
          days: Record<string, number>;
        }[] = [];
        for (const doc of snap.docs) {
          if (internal.has(doc.id)) { internalAccounts++; continue; }
          const d = doc.data();
          const num = (v: unknown) => (typeof v === 'number' ? v : 0);
          accounts.push({
            uid: doc.id,
            total: num(d.total),
            load: num(d.load),
            save: num(d.save),
            lastAt: String(d.lastAt ?? ''),
            lastKind: String(d.lastKind ?? ''),
            lastCode: String(d.lastCode ?? ''),
            lastMessage: String(d.lastMessage ?? ''),
            lastPath: String(d.lastPath ?? ''),
            docBytes: typeof d.docBytes === 'number' ? d.docBytes : null,
            completedTests: typeof d.completedTests === 'number' ? d.completedTests : null,
            answerHistory: typeof d.answerHistory === 'number' ? d.answerHistory : null,
            days: (d.days ?? {}) as Record<string, number>,
          });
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

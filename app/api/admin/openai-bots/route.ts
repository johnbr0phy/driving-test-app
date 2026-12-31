import { NextRequest, NextResponse } from 'next/server';
import { getAdminDb } from '@/lib/firebase-admin';
import { requireAdmin } from '@/lib/server/adminAuth';
import { mergeOpenAiBotShards, openAiBotShards } from '@/lib/openaiBots';
import { cachedAdminPayload, cachedJson, wantsRefresh } from '@/lib/server/adminCache';

// The ChatGPT crawler card on the /admin Growth tab (lib/openaiBots.ts).
export async function GET(request: NextRequest) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  try {
    const { payload, cache, at } = await cachedAdminPayload({
      key: 'openai-bots-1',
      ttlMs: 5 * 60_000,
      staleMs: 24 * 3_600_000,
      refresh: wantsRefresh(request),
      build: async () => {
        const db = getAdminDb();
        const snaps = await db.getAll(...openAiBotShards().map((p) => db.doc(p)));
        return mergeOpenAiBotShards(snaps.map((s) => s.data()));
      },
    });
    return cachedJson(payload, cache, at);
  } catch (error) {
    console.error('[admin/openai-bots]', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

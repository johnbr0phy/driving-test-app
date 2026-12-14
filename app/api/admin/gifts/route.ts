import { NextRequest, NextResponse } from 'next/server';
import { getAdminDb } from '@/lib/firebase-admin';
import { requireAdmin } from '@/lib/server/adminAuth';
import { getInternalUids } from '@/lib/server/internalUsers';
import { cachedAdminPayload, cachedJson, wantsRefresh } from '@/lib/server/adminCache';
import { GIFTS } from '@/lib/server/gifts';
import { summarizeGifts, type GiftAdminPayment, type GiftAdminRecord, type GiftVisitsDoc } from '@/lib/giftAdmin';
import { GIFT_VISITS_DOC } from '@/lib/giftSource';

// The Gifts card on the Conversion tab (components/admin/GiftsCard.tsx):
// gift sales from gifts/{giftId} and the gift payments rows, summarized by
// lib/giftAdmin.ts. No emails, names or notes leave the server.
export async function GET(request: NextRequest) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  try {
    const { payload, cache, at } = await cachedAdminPayload({
      key: 'gifts-3',
      ttlMs: 2 * 60_000,
      staleMs: 24 * 3_600_000,
      refresh: wantsRefresh(request),
      build: async () => {
        const db = getAdminDb();
        const [giftSnap, paymentSnap, internal, visitsSnap, enrolled] = await Promise.all([
          db.collection(GIFTS).get(),
          db.collection('payments').where('gift', '==', true).get(),
          getInternalUids(),
          db.doc(GIFT_VISITS_DOC).get(),
          db.collection('giftPlacements').select('arm', 'startedAt').get(),
        ]);
        const gifts = giftSnap.docs.map((d) => ({ id: d.id, ...d.data() }) as GiftAdminRecord);
        const payments = paymentSnap.docs.map((d) => d.data() as GiftAdminPayment);
        const assignments = new Map(enrolled.docs.map(d => [d.id, d.data()]));
        return summarizeGifts(gifts, payments, internal, Date.now(), (visitsSnap.data() ?? {}) as GiftVisitsDoc, assignments);
      },
    });
    return cachedJson(payload, cache, at);
  } catch (error) {
    console.error('[admin/gifts]', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

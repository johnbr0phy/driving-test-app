import { NextRequest, NextResponse } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { getAdminDb } from '@/lib/firebase-admin';
import { isBotRequest } from '@/lib/botUserAgent';
import { GIFT_VISITS_DOC, isGiftSource } from '@/lib/giftSource';

// One /gift visit (components/gift/GiftForm.tsx, once per browser tab and
// source): counted in GIFT_VISITS_DOC overall, by source and by UTC day.
// No identity is stored. Test, internal and analytics-declined browsers
// do not send it.
export async function POST(request: NextRequest) {
  if (isBotRequest(request)) return NextResponse.json({ ok: true });
  try {
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    if (!isGiftSource(body.source)) return NextResponse.json({ ok: false }, { status: 400 });
    const day = new Date().toISOString().slice(0, 10);
    const inc = FieldValue.increment(1);
    await getAdminDb()
      .doc(GIFT_VISITS_DOC)
      .set({ total: inc, bySource: { [body.source]: inc }, daily: { [day]: { total: inc, [body.source]: inc } } }, { merge: true });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('[analytics/gift-visit]', error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}

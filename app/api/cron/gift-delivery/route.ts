/**
 * Cron: Gift Premium delivery
 * Schedule: hourly at :05 (vercel.json)
 *
 * Sends the recipient's email for every paid gift whose delivery time has
 * come (8am on the buyer's chosen day, their time zone; lib/gift.ts). Gifts
 * sent "now" go out from the webhook; this also retries any that failed.
 * Leaves a heartbeat in globalStats/giftDelivery for the watchdog.
 */

import { NextRequest, NextResponse } from 'next/server';
import { getAdminDb } from '@/lib/firebase-admin';
import { verifyCronSecret } from '@/lib/cron-email';
import { deliverGift, dueGiftIds } from '@/lib/server/gifts';

export const maxDuration = 120;

export async function GET(req: NextRequest) {
  if (!verifyCronSecret(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const ids = await dueGiftIds();
  let sent = 0;
  let failed = 0;
  for (const id of ids) {
    const r = await deliverGift(id);
    if (r === 'sent') sent++;
    else if (r === 'failed') failed++;
  }
  await getAdminDb().doc('globalStats/giftDelivery').set({ updatedAt: new Date().toISOString(), lastSent: sent, lastFailed: failed }, { merge: true });
  return NextResponse.json({ due: ids.length, sent, failed });
}

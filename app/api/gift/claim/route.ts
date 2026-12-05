// POST /api/gift/claim { giftId, token, action?: "refund" } with the
// recipient's Firebase ID token: claims the gift onto that account, or, for
// an account that already has Premium, refunds the buyer instead.

import { NextRequest, NextResponse } from 'next/server';
import { getAdminAuth } from '@/lib/firebase-admin';
import { claimGift, refundGift } from '@/lib/server/gifts';

export async function POST(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  if (!authHeader?.startsWith('Bearer ')) return NextResponse.json({ error: 'sign_in' }, { status: 401 });
  let uid: string;
  try {
    uid = (await getAdminAuth().verifyIdToken(authHeader.slice(7))).uid;
  } catch {
    return NextResponse.json({ error: 'sign_in' }, { status: 401 });
  }
  const body = await request.json().catch(() => ({}));
  const { giftId, token, action } = body as { giftId?: unknown; token?: unknown; action?: unknown };
  if (typeof giftId !== 'string' || typeof token !== 'string') {
    return NextResponse.json({ outcome: 'not_found' }, { status: 404 });
  }
  try {
    const outcome = action === 'refund' ? await refundGift(uid, giftId, token) : await claimGift(uid, giftId, token);
    return NextResponse.json({ outcome }, { status: outcome === 'not_found' ? 404 : 200, headers: { 'Cache-Control': 'no-store' } });
  } catch (err) {
    console.error(`[gift] ${action === 'refund' ? 'refund' : 'claim'} ${giftId} failed:`, err);
    return NextResponse.json({ outcome: 'error' }, { status: 500 });
  }
}

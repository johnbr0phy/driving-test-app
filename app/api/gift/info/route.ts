// POST /api/gift/info { giftId, token }: who a gift is from and its note, for
// the claim page. POST so the token never sits in a URL or a log.

import { NextRequest, NextResponse } from 'next/server';
import { giftPreview } from '@/lib/server/gifts';

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const { giftId, token } = body as { giftId?: unknown; token?: unknown };
  if (typeof giftId !== 'string' || typeof token !== 'string') {
    return NextResponse.json({ error: 'not_found' }, { status: 404 });
  }
  const gift = await giftPreview(giftId, token);
  if (!gift) return NextResponse.json({ error: 'not_found' }, { status: 404 });
  return NextResponse.json(gift, { headers: { 'Cache-Control': 'no-store' } });
}

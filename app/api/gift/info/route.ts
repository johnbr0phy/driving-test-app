// POST /api/gift/info { code }: who a gift is from and its note, for
// the claim page. POST so the code never sits in a URL or a log.

import { NextRequest, NextResponse } from 'next/server';
import { giftPreview } from '@/lib/server/gifts';

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const { code } = body as { code?: unknown };
  if (typeof code !== 'string') return NextResponse.json({ error: 'not_found' }, { status: 404 });
  const gift = await giftPreview(code);
  if (!gift) return NextResponse.json({ error: 'not_found' }, { status: 404 });
  return NextResponse.json(gift, { headers: { 'Cache-Control': 'no-store' } });
}

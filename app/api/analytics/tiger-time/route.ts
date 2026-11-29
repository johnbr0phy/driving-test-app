import { NextRequest, NextResponse } from 'next/server';
import { getAdminDb } from '@/lib/firebase-admin';
import { isBotRequest } from '@/lib/botUserAgent';
import { rankCaller } from '@/lib/server/dailyRankRequest';
import { recordTigerCheck } from '@/lib/server/dailyRank';

export async function POST(request: NextRequest) {
  if (isBotRequest(request)) return NextResponse.json({ ok: true });
  const caller = await rankCaller(request);
  if (!caller.uid) return NextResponse.json({ error: 'Sign in first' }, { status: 401 });
  if (caller.internal) return NextResponse.json({ ok: true });
  const body = await request.json().catch(() => null);
  // Do not turn an in-flight check from yesterday into a check today.
  if (body?.day !== caller.day) return NextResponse.json({ ok: false }, { status: 400 });
  try {
    await recordTigerCheck(getAdminDb(), caller.day, caller.uid);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('[analytics/tiger-time]', error);
    return NextResponse.json({ error: 'unavailable' }, { status: 500 });
  }
}

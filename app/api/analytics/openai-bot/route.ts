import { NextRequest, NextResponse } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { getAdminDb } from '@/lib/firebase-admin';
import { botPagePath, openAiBot, openAiBotShards } from '@/lib/openaiBots';
import { SITE_URL } from '@/lib/siteUrl';

// One page fetch by an OpenAI search bot, sent by middleware.ts with the
// bot's user agent (lib/openaiBots.ts). Middleware runs before the page is
// served and cannot see its status, so this asks for the same path again.
// The check's own user agent does not match the middleware's bot rule, so it
// is never counted.
export async function POST(request: NextRequest) {
  const bot = openAiBot(request.headers.get('user-agent'));
  const body = await request.json().catch(() => null);
  const path = botPagePath(body?.path);
  if (!bot || !path) return NextResponse.json({ ok: false }, { status: 400 });
  try {
    const status = await pageStatus(path);
    const now = new Date().toISOString();
    const failed = status !== null && status >= 400;
    const shards = openAiBotShards();
    await getAdminDb().doc(shards[Math.floor(Math.random() * shards.length)]).set({
      daily: {
        [now.slice(0, 10)]: {
          [bot]: FieldValue.increment(1),
          ...(failed && { [`${bot}Errors`]: FieldValue.increment(1) }),
        },
      },
      ...(failed && { lastError: { path, status, bot, at: now } }),
    }, { merge: true });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Error counting an OpenAI bot fetch:', error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}

/** Null when the check itself got no answer: the fetch still counts, not as an error. */
async function pageStatus(path: string): Promise<number | null> {
  try {
    const res = await fetch(SITE_URL + path, {
      method: 'HEAD',
      redirect: 'manual',
      cache: 'no-store',
      headers: { 'user-agent': 'Tigertest page status check' },
      signal: AbortSignal.timeout(8000),
    });
    return res.status;
  } catch {
    return null;
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { getAdminAuth, getAdminDb } from '@/lib/firebase-admin';
import { sendWelcomeEmail, WELCOME_MAX_AGE_MS } from '@/lib/server/welcomeEmail';
import { signupOrigin } from '@/lib/server/signupOrigin';
import { isLanguage } from '@/i18n';
import { languageIsChosen } from '@/lib/language';

export async function POST(request: NextRequest) {
  const bearer = request.headers.get('authorization')?.match(/^Bearer (.+)$/)?.[1];
  if (!bearer) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  let uid: string;
  try { uid = (await getAdminAuth().verifyIdToken(bearer, true)).uid; }
  catch { return NextResponse.json({ error: 'Unauthorized' }, { status: 401 }); }
  try {
    const body = await request.json();
    if (body.userId !== uid) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    const record = await getAdminAuth().getUser(uid);
    const createdAt = new Date(record.metadata.creationTime).getTime();
    if (!Number.isFinite(createdAt) || Date.now() - createdAt > WELCOME_MAX_AGE_MS || createdAt > Date.now()) {
      return NextResponse.json({ success: false, reason: 'not_new' });
    }
    const origin = signupOrigin(body.signupUrl);
    const db = getAdminDb();
    const ref = db.collection('users').doc(uid);
    // The signup's email choice, sent by the account holder's own browser,
    // which saves the same value to the account a moment later. Recording it
    // here lets the welcome go out now instead of an hour later from the
    // backstop. It only fills an empty field: a stored choice (an opt-out,
    // an earlier signup) always wins.
    const consent = typeof body.emailConsent === 'boolean' ? body.emailConsent : undefined;
    await db.runTransaction(async tx => {
      const data = (await tx.get(ref)).data() ?? {};
      // Store the browser's language before the first send, even if the
      // account sync has not finished. A country default is not a selection.
      const selected = isLanguage(data.language) && languageIsChosen({ language: data.language, languageChosen: data.languageChosen });
      const preferences: Record<string, boolean | string> = {};
      if (consent !== undefined && typeof data.emailConsent !== 'boolean') preferences.emailConsent = consent;
      if (isLanguage(body.language) && !selected) {
        if (body.languageChosen === true) {
          preferences.language = body.language;
          preferences.languageChosen = true;
        } else if (!isLanguage(data.emailLanguage)) preferences.emailLanguage = body.language;
      }
      if (data.signupOrigin) { // immutable first authenticated signup event
        if (Object.keys(preferences).length) tx.set(ref, preferences, { merge: true });
        return;
      }
      tx.set(ref, { signupOrigin: { source: 'authenticated_signup', recordedAt: new Date().toISOString(), teacher: origin.teacher },
        ...(origin.examId && !data.firstSignupExamId ? { firstSignupExamId: origin.examId } : {}),
        ...(!data.createdAt ? { createdAt: new Date(createdAt).toISOString() } : {}),
        ...preferences }, { merge: true });
    });
    const result = await sendWelcomeEmail(uid);
    return NextResponse.json(result.ok ? { success: true } : { success: false, reason: result.reason },
      { status: !result.ok && result.reason === 'send_failed' ? 503 : 200 });
  } catch (error) {
    console.error('[welcome]', error);
    return NextResponse.json({ error: 'Welcome processing failed' }, { status: 500 });
  }
}

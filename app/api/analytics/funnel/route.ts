import { NextRequest, NextResponse } from 'next/server';
import { getAdminDb, getAdminAuth } from '@/lib/firebase-admin';
import { FieldValue } from 'firebase-admin/firestore';
import { isInternalEmail } from '@/lib/internal';
import { regionFromCountry } from '@/lib/region';
import { isBotRequest } from '@/lib/botUserAgent';
import { createOnce } from '@/lib/server/createOnce';
import { landingKey, normalizeLanding } from '@/lib/funnelLanding';
import { dashboardLayoutDoc, isDashboardGroup, isLayoutCohort, isLayoutGroup, LANDING_ACTIVITY_DOC, LANDING_LAYOUT_DOC, LANDING_RETURNS_DOC, LAYOUT_RETURNS } from '@/lib/landingLayoutTest';
import { CONSENT_COOKIE } from '@/lib/privacyRegion';

// Visitor funnel aggregate (see lib/funnel.ts). One counter per step, total
// and per UTC day; signups are also split by whether the browser practiced
// before signing up.
const STEPS = new Set(['visit', 'answered', 'signup_view', 'dmv_picker', 'dmv_state', 'dashboard', 'signup']);
// Mirrors VISIT_SOURCES in lib/funnel.ts (that module imports the client SDK).
const VISIT_SOURCES = new Set(['chatgpt', 'perplexity', 'gemini', 'copilot', 'claude', 'ai_other', 'search', 'friend', 'direct', 'other']);

export async function POST(request: NextRequest) {
  // Bots never count in /admin (lib/botUserAgent.ts).
  if (isBotRequest(request)) return NextResponse.json({ ok: true });
  try {
    const body = await request.json().catch(() => ({}));
    const step = typeof body.step === 'string' ? body.step : '';
    const layoutOnly = step === 'layout_shown';
    if (step === 'layout_return') return trackReturn(request, body);
    if (step === 'layout_completed') {
      if (!isDashboardGroup(body.layout)) return NextResponse.json({ ok: false }, { status: 400 });
      if (request.cookies.get(CONSENT_COOKIE)?.value !== 'denied') {
        await getAdminDb().doc(dashboardLayoutDoc(body.layout)).set({
          groups: { [body.layout]: { completed: FieldValue.increment(1) } },
        }, { merge: true });
      }
      return NextResponse.json({ ok: true });
    }
    if (layoutOnly ? !isLayoutGroup(body.layout) : !STEPS.has(step)) {
      return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 });
    }
    const triedFirst = body.triedFirst === true;
    // The visitor's country from Vercel's geo header (absent in local dev).
    // First visits are also counted by Tigertest country (visit_region_UK...,
    // visit_region_OTHER for countries with no tests of their own) for the
    // By country card on the /admin Today tab.
    const ipCountry = (request.headers.get('x-vercel-ip-country') || '').toUpperCase().slice(0, 2);
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD (UTC)
    const db = getAdminDb();

    // A signup carries the new account's token. Internal accounts (lib/internal) count nowhere.
    let signupUid: string | null = null;
    if (step === 'signup') {
      const authHeader = request.headers.get('authorization');
      if (authHeader?.startsWith('Bearer ')) {
        try {
          const decoded = await getAdminAuth().verifyIdToken(authHeader.split('Bearer ')[1]);
          if (isInternalEmail(decoded.email)) return NextResponse.json({ ok: true });
          signupUid = decoded.uid;
        } catch {
          // Invalid token: the aggregate still counts, without the per-account stamp.
        }
      }
    }

    // Layout events never become funnel steps. Subsequent steps carry the
    // original arm and screen bucket on their normal once-per-browser post.
    if (isLayoutGroup(body.layout) && request.cookies.get(CONSENT_COOKIE)?.value !== 'denied' &&
        (layoutOnly || step === 'answered' || step === 'dashboard' || step === 'signup')) {
      const inc = FieldValue.increment(1);
      const counts: Record<string, FieldValue> = { [layoutOnly ? 'shown' : step]: inc };
      if ((layoutOnly || step === 'answered') && body.card === true) counts.card = inc;
      if (layoutOnly && (body.answered === true || body.card === true)) counts.answered = inc;
      if (layoutOnly && body.dashboard === true) counts.dashboard = inc;
      const original = { groups: { [body.layout]: counts } };
      try {
        if (isDashboardGroup(body.layout)) {
          // For A/C the exposure, volume and return cohorts all start together.
          const days = layoutOnly && body.returns === true && isLayoutCohort(body.cohort, Date.now(), 1)
            ? { days: { [body.cohort]: { [body.layout]: { shown: inc } } } } : {};
          await db.doc(dashboardLayoutDoc(body.layout)).set({ ...original, ...days }, { merge: true });
        } else if (layoutOnly && body.activity === true) {
          // Both denominators advance together. Old clients still contribute to the original one.
          const batch = db.batch();
          batch.set(db.doc(LANDING_LAYOUT_DOC), original, { merge: true });
          batch.set(db.doc(LANDING_ACTIVITY_DOC), { groups: { [body.layout]: { shown: inc } } }, { merge: true });
          // Return visits need the enrollment day as their denominator. Clients
          // from before Dec 18 send no cohort and stay out of that table.
          if (body.returns === true && isLayoutCohort(body.cohort, Date.now(), 1)) {
            batch.set(db.doc(LANDING_RETURNS_DOC), { days: { [body.cohort]: { [body.layout]: { shown: inc } } } }, { merge: true });
          }
          await batch.commit();
        } else {
          await db.doc(LANDING_LAYOUT_DOC).set(original, { merge: true });
        }
      } catch (error) {
        console.error('Error tracking landing comparison:', error);
      }
    }
    if (layoutOnly) return NextResponse.json({ ok: true });

    const bump = { total: FieldValue.increment(1), daily: { [today]: FieldValue.increment(1) } };
    const steps: Record<string, unknown> = { [step]: bump };
    if (step === 'signup') steps[triedFirst ? 'signup_tried' : 'signup_cold'] = bump;
    if (step === 'visit' && typeof body.source === 'string' && VISIT_SOURCES.has(body.source)) {
      steps[`visit_${body.source}`] = bump;
      // Sub-count of direct: no referrer, landed on a deep page (likely AI apps).
      if (body.source === 'direct' && body.deep === true) steps.visit_direct_deep = bump;
    }
    // A first dashboard view is also filed under the day of the browser's first
    // visit, so each day's new visitors can be followed to the dashboard
    // (the share that ever got there) on the /admin Growth tab.
    if (step === 'dashboard' && typeof body.visitDay === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(body.visitDay) && body.visitDay <= today) {
      steps.dashboard_by_visit = { total: FieldValue.increment(1), daily: { [body.visitDay]: FieldValue.increment(1) } };
    }
    if (step === 'visit' && ipCountry) steps[`visit_region_${regionFromCountry(ipCountry) ?? 'OTHER'}`] = bump;

    // Nested-object merge, same pattern as analytics/paywalls.
    await db.doc('analytics/funnel').set({ steps }, { merge: true });

    // Visits and first answers by the first visit's landing page, one doc per
    // UTC day so no doc grows without end (lib/funnelLanding.ts).
    if (step === 'visit' || step === 'answered') {
      const landing = normalizeLanding(body.landing);
      if (landing) {
        const key = landingKey(landing);
        const update: Record<string, unknown> = { [step]: { [key]: FieldValue.increment(1) } };
        // First visits are also split by source and ISO country per landing
        // (since 2026-11-16), for "where the traffic comes from" on the
        // /admin New tests tab.
        if (step === 'visit') {
          if (typeof body.source === 'string' && VISIT_SOURCES.has(body.source)) {
            update.src = { [key]: { [body.source]: FieldValue.increment(1) } };
          }
          if (/^[A-Z]{2}$/.test(ipCountry)) update.cty = { [key]: { [ipCountry]: FieldValue.increment(1) } };
        }
        await db.doc(`funnelLandings/${today}`).set(update, { merge: true });
      }
    }

    // Record the account's origin so purchases can be split by it. Kept out of
    // users/{uid}: a stub doc written here before the client's first save
    // would be read back as the account's data.
    if (signupUid) {
      try {
        // Where this browser's first visit came from, for signups and
        // purchases by source on the /admin Today tab. Absent for browsers
        // whose first visit predates it (or was made signed in).
        const source = typeof body.source === 'string' && VISIT_SOURCES.has(body.source) ? body.source : null;
        const landing = typeof body.landing === 'string' && /^\/[\w\-/.]{0,119}$/.test(body.landing) ? body.landing : null;
        // False when already recorded: the aggregate still counted.
        await createOnce(db, db.doc(`signupOrigins/${signupUid}`), {
          origin: triedFirst ? 'tried' : 'cold',
          at: new Date().toISOString(),
          ...(source && { source }),
          ...(landing && { landing }),
          ...(/^[A-Z]{2}$/.test(ipCountry) && { country: ipCountry }),
        });
      } catch (error) {
        console.error('Error recording signup origin:', error);
      }
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Error tracking funnel step:', error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}

// A later page view by an enrolled browser, filed under its enrollment day
// (lib/landingLayoutTest.ts). Anonymous: layout, screen group and day only.
async function trackReturn(request: NextRequest, body: Record<string, unknown>) {
  const back = Array.isArray(body.back) ? LAYOUT_RETURNS.filter(w => (body.back as unknown[]).includes(w.key)) : [];
  // The week window closes 7 days after the impression, so its day is at most 8 back.
  if (!isLayoutGroup(body.layout) || !isLayoutCohort(body.cohort, Date.now(), 8) || !back.length) {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 });
  }
  if (request.cookies.get(CONSENT_COOKIE)?.value === 'denied') return NextResponse.json({ ok: true });
  try {
    const counts: Record<string, FieldValue> = {};
    for (const w of back) counts[w.key] = FieldValue.increment(1);
    const target = isDashboardGroup(body.layout) ? dashboardLayoutDoc(body.layout) : LANDING_RETURNS_DOC;
    await getAdminDb().doc(target).set({ days: { [body.cohort]: { [body.layout]: counts } } }, { merge: true });
  } catch (error) {
    console.error('Error tracking landing return:', error);
  }
  return NextResponse.json({ ok: true });
}

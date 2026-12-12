import { NextRequest, NextResponse } from 'next/server';
import { getAdminDb } from '@/lib/firebase-admin';
import { requireAdmin } from '@/lib/server/adminAuth';
import { FIXED_COSTS_DOC, validateFixedCosts } from '@/lib/money';

// Saves the fixed monthly bills entered on the /admin Money page (name and
// US dollars a month) to adminSettings/fixedCosts. The page sends the whole
// list each time, so add, edit and remove are one write. Admins only; the
// list is checked by validateFixedCosts (lib/money.ts) before it is stored.
export async function POST(request: NextRequest) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Send JSON.' }, { status: 400 });
  }
  const checked = validateFixedCosts(body);
  if (!checked.ok) return NextResponse.json({ error: checked.error }, { status: 400 });
  try {
    const updatedAt = new Date().toISOString();
    await getAdminDb().doc(FIXED_COSTS_DOC).set({ costs: checked.costs, updatedAt });
    return NextResponse.json({ costs: checked.costs, updatedAt });
  } catch (error) {
    console.error('[admin/fixed-costs]', error);
    return NextResponse.json({ error: 'Could not save the bills.' }, { status: 500 });
  }
}

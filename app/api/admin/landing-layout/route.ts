import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase-admin";
import { DASHBOARD_LAYOUT_DOC, LANDING_ACTIVITY_DOC, LANDING_LAYOUT_DOC, LANDING_RETURNS_DOC, LAYOUT_SCREENS, matureReturns, type LayoutActivity, type LayoutGroup, type LayoutReports } from "@/lib/landingLayoutTest";
import { readLandingPremium } from "@/lib/server/landingPremium";
import { requireAdmin } from "@/lib/server/adminAuth";
import { cachedAdminPayload, cachedJson, wantsRefresh } from "@/lib/server/adminCache";

export async function GET(request: NextRequest) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  try {
    const { payload, cache, at } = await cachedAdminPayload({
      key: "landing-layout-dashboard-2",
      ttlMs: 60_000,
      staleMs: 24 * 3_600_000,
      refresh: wantsRefresh(request),
      build: async (): Promise<LayoutReports> => {
        const db = getAdminDb();
        const [original, activity, returns, premium, current] = await Promise.all([
          db.doc(LANDING_LAYOUT_DOC).get(), db.doc(LANDING_ACTIVITY_DOC).get(), db.doc(LANDING_RETURNS_DOC).get(),
          readLandingPremium(db), db.doc(DASHBOARD_LAYOUT_DOC).get(),
        ]);
        const counts = activity.data()?.groups ?? {};
        const live = current.data();
        const since = current.createTime?.toDate().toISOString() ?? null;
        const liveActivity: Partial<Record<LayoutGroup, LayoutActivity>> = {};
        const groups: Partial<Record<LayoutGroup, LayoutActivity>> = {};
        for (const screen of LAYOUT_SCREENS) {
          for (const arm of ["a", "b", "start2", "d"] as const) {
            const key: LayoutGroup = `${arm}_${screen}`;
            const active = arm === "start2" || arm === "d";
            const values = active ? live?.groups?.[key] : counts[key];
            (active ? liveActivity : groups)[key] = {
              shown: values?.shown ?? 0, questions: values?.questions ?? 0, premium: premium[key] ?? 0,
            };
          }
        }
        return {
          current: {
            since, groups: live?.groups ?? {},
            activity: { since, groups: liveActivity },
            returns: { since, groups: matureReturns(live?.days, Date.now()) },
          },
          since: original.createTime?.toDate().toISOString() ?? null, groups: original.data()?.groups ?? {},
          activity: { since: activity.createTime?.toDate().toISOString() ?? null, groups },
          returns: {
            since: returns.createTime?.toDate().toISOString() ?? null,
            groups: matureReturns(returns.data()?.days, Date.now()),
          },
        };
      },
    });
    return cachedJson(payload, cache, at);
  } catch (error) {
    console.error("[admin/landing-layout]", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase-admin";
import { LANDING_LAYOUT_DOC } from "@/lib/landingLayoutTest";
import { requireAdmin } from "@/lib/server/adminAuth";
import { cachedAdminPayload, cachedJson, wantsRefresh } from "@/lib/server/adminCache";

export async function GET(request: NextRequest) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  try {
    const { payload, cache, at } = await cachedAdminPayload({
      key: "landing-layout-1",
      ttlMs: 60_000,
      staleMs: 24 * 3_600_000,
      refresh: wantsRefresh(request),
      build: async () => {
        const snap = await getAdminDb().doc(LANDING_LAYOUT_DOC).get();
        return { since: snap.createTime?.toDate().toISOString() ?? null, groups: snap.data()?.groups ?? {} };
      },
    });
    return cachedJson(payload, cache, at);
  } catch (error) {
    console.error("[admin/landing-layout]", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

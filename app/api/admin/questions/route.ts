import { NextRequest } from "next/server";
import { requireAdmin } from "@/lib/server/adminAuth";
import { cachedAdminPayload, cachedJson, wantsRefresh } from "@/lib/server/adminCache";
import { buildQuestionHealth } from "@/lib/server/questionHealth";

// The /admin Questions tab: a read-only log of what the question automation
// did (lib/server/questionHealth.ts). There is nothing to act on here: the
// audit, source triage and exam upkeep settle everything themselves. The log
// changes a few times a day, so it is served from the admin cache like the
// other tabs (it took up to 6 s to build on every open).

export const maxDuration = 60;

export async function GET(request: NextRequest) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  const { payload, cache, at } = await cachedAdminPayload({
    key: "question-health",
    ttlMs: 5 * 60_000,
    staleMs: 24 * 3_600_000,
    refresh: wantsRefresh(request),
    build: buildQuestionHealth,
  });
  return cachedJson(payload, cache, at);
}

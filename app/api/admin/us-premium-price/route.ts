import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/server/adminAuth";
import { cachedAdminPayload, cachedJson, wantsRefresh } from "@/lib/server/adminCache";
import { readUsPremiumPriceReport } from "@/lib/server/readUsPremiumPriceReport";
import { PRICE_TESTS } from "@/lib/server/usPremiumPrice";

export async function GET(request: NextRequest) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  const running = process.env.US_PREMIUM_PRICE_TEST === "split";
  try {
    const { payload, cache, at } = await cachedAdminPayload({
      key: `us-premium-price-v2-${PRICE_TESTS.split}-${running ? "running" : "inactive"}`,
      ttlMs: 5 * 60_000,
      staleMs: 24 * 3_600_000,
      refresh: wantsRefresh(request),
      build: async () => ({ ...await readUsPremiumPriceReport(PRICE_TESTS.split), running }),
    });
    return cachedJson(payload, cache, at);
  } catch (error) {
    console.error("[admin/us-premium-price]", error);
    return NextResponse.json({ error: "Could not load the US Premium price test." }, { status: 500 });
  }
}

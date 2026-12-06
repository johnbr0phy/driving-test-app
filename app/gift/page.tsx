import type { Metadata } from "next";
import { Suspense } from "react";
import { SITE_URL } from "@/lib/siteUrl";
import { shareImageUrl } from "@/lib/shareImageUrl";
import { cookies, headers } from "next/headers";
import { GiftForm } from "@/components/gift/GiftForm";
import { isRegion, REGION_COOKIE, regionFromCountry, type Region } from "@/lib/region";
import { GIFT_OCCASIONS, giftOccasion, nextOccasionDate, upcomingOccasion } from "@/lib/giftOccasions";

// /gift: buy Tigertest Premium for someone else (lib/gift.ts), for any
// occasion (lib/giftOccasions.ts). ?occasion=diwali (the campaign emails)
// picks one; otherwise the visitor's country's next gift season within 45
// days is suggested, with its day preset.

const title = "Give Tigertest Premium as a Gift";

const description =
  "Give someone Tigertest Premium: extra practice tests, training sets and full stats on over 600 exams. One-time, no subscription. Pick a day and we'll email it to them.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${SITE_URL}/gift` },
  openGraph: { title, description, url: `${SITE_URL}/gift`, siteName: "Tigertest", type: "website", images: [{ url: shareImageUrl("home"), width: 1200, height: 630, alt: "Tigertest" }] },
};

export default async function GiftPage({ searchParams }: { searchParams: Promise<{ occasion?: string }> }) {
  const { occasion: asked } = await searchParams;
  const picked = (await cookies()).get(REGION_COOKIE)?.value;
  const region: Region | null = isRegion(picked) ? picked : regionFromCountry((await headers()).get("x-vercel-ip-country"));
  const today = new Date().toISOString().slice(0, 10);
  const linked = giftOccasion(asked);
  const suggestion = linked
    ? { occasion: linked, date: nextOccasionDate(linked, today) }
    : upcomingOccasion(region, today);
  // The visitor's own seasons first, then the ones for any time of year.
  const options = GIFT_OCCASIONS.filter((o) => !o.markets.length || (region && o.markets.includes(region)) || o.id === linked?.id)
    .map((o) => ({ id: o.id, name: o.name, date: nextOccasionDate(o, today) }));
  // In the US the season is "the holidays" more than Christmas (John, Dec 6 2026).
  const headlineFor = suggestion?.occasion.id === "christmas" && region === "US"
    ? "this holiday season"
    : suggestion?.occasion.forLabel ?? null;
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-8 sm:py-12">
      <Suspense>
        <GiftForm
          occasions={options}
          initialOccasion={suggestion?.occasion.id ?? null}
          initialDay={suggestion?.date ?? null}
          headlineFor={headlineFor}
        />
      </Suspense>
    </main>
  );
}

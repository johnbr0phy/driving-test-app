import type { Metadata } from "next";
import { Suspense } from "react";
import { SITE_URL } from "@/lib/siteUrl";
import { cookies, headers } from "next/headers";
import { GiftForm } from "@/components/gift/GiftForm";
import { isRegion, REGION_COOKIE, regionFromCountry, type Region } from "@/lib/region";
import { GIFT_OCCASIONS, giftOccasion, nextOccasionDate, occasionWording, upcomingOccasion } from "@/lib/giftOccasions";

// /gift: buy Tigertest Premium for someone else (lib/gift.ts), for any
// occasion (lib/giftOccasions.ts). ?occasion=diwali (the campaign emails)
// picks one; otherwise the visitor's country's next gift season within 45
// days is suggested, with its day preset.

const title = "Give Tigertest Premium as a Gift";

const description =
  "Give someone Tigertest Premium: extra practice tests, training sets and full stats on over 600 exams. One-time, no subscription. Pick a day and we'll email it to them.";

// The share card follows ?occasion= (app/og/gift), so a holiday link shows the holiday tiger.
export async function generateMetadata({ searchParams }: { searchParams: Promise<{ occasion?: string }> }): Promise<Metadata> {
  const occasion = giftOccasion((await searchParams).occasion);
  const image = `/og/gift?${new URLSearchParams({ ...(occasion ? { occasion: occasion.id } : {}), v: "gift-card-1" })}`;
  const images = [{ url: image, width: 1200, height: 630, alt: "Give Tigertest Premium as a gift" }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `${SITE_URL}/gift` },
    openGraph: { title, description, url: `${SITE_URL}/gift`, siteName: "Tigertest", type: "website", images },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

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
  const headlineFor = suggestion ? occasionWording(suggestion.occasion).forLabel : null;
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

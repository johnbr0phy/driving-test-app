import type { Metadata } from "next";
import { Suspense } from "react";
import { SITE_URL } from "@/lib/siteUrl";
import { shareImageUrl } from "@/lib/shareImageUrl";
import { GiftForm } from "@/components/gift/GiftForm";

// /gift: buy Tigertest Premium for someone else (lib/gift.ts).

const title = "Give Tigertest Premium as a Gift";
const description =
  "Give someone Tigertest Premium: extra practice tests, training sets and full stats on the DMV permit test and hundreds of other exams. One-time, no subscription. Pick a day and we'll email it to them.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${SITE_URL}/gift` },
  openGraph: { title, description, url: `${SITE_URL}/gift`, siteName: "Tigertest", type: "website", images: [{ url: shareImageUrl("home"), width: 1200, height: 630, alt: "Tigertest" }] },
};

export default function GiftPage() {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-8 sm:py-12">
      <Suspense>
        <GiftForm />
      </Suspense>
    </main>
  );
}

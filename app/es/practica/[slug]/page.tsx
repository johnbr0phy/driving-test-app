import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { SpanishLanding, spanishLandingInfo } from "@/components/v2/SpanishLanding";
import { isHeld } from "@/lib/indexHold";
import { shareImageUrl } from "@/lib/shareImageUrl";
import { EXAMS_V2 } from "@/lib/v2/registry";
import { installedSpanishV2Path, spanishV2Path, v2LandingAlternates } from "@/lib/v2/spanishLandings";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return EXAMS_V2.flatMap(exam => {
    const path = installedSpanishV2Path(exam);
    return path ? [{ slug: path.slice("/es/practica/".length) }] : [];
  });
}

function resolve(slug: string) {
  const exam = EXAMS_V2.find(e => installedSpanishV2Path(e) === "/es/practica/" + slug);
  if (!exam) notFound();
  return exam;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const exam = resolve((await params).slug);
  if (!spanishV2Path(exam)) return { robots: { index: false, follow: true } };
  const { title, description, url, path } = spanishLandingInfo(exam);
  const image = shareImageUrl(exam.id, "es");
  return {
    title,
    description,
    alternates: { canonical: url, languages: v2LandingAlternates(exam) },
    ...(isHeld(path) ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      type: "website", siteName: "Tigertest", title, description, url, locale: "es_US",
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function Page({ params }: Props) {
  const exam = resolve((await params).slug);
  // Hidden for repair (lib/hiddenSpanish.json): a temporary redirect (307), so the URL can come back.
  if (!spanishV2Path(exam)) redirect(exam.landingPath);
  return <SpanishLanding original={exam} />;
}

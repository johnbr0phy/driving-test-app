import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SpanishLanding, spanishLandingInfo } from "@/components/v2/SpanishLanding";
import { isHeld } from "@/lib/indexHold";
import { shareImageUrl } from "@/lib/shareImageUrl";
import { EXAMS_V2 } from "@/lib/v2/registry";
import { spanishV2Exam, spanishV2Path, v2LandingAlternates } from "@/lib/v2/spanishLandings";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return EXAMS_V2.flatMap(exam => {
    const path = spanishV2Path(exam);
    return path ? [{ slug: path.slice("/es/practica/".length) }] : [];
  });
}

function resolve(slug: string) {
  const exam = spanishV2Exam("/es/practica/" + slug);
  if (!exam) notFound();
  return exam;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const exam = resolve((await params).slug);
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
  return <SpanishLanding original={exam} />;
}

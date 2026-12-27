import "@/lib/banks/cam1";
import type { Metadata } from "next";
import content from "@/lib/landings/cam1.ar.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("cam1", "ar", c);

export default function Page() {
  return <TranslatedExamLanding examId="cam1" lang="ar" content={c} samples="guest" />;
}

import "@/lib/banks/camb";
import type { Metadata } from "next";
import content from "@/lib/landings/camb.ar.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("camb", "ar", c);

export default function Page() {
  return <TranslatedExamLanding examId="camb" lang="ar" content={c} samples="guest" />;
}

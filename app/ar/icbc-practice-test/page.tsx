import "@/lib/banks/cabc";
import type { Metadata } from "next";
import content from "@/lib/landings/cabc.ar.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("cabc", "ar", c);

export default function Page() {
  return <TranslatedExamLanding examId="cabc" lang="ar" content={c} samples="guest" />;
}

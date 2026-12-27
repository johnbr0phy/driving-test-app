import "@/lib/banks/nyctlc";
import type { Metadata } from "next";
import content from "@/lib/landings/nyctlc.ar.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("nyctlc", "ar", c);

export default function Page() {
  return <TranslatedExamLanding examId="nyctlc" lang="ar" content={c} samples="guest" />;
}

import "@/lib/banks/caab";
import type { Metadata } from "next";
import content from "@/lib/landings/caab.ar.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("caab", "ar", c);

export default function Page() {
  return <TranslatedExamLanding examId="caab" lang="ar" content={c} samples="guest" />;
}

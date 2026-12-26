import "@/lib/banks/nlvca";
import type { Metadata } from "next";
import content from "@/lib/landings/nlvca.ar.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("nlvca", "ar", c);

export default function Page() {
  return <TranslatedExamLanding examId="nlvca" lang="ar" content={c} samples="guest" />;
}

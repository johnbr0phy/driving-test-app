import "@/lib/banks/aumotonsw";
import type { Metadata } from "next";
import content from "@/lib/landings/aumotonsw.ar.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("aumotonsw", "ar", c);

export default function Page() {
  return <TranslatedExamLanding examId="aumotonsw" lang="ar" content={c} samples="guest" />;
}

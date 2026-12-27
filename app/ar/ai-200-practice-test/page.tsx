import "@/lib/banks/ai200";
import type { Metadata } from "next";
import content from "@/lib/landings/ai200.ar.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("ai200", "ar", c);

export default function Page() {
  return <TranslatedExamLanding examId="ai200" lang="ar" content={c} samples="guest" />;
}

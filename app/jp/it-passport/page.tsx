import "@/lib/banks/jpip";
import type { Metadata } from "next";
import content from "@/lib/landings/jpip.ja.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("jpip", "ja", c);

export default function Page() {
  return <TranslatedExamLanding examId="jpip" lang="ja" content={c} samples related />;
}

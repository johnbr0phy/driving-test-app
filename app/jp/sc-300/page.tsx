import "@/lib/banks/sc300";
import type { Metadata } from "next";
import content from "@/lib/landings/sc300.ja.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("sc300", "ja", c);

export default function Page() {
  return <TranslatedExamLanding examId="sc300" lang="ja" content={c} samples="guest" related />;
}

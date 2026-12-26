import "@/lib/banks/ccsp";
import type { Metadata } from "next";
import content from "@/lib/landings/ccsp.ja.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("ccsp", "ja", c);

export default function Page() {
  return <TranslatedExamLanding examId="ccsp" lang="ja" content={c} samples="guest" related />;
}

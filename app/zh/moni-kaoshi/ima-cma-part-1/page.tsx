import "@/lib/banks/imacma1";
import type { Metadata } from "next";
import content from "@/lib/landings/imacma1.zh.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("imacma1", "zh", c);

export default function Page() {
  return <TranslatedExamLanding examId="imacma1" lang="zh" content={c} samples="guest" related />;
}

import "@/lib/banks/cabc";
import type { Metadata } from "next";
import content from "@/lib/landings/cabc.zh.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("cabc", "zh", c);

export default function Page() {
  return <TranslatedExamLanding examId="cabc" lang="zh" content={c} samples="guest" related />;
}

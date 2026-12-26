import "@/lib/banks/sc300";
import type { Metadata } from "next";
import content from "@/lib/landings/sc300.zh.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("sc300", "zh", c);

export default function Page() {
  return <TranslatedExamLanding examId="sc300" lang="zh" content={c} samples="guest" related />;
}

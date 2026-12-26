import "@/lib/banks/awsdea";
import type { Metadata } from "next";
import content from "@/lib/landings/awsdea.zh.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("awsdea", "zh", c);

export default function Page() {
  return <TranslatedExamLanding examId="awsdea" lang="zh" content={c} samples="guest" related />;
}

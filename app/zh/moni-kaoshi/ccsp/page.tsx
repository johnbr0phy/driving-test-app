import "@/lib/banks/ccsp";
import type { Metadata } from "next";
import content from "@/lib/landings/ccsp.zh.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("ccsp", "zh", c);

export default function Page() {
  return <TranslatedExamLanding examId="ccsp" lang="zh" content={c} samples="guest" related />;
}

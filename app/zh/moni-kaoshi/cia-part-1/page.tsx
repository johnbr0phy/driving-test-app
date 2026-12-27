import "@/lib/banks/cia1";
import type { Metadata } from "next";
import content from "@/lib/landings/cia1.zh.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("cia1", "zh", c);

export default function Page() {
  return <TranslatedExamLanding examId="cia1" lang="zh" content={c} samples="guest" related />;
}

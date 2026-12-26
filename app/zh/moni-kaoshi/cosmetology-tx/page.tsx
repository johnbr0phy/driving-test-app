import "@/lib/banks/states/cosmetology-tx";
import type { Metadata } from "next";
import content from "@/lib/landings/cosmetology-tx.zh.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("cosmetology-tx", "zh", c);

export default function Page() {
  return <TranslatedExamLanding examId="cosmetology-tx" lang="zh" content={c} samples="guest" related />;
}

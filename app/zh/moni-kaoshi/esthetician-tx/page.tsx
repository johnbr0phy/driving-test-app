import "@/lib/banks/states/esthetician-tx";
import type { Metadata } from "next";
import content from "@/lib/landings/esthetician-tx.zh.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("esthetician-tx", "zh", c);

export default function Page() {
  return <TranslatedExamLanding examId="esthetician-tx" lang="zh" content={c} samples="guest" related />;
}

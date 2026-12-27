import "@/lib/banks/states/nailtech-tx";
import type { Metadata } from "next";
import content from "@/lib/landings/nailtech-tx.zh.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("nailtech-tx", "zh", c);

export default function Page() {
  return <TranslatedExamLanding examId="nailtech-tx" lang="zh" content={c} samples="guest" related />;
}

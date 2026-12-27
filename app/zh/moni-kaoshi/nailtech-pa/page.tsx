import "@/lib/banks/states/nailtech-pa";
import type { Metadata } from "next";
import content from "@/lib/landings/nailtech-pa.zh.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("nailtech-pa", "zh", c);

export default function Page() {
  return <TranslatedExamLanding examId="nailtech-pa" lang="zh" content={c} samples="guest" related />;
}

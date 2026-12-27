import "@/lib/banks/states/esthetician-ca";
import type { Metadata } from "next";
import content from "@/lib/landings/esthetician-ca.zh.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("esthetician-ca", "zh", c);

export default function Page() {
  return <TranslatedExamLanding examId="esthetician-ca" lang="zh" content={c} samples="guest" related />;
}

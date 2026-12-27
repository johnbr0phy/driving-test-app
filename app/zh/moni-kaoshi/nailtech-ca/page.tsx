import "@/lib/banks/states/nailtech-ca";
import type { Metadata } from "next";
import content from "@/lib/landings/nailtech-ca.zh.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("nailtech-ca", "zh", c);

export default function Page() {
  return <TranslatedExamLanding examId="nailtech-ca" lang="zh" content={c} samples="guest" related />;
}

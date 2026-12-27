import "@/lib/banks/states/nailtech-mi";
import type { Metadata } from "next";
import content from "@/lib/landings/nailtech-mi.zh.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("nailtech-mi", "zh", c);

export default function Page() {
  return <TranslatedExamLanding examId="nailtech-mi" lang="zh" content={c} samples="guest" related />;
}

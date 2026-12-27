import "@/lib/banks/states/esthetician-mi";
import type { Metadata } from "next";
import content from "@/lib/landings/esthetician-mi.zh.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("esthetician-mi", "zh", c);

export default function Page() {
  return <TranslatedExamLanding examId="esthetician-mi" lang="zh" content={c} samples="guest" related />;
}

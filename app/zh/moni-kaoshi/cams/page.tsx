import "@/lib/banks/cams";
import type { Metadata } from "next";
import content from "@/lib/landings/cams.zh.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("cams", "zh", c);

export default function Page() {
  return <TranslatedExamLanding examId="cams" lang="zh" content={c} samples="guest" related />;
}

import "@/lib/banks/calrbs";
import type { Metadata } from "next";
import content from "@/lib/landings/calrbs.zh.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("calrbs", "zh", c);

export default function Page() {
  return <TranslatedExamLanding examId="calrbs" lang="zh" content={c} samples="guest" related />;
}

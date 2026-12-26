import "@/lib/banks/auvic";
import type { Metadata } from "next";
import content from "@/lib/landings/auvic.zh.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("auvic", "zh", c);

export default function Page() {
  return <TranslatedExamLanding examId="auvic" lang="zh" content={c} samples="guest" related />;
}

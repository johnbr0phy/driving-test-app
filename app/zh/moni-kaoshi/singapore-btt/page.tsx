import "@/lib/banks/sgbtt";
import type { Metadata } from "next";
import content from "@/lib/landings/sgbtt.zh.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("sgbtt", "zh", c);

export default function Page() {
  return <TranslatedExamLanding examId="sgbtt" lang="zh" content={c} samples="guest" related />;
}

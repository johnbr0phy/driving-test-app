import "@/lib/banks/aunsw";
import type { Metadata } from "next";
import content from "@/lib/landings/aunsw.zh.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("aunsw", "zh", c);

export default function Page() {
  return <TranslatedExamLanding examId="aunsw" lang="zh" content={c} samples="guest" related />;
}

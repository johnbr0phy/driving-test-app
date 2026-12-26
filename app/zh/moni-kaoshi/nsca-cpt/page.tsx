import "@/lib/banks/nscacpt";
import type { Metadata } from "next";
import content from "@/lib/landings/nscacpt.zh.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("nscacpt", "zh", c);

export default function Page() {
  return <TranslatedExamLanding examId="nscacpt" lang="zh" content={c} samples="guest" related />;
}

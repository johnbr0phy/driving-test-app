import "@/lib/banks/md102";
import type { Metadata } from "next";
import content from "@/lib/landings/md102.zh.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("md102", "zh", c);

export default function Page() {
  return <TranslatedExamLanding examId="md102" lang="zh" content={c} samples="guest" related />;
}

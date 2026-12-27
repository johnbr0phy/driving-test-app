import "@/lib/banks/auhr";
import type { Metadata } from "next";
import content from "@/lib/landings/auhr.zh.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("auhr", "zh", c);

export default function Page() {
  return <TranslatedExamLanding examId="auhr" lang="zh" content={c} samples="guest" related />;
}

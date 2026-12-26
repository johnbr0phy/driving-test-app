import "@/lib/banks/states/nailtech-nv";
import type { Metadata } from "next";
import content from "@/lib/landings/nailtech-nv.zh.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("nailtech-nv", "zh", c);

export default function Page() {
  return <TranslatedExamLanding examId="nailtech-nv" lang="zh" content={c} samples="guest" related />;
}

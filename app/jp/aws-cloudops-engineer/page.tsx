import "@/lib/banks/awssoa";
import type { Metadata } from "next";
import content from "@/lib/landings/awssoa.ja.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("awssoa", "ja", c);

export default function Page() {
  return <TranslatedExamLanding examId="awssoa" lang="ja" content={c} samples="guest" related />;
}

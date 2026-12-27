import "@/lib/banks/awsdea";
import type { Metadata } from "next";
import content from "@/lib/landings/awsdea.ja.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("awsdea", "ja", c);

export default function Page() {
  return <TranslatedExamLanding examId="awsdea" lang="ja" content={c} samples="guest" related />;
}

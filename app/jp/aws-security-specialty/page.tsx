import "@/lib/banks/awsscs";
import type { Metadata } from "next";
import content from "@/lib/landings/awsscs.ja.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("awsscs", "ja", c);

export default function Page() {
  return <TranslatedExamLanding examId="awsscs" lang="ja" content={c} samples="guest" related />;
}

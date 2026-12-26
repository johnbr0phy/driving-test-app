import "@/lib/banks/awsdea";
import type { Metadata } from "next";
import content from "@/lib/landings/awsdea.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("awsdea", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="awsdea" lang="ko" content={c} samples="guest" related />;
}

import "@/lib/banks/awsscs";
import type { Metadata } from "next";
import content from "@/lib/landings/awsscs.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("awsscs", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="awsscs" lang="ko" content={c} samples="guest" related />;
}

import "@/lib/banks/awssoa";
import type { Metadata } from "next";
import content from "@/lib/landings/awssoa.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("awssoa", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="awssoa" lang="ko" content={c} samples="guest" related />;
}

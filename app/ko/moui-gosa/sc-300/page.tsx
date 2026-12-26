import "@/lib/banks/sc300";
import type { Metadata } from "next";
import content from "@/lib/landings/sc300.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("sc300", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="sc300" lang="ko" content={c} samples="guest" related />;
}

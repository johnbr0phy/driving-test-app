import "@/lib/banks/pl300";
import type { Metadata } from "next";
import content from "@/lib/landings/pl300.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("pl300", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="pl300" lang="ko" content={c} samples="guest" related />;
}

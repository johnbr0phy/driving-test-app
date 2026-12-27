import "@/lib/banks/states/cosmetology-ar";
import type { Metadata } from "next";
import content from "@/lib/landings/cosmetology-ar.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("cosmetology-ar", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="cosmetology-ar" lang="ko" content={c} samples="guest" related />;
}

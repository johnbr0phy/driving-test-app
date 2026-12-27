import "@/lib/banks/states/cosmetology-va";
import type { Metadata } from "next";
import content from "@/lib/landings/cosmetology-va.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("cosmetology-va", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="cosmetology-va" lang="ko" content={c} samples="guest" related />;
}

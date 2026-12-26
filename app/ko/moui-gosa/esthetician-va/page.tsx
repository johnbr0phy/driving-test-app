import "@/lib/banks/states/esthetician-va";
import type { Metadata } from "next";
import content from "@/lib/landings/esthetician-va.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("esthetician-va", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="esthetician-va" lang="ko" content={c} samples="guest" related />;
}

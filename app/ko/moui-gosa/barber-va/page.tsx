import "@/lib/banks/states/barber-va";
import type { Metadata } from "next";
import content from "@/lib/landings/barber-va.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("barber-va", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="barber-va" lang="ko" content={c} samples="guest" related />;
}

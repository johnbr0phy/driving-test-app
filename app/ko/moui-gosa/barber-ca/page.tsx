import "@/lib/banks/states/barber-ca";
import type { Metadata } from "next";
import content from "@/lib/landings/barber-ca.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("barber-ca", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="barber-ca" lang="ko" content={c} samples="guest" related />;
}

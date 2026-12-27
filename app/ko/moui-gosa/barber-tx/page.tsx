import "@/lib/banks/states/barber-tx";
import type { Metadata } from "next";
import content from "@/lib/landings/barber-tx.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("barber-tx", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="barber-tx" lang="ko" content={c} samples="guest" related />;
}

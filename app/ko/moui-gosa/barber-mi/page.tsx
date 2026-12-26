import "@/lib/banks/states/barber-mi";
import type { Metadata } from "next";
import content from "@/lib/landings/barber-mi.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("barber-mi", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="barber-mi" lang="ko" content={c} samples="guest" related />;
}

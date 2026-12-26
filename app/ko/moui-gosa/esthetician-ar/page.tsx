import "@/lib/banks/states/esthetician-ar";
import type { Metadata } from "next";
import content from "@/lib/landings/esthetician-ar.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("esthetician-ar", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="esthetician-ar" lang="ko" content={c} samples="guest" related />;
}

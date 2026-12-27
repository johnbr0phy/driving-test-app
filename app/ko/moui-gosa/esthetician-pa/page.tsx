import "@/lib/banks/states/esthetician-pa";
import type { Metadata } from "next";
import content from "@/lib/landings/esthetician-pa.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("esthetician-pa", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="esthetician-pa" lang="ko" content={c} samples="guest" related />;
}

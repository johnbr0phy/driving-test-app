import "@/lib/banks/states/esthetician-tx";
import type { Metadata } from "next";
import content from "@/lib/landings/esthetician-tx.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("esthetician-tx", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="esthetician-tx" lang="ko" content={c} samples="guest" related />;
}

import "@/lib/banks/states/nailtech-tx";
import type { Metadata } from "next";
import content from "@/lib/landings/nailtech-tx.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("nailtech-tx", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="nailtech-tx" lang="ko" content={c} samples="guest" related />;
}

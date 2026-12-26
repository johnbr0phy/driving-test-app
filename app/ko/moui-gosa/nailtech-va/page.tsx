import "@/lib/banks/states/nailtech-va";
import type { Metadata } from "next";
import content from "@/lib/landings/nailtech-va.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("nailtech-va", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="nailtech-va" lang="ko" content={c} samples="guest" related />;
}

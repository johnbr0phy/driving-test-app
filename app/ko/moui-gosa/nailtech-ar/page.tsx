import "@/lib/banks/states/nailtech-ar";
import type { Metadata } from "next";
import content from "@/lib/landings/nailtech-ar.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("nailtech-ar", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="nailtech-ar" lang="ko" content={c} samples="guest" related />;
}

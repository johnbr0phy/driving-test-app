import "@/lib/banks/states/nailtech-pa";
import type { Metadata } from "next";
import content from "@/lib/landings/nailtech-pa.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("nailtech-pa", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="nailtech-pa" lang="ko" content={c} samples="guest" related />;
}

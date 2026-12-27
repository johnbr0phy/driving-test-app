import "@/lib/banks/states/nailtech-ca";
import type { Metadata } from "next";
import content from "@/lib/landings/nailtech-ca.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("nailtech-ca", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="nailtech-ca" lang="ko" content={c} samples="guest" related />;
}

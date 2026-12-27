import "@/lib/banks/states/nailtech-mi";
import type { Metadata } from "next";
import content from "@/lib/landings/nailtech-mi.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("nailtech-mi", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="nailtech-mi" lang="ko" content={c} samples="guest" related />;
}

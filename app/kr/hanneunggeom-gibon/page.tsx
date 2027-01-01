import "@/lib/banks/krhist";
import type { Metadata } from "next";
import content from "@/lib/landings/krhist.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("krhist", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="krhist" lang="ko" content={c} samples related />;
}

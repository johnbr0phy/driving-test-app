import "@/lib/banks/krdrive";
import type { Metadata } from "next";
import content from "@/lib/landings/krdrive.ko.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("krdrive", "ko", c);

export default function Page() {
  return <TranslatedExamLanding examId="krdrive" lang="ko" content={c} samples related />;
}

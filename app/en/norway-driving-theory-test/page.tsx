import "@/lib/banks/nocarb";
import type { Metadata } from "next";
import content from "@/lib/landings/nocarb.en.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("nocarb", "en", c);

export default function Page() {
  return <TranslatedExamLanding examId="nocarb" lang="en" content={c} samples related />;
}

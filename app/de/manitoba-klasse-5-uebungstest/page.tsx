import "@/lib/banks/camb";
import type { Metadata } from "next";
import content from "@/lib/landings/camb.de.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("camb", "de", c);

export default function Page() {
  return <TranslatedExamLanding examId="camb" lang="de" content={c} samples="guest" related />;
}

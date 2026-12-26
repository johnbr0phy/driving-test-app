import "@/lib/banks/dkteori";
import type { Metadata } from "next";
import content from "@/lib/landings/dkteori.de.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("dkteori", "de", c);

export default function Page() {
  return <TranslatedExamLanding examId="dkteori" lang="de" content={c} samples="guest" related />;
}

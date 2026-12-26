import "@/lib/banks/dktruck";
import type { Metadata } from "next";
import content from "@/lib/landings/dktruck.de.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("dktruck", "de", c);

export default function Page() {
  return <TranslatedExamLanding examId="dktruck" lang="de" content={c} samples="guest" related />;
}

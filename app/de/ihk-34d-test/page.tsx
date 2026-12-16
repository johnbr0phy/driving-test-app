import "@/lib/banks/de34d";
import type { Metadata } from "next";
import content from "@/lib/landings/de34d.de.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("de34d", "de", c);

export default function Page() {
  return <TranslatedExamLanding examId="de34d" lang="de" content={c} samples related />;
}

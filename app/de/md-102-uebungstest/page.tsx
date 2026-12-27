import "@/lib/banks/md102";
import type { Metadata } from "next";
import content from "@/lib/landings/md102.de.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("md102", "de", c);

export default function Page() {
  return <TranslatedExamLanding examId="md102" lang="de" content={c} samples="guest" related />;
}

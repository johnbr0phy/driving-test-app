import "@/lib/banks/dkmoto";
import type { Metadata } from "next";
import content from "@/lib/landings/dkmoto.de.json";
import { TranslatedExamLanding, translatedLandingMetadata, type TranslatedLandingContent } from "@/components/exam/TranslatedExamLanding";

const c = content as TranslatedLandingContent;

export const metadata: Metadata = translatedLandingMetadata("dkmoto", "de", c);

export default function Page() {
  return <TranslatedExamLanding examId="dkmoto" lang="de" content={c} samples="guest" related />;
}

import "@/lib/banks/sc300";
import content from "@/lib/landings/sc300.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("sc300", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="sc300" lang="es" content={content} samples />;
}

import "@/lib/banks/epa608";
import content from "@/lib/landings/epa608.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("epa608", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="epa608" lang="es" content={content} samples />;
}

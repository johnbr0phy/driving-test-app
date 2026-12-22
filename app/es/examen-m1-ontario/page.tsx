import "@/lib/banks/cam1";
import content from "@/lib/landings/cam1.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("cam1", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="cam1" lang="es" content={content} samples />;
}

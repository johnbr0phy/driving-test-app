import "@/lib/banks/flcam";
import content from "@/lib/landings/flcam.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("flcam", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="flcam" lang="es" content={content} samples />;
}

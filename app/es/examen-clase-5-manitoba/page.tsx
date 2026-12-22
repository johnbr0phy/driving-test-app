import "@/lib/banks/camb";
import content from "@/lib/landings/camb.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("camb", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="camb" lang="es" content={content} samples />;
}

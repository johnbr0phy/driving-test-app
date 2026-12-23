import "@/lib/banks/aseg1";
import content from "@/lib/landings/aseg1.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("aseg1", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="aseg1" lang="es" content={content} samples />;
}

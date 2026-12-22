import "@/lib/banks/pl300";
import content from "@/lib/landings/pl300.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("pl300", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="pl300" lang="es" content={content} samples />;
}

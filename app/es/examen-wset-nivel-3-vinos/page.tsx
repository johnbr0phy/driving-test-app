import "@/lib/banks/wset3";
import content from "@/lib/landings/wset3.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("wset3", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="wset3" lang="es" content={content} samples />;
}

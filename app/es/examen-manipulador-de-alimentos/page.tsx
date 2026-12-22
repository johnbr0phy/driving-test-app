import "@/lib/banks/foodhandler";
import content from "@/lib/landings/foodhandler.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("foodhandler", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="foodhandler" lang="es" content={content} samples />;
}

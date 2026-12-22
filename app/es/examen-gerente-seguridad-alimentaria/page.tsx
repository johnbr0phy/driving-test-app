import "@/lib/banks/foodmgr";
import content from "@/lib/landings/foodmgr.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("foodmgr", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="foodmgr" lang="es" content={content} samples />;
}

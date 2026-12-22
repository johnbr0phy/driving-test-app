import "@/lib/banks/nycfood";
import content from "@/lib/landings/nycfood.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("nycfood", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="nycfood" lang="es" content={content} samples />;
}

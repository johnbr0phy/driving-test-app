import "@/lib/banks/danbrhs";
import content from "@/lib/landings/danbrhs.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("danbrhs", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="danbrhs" lang="es" content={content} samples />;
}

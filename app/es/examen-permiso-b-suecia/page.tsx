import "@/lib/banks/setrafik";
import content from "@/lib/landings/setrafik.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("setrafik", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="setrafik" lang="es" content={content} samples />;
}

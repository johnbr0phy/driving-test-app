import "@/lib/banks/danbice";
import content from "@/lib/landings/danbice.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("danbice", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="danbice" lang="es" content={content} samples />;
}

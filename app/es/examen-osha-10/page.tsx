import "@/lib/banks/osha";
import content from "@/lib/landings/osha.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("osha", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="osha" lang="es" content={content} samples />;
}

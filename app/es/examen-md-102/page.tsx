import "@/lib/banks/md102";
import content from "@/lib/landings/md102.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("md102", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="md102" lang="es" content={content} samples />;
}

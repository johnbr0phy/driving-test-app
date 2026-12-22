import "@/lib/banks/demotorrad";
import content from "@/lib/landings/demotorrad.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("demotorrad", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="demotorrad" lang="es" content={content} samples />;
}

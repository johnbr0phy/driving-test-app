import "@/lib/banks/auhr";
import content from "@/lib/landings/auhr.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("auhr", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="auhr" lang="es" content={content} samples />;
}

import "@/lib/banks/cdlx";
import content from "@/lib/landings/cdlx.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("cdlx", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="cdlx" lang="es" content={content} samples />;
}

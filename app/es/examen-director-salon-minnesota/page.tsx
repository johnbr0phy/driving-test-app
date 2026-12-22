import "@/lib/banks/mnsalonmgr";
import content from "@/lib/landings/mnsalonmgr.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("mnsalonmgr", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="mnsalonmgr" lang="es" content={content} samples />;
}

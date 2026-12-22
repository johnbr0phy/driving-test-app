import "@/lib/banks/mnschoolmgr";
import content from "@/lib/landings/mnschoolmgr.es.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("mnschoolmgr", "es", content);

export default function Page() {
  return <TranslatedExamLanding examId="mnschoolmgr" lang="es" content={content} samples />;
}

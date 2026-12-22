import "@/lib/banks/foodhandler";
import content from "@/lib/landings/foodhandler.vi.json";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";

export const metadata = translatedLandingMetadata("foodhandler", "vi", content);

export default function Page() {
  return <TranslatedExamLanding examId="foodhandler" lang="vi" content={content} samples />;
}

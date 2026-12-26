import { PracticeReview } from "@/components/exam/PracticeReview";
import type { Metadata } from "next";
import { ExamLandingCTA, tryRichNodes } from "@/components/exam/ExamLandingHero";
import { ExamLandingHeroClient } from "@/components/exam/ExamLandingHeroClient";
import { LandingLanguageLink } from "@/components/v2/LandingLanguageLink";
import { SampleCardsV2 } from "@/components/v2/SampleQuestionsV2";
import { getTigerAsset } from "@/lib/tigerAssets";
import { getExamV2, v2Routes } from "@/lib/v2/registry";
import { translatedLandingQuestions } from "@/lib/v2/spanishLandingQuestions";

const title = "CISSP Übungstest auf Deutsch 2027";
const description = "Übe für die CISSP-Prüfung auf Deutsch mit 224 Fragen nach dem Prüfungsplan vom April 2024. Ab 15. April 2027 gilt ein neuer Plan.";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "de_DE" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default async function CISSPGermanLanding() {
  const { exam, first, sample } = await translatedLandingQuestions(getExamV2("cissp"), "de");
  const dashboardHref = v2Routes(exam).dashboard + "?lang=de";
  return (
    <div data-theme={exam.id} className="flex-1 bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-50">
      <div className="bg-gradient-to-b from-brand-light to-white dark:to-transparent">
        <LandingLanguageLink examId="cissp" lang="de" />
        <div className="mx-auto max-w-4xl px-6 py-12 text-center md:py-20">
          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">{exam.name} 2027</h1>
          <PracticeReview examId={exam.id} lang="de" />
          <ExamLandingHeroClient lang="de" dashboardHref={dashboardHref} shortName="CISSP"
            subtitle={description}
            shots={{ mobile: "/landing/cissp-mobile.png", desktop: "/landing/cissp-desktop.png" }}
            tryQuestion={first} tryRich={tryRichNodes(first)}
            first={{ mascot: getTigerAsset(exam.id, 3), topic: exam.domainLabels[first.category], facts: "#exam-facts" }}
          />
        </div>
      </div>
      <section id="exam-facts" className="mx-auto max-w-3xl space-y-4 px-6 pb-12 leading-relaxed">
        <h2 className="text-2xl font-bold">Welcher Prüfungsplan gilt für deinen Termin?</h2>
        <p>Die Gewichtung der acht Themengebiete folgt dem <a className="underline" href="https://www.isc2.org/certifications/cissp/cissp-certification-exam-outline">CISSP-Prüfungsplan vom 15. April 2024</a>. ISC2 bietet die Prüfung auf Deutsch an.</p>
        <p>Ab dem 15. April 2027 ändert ISC2 die Inhalte und die Gewichtung einzelner Gebiete. Wenn du ab diesem Datum antrittst, beachte die <a className="underline" href="https://www.isc2.org/insights/2026/11/cissp-exam-outline-update">Änderungen bei ISC2</a>. Die Übungstests bilden diese Änderungen noch nicht ab.</p>
        <h2 className="text-2xl font-bold">Wie läuft der Übungstest ab?</h2>
        <p>Du beantwortest 100 Fragen in 120 Minuten. Nach jeder Antwort gehst du zur nächsten Frage weiter und kannst nicht zurückspringen. Die Aufgaben stehen vorab fest. Bei der offiziellen Prüfung passt sich die Auswahl der Fragen an deine Antworten an.</p>
        <p>Der erste Test ist kostenlos. Für den zweiten brauchst du Premium. Achte bei Fallfragen darauf, ob die beste Maßnahme oder der erste Schritt gefragt ist.</p>
        <p>{exam.copy.scoreNote}</p>
        <p className="text-sm">{exam.copy.sourceLine}</p>
      </section>
      <section className="mx-auto max-w-3xl px-6 pb-12">
        <h2 className="mb-6 text-2xl font-bold">Beispielfragen mit Erklärungen</h2>
        <SampleCardsV2 examId={exam.id} sample={sample} answerLabel="Antwort" />
      </section>
      <div className="pb-16 text-center"><ExamLandingCTA lang="de" dashboardHref={dashboardHref} /></div>
    </div>
  );
}

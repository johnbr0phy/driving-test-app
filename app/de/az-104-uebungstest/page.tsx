import { PracticeReview } from "@/components/exam/PracticeReview";
import type { Metadata } from "next";
import { ExamLandingCTA, tryRichNodes } from "@/components/exam/ExamLandingHero";
import { ExamLandingHeroClient } from "@/components/exam/ExamLandingHeroClient";
import { LandingLanguageLink } from "@/components/v2/LandingLanguageLink";
import { SampleCardsV2 } from "@/components/v2/SampleQuestionsV2";
import { getTigerAsset } from "@/lib/tigerAssets";
import { getExamV2, v2Routes } from "@/lib/v2/registry";
import { translatedLandingQuestions } from "@/lib/v2/spanishLandingQuestions";

const title = "Microsoft AZ-104 Übungstest auf Deutsch 2027";
const description = "Übe für AZ-104 auf Deutsch. Die Fragen behandeln Azure-Verwaltung, Speicher, virtuelle Computer, Netzwerke und Überwachung. Kostenlos starten, ohne Anmeldung.";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "de_DE" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default async function AZ104GermanLanding() {
  const { exam, first, sample } = await translatedLandingQuestions(getExamV2("az104"), "de");
  const dashboardHref = v2Routes(exam).dashboard + "?lang=de";
  return (
    <div data-theme={exam.id} className="flex-1 bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-50">
      <div className="bg-gradient-to-b from-brand-light to-white dark:to-transparent">
        <LandingLanguageLink examId="az104" lang="de" />
        <div className="mx-auto max-w-4xl px-6 py-12 text-center md:py-20">
          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">{exam.name} 2027</h1>
          <PracticeReview examId={exam.id} lang="de" />
          <ExamLandingHeroClient lang="de" dashboardHref={dashboardHref} shortName="AZ-104"
            subtitle="Übe für AZ-104 auf Deutsch. Die Fragen behandeln Azure-Verwaltung, Speicher, virtuelle Computer, Netzwerke und Überwachung. Kostenlos starten, ohne Anmeldung."
            shots={{ mobile: "/landing/az104-mobile.png", desktop: "/landing/az104-desktop.png" }}
            tryQuestion={first} tryRich={tryRichNodes(first)}
            first={{ mascot: getTigerAsset(exam.id, 3), topic: exam.domainLabels[first.category], facts: "#exam-facts" }}
          />
        </div>
      </div>
      <section id="exam-facts" className="mx-auto max-w-3xl space-y-4 px-6 pb-12 leading-relaxed">
        <h2 className="text-2xl font-bold">Welche Azure-Rolle passt zur Aufgabe?</h2>
        <p>Prüfe, welche Aktion erlaubt sein muss und auf welche Ressourcen sie sich beschränkt. Unterscheide die Verwaltung eines Speicherkontos vom Zugriff auf die darin gespeicherten Daten.</p>
        <p>In jedem Übungstest hast du 100 Minuten für 50 Fragen. Der erste Test ist kostenlos. Für den zweiten Test brauchst du Premium.</p>
        <p>{exam.copy.scoreNote}</p>
        <p>Microsoft bietet AZ-104 auf Deutsch an. Prüfe die Sprache bei der <a className="underline" href="https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/">Anmeldung bei Microsoft</a>. Die Spracheinstellung in Tigertest hat darauf keinen Einfluss.</p>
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

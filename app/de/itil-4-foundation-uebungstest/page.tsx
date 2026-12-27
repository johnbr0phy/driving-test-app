import { PracticeReview } from "@/components/exam/PracticeReview";
import type { Metadata } from "next";
import { ExamLandingCTA, tryRichNodes } from "@/components/exam/ExamLandingHero";
import { ExamLandingHeroClient } from "@/components/exam/ExamLandingHeroClient";
import { LandingLanguageLink } from "@/components/v2/LandingLanguageLink";
import { SampleCardsV2 } from "@/components/v2/SampleQuestionsV2";
import { getTigerAsset } from "@/lib/tigerAssets";
import { getExamV2, v2Routes } from "@/lib/v2/registry";
import { translatedLandingQuestions } from "@/lib/v2/spanishLandingQuestions";

const title = "ITIL 4 Foundation Übungstest auf Deutsch 2027";
const description = "Übe für ITIL 4 Foundation auf Deutsch. Die Fragen behandeln Service Management, das Servicewertsystem und die ITIL-Praktiken. Kostenlos starten, ohne Anmeldung.";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "de_DE" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default async function ITILGermanLanding() {
  const { exam, first, sample } = await translatedLandingQuestions(getExamV2("itil"), "de");
  const dashboardHref = v2Routes(exam).dashboard + "?lang=de";
  return (
    <div data-theme={exam.id} className="flex-1 bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-50">
      <div className="bg-gradient-to-b from-brand-light to-white dark:to-transparent">
        <LandingLanguageLink examId="itil" lang="de" />
        <div className="mx-auto max-w-4xl px-6 py-12 text-center md:py-20">
          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">{exam.name} 2027</h1>
          <PracticeReview examId={exam.id} lang="de" />
          <ExamLandingHeroClient lang="de" dashboardHref={dashboardHref} shortName="ITIL 4 Foundation"
            subtitle="Übe für ITIL 4 Foundation auf Deutsch. Die Fragen behandeln Service Management, das Servicewertsystem und die ITIL-Praktiken. Kostenlos starten, ohne Anmeldung."
            shots={{ mobile: "/landing/itil-mobile.png", desktop: "/landing/itil-desktop.png" }}
            tryQuestion={first} tryRich={tryRichNodes(first)}
            first={{ mascot: getTigerAsset(exam.id, 3), topic: exam.domainLabels[first.category], facts: "#exam-facts" }}
          />
        </div>
      </div>
      <section id="exam-facts" className="mx-auto max-w-3xl space-y-4 px-6 pb-12 leading-relaxed">
        <h2 className="text-2xl font-bold">Wie übst du für die ITIL 4 Foundation-Prüfung?</h2>
        <p>Achte auf das Ziel der jeweiligen Maßnahme. Soll ein unterbrochener Service schnell wieder funktionieren oder soll die Ursache der Störung untersucht werden?</p>
        <p>Jeder Übungstest umfasst 40 Fragen in 60 Minuten. Der erste Test ist kostenlos. Für den zweiten Test brauchst du Premium.</p>
        <p>{exam.copy.scoreNote}</p>
        <p>Der Prüfungsanbieter <a className="underline" href="https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-4-foundation-2565">PeopleCert</a> bietet die ITIL 4 Foundation-Prüfung auf Deutsch an. Diese Aufgaben beziehen sich ausschließlich auf ITIL 4. Laut <a className="underline" href="https://www.peoplecert.org/help-and-support/faq-itil">PeopleCert</a> sollen die ITIL-4-Module zum 31. Dezember 2027 auslaufen. Prüfe vor der Buchung, ob du dich für ITIL 4 oder Version 5 anmeldest.</p>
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

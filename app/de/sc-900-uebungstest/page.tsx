import { PracticeReview } from "@/components/exam/PracticeReview";
import type { Metadata } from "next";
import { ExamLandingCTA, tryRichNodes } from "@/components/exam/ExamLandingHero";
import { ExamLandingHeroClient } from "@/components/exam/ExamLandingHeroClient";
import { LandingLanguageLink } from "@/components/v2/LandingLanguageLink";
import { SampleCardsV2 } from "@/components/v2/SampleQuestionsV2";
import { getTigerAsset } from "@/lib/tigerAssets";
import { getExamV2, v2Routes } from "@/lib/v2/registry";
import { translatedLandingQuestions } from "@/lib/v2/spanishLandingQuestions";

const title = "Microsoft SC-900 Übungstest auf Deutsch 2027";
const description = "Übe für SC-900 auf Deutsch. Die Fragen behandeln Sicherheit, Compliance und Identitäten in der Microsoft Cloud. Kostenlos starten, ohne Anmeldung.";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "de_DE" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default async function SC900GermanLanding() {
  const { exam, first, sample } = await translatedLandingQuestions(getExamV2("sc900"), "de");
  const dashboardHref = v2Routes(exam).dashboard + "?lang=de";
  return (
    <div data-theme={exam.id} className="flex-1 bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-50">
      <div className="bg-gradient-to-b from-brand-light to-white dark:to-transparent">
        <LandingLanguageLink examId="sc900" lang="de" />
        <div className="mx-auto max-w-4xl px-6 py-12 text-center md:py-20">
          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">{exam.name} 2027</h1>
          <PracticeReview examId={exam.id} lang="de" />
          <ExamLandingHeroClient lang="de" dashboardHref={dashboardHref} shortName="SC-900"
            subtitle="Übe für SC-900 auf Deutsch. Die Fragen behandeln Sicherheit, Compliance und Identitäten in der Microsoft Cloud. Kostenlos starten, ohne Anmeldung."
            shots={{ mobile: "/landing/sc900-mobile.png", desktop: "/landing/sc900-desktop.png" }}
            tryQuestion={first} tryRich={tryRichNodes(first)}
            first={{ mascot: getTigerAsset(exam.id, 3), topic: exam.domainLabels[first.category], facts: "#exam-facts" }}
          />
        </div>
      </div>
      <section id="exam-facts" className="mx-auto max-w-3xl space-y-4 px-6 pb-12 leading-relaxed">
        <h2 className="text-2xl font-bold">Welche Rolle ist für eine Aufgabe zuständig?</h2>
        <p>Prüfe zuerst, worauf sich der Zugriff bezieht. Für Benutzer im Verzeichnis kommen Microsoft Entra-Rollen infrage. Geht es um virtuelle Computer in einem Abonnement, prüfe die Azure-Rollen.</p>
        <p>In jedem Übungstest hast du 45 Minuten für 50 Fragen. Der erste Test ist kostenlos. Für den zweiten Test brauchst du Premium.</p>
        <p>{exam.copy.scoreNote}</p>
        <p>Microsoft bietet SC-900 auf Deutsch an. Wähle die Prüfungssprache bei der <a className="underline" href="https://learn.microsoft.com/en-us/credentials/certifications/security-compliance-and-identity-fundamentals/">Anmeldung bei Microsoft</a> aus. Die Spracheinstellung in Tigertest hat darauf keinen Einfluss.</p>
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

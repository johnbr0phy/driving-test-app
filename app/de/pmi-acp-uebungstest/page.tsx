import { PracticeReview } from "@/components/exam/PracticeReview";
import type { Metadata } from "next";
import { ExamLandingCTA, tryRichNodes } from "@/components/exam/ExamLandingHero";
import { ExamLandingHeroClient } from "@/components/exam/ExamLandingHeroClient";
import { LandingLanguageLink } from "@/components/v2/LandingLanguageLink";
import { SampleCardsV2 } from "@/components/v2/SampleQuestionsV2";
import { getTigerAsset } from "@/lib/tigerAssets";
import { getExamV2, v2Routes } from "@/lib/v2/registry";
import { translatedLandingQuestions } from "@/lib/v2/spanishLandingQuestions";

const title = "PMI-ACP Übungstest auf Deutsch 2027";
const description = "Übe für PMI-ACP auf Deutsch. Die Fragen behandeln agile Denkweisen, Führung, Produkt und Lieferung. Kostenlos starten, ohne Anmeldung.";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "de_DE" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default async function PMIACPGermanLanding() {
  const { exam, first, sample } = await translatedLandingQuestions(getExamV2("pmiacp"), "de");
  const dashboardHref = v2Routes(exam).dashboard + "?lang=de";
  return (
    <div data-theme={exam.id} className="flex-1 bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-50">
      <div className="bg-gradient-to-b from-brand-light to-white dark:to-transparent">
        <LandingLanguageLink examId="pmiacp" lang="de" />
        <div className="mx-auto max-w-4xl px-6 py-12 text-center md:py-20">
          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">{exam.name} 2027</h1>
          <PracticeReview examId={exam.id} lang="de" />
          <ExamLandingHeroClient lang="de" dashboardHref={dashboardHref} shortName="PMI-ACP"
            subtitle="Übe für PMI-ACP auf Deutsch. Die Fragen behandeln agile Denkweisen, Führung, Produkt und Lieferung. Kostenlos starten, ohne Anmeldung."
            shots={{ mobile: "/landing/pmiacp-mobile.png", desktop: "/landing/pmiacp-desktop.png" }}
            tryQuestion={first} tryRich={tryRichNodes(first)}
            first={{ mascot: getTigerAsset(exam.id, 3), topic: exam.domainLabels[first.category], facts: "#exam-facts" }}
          />
        </div>
      </div>
      <section id="exam-facts" className="mx-auto max-w-3xl space-y-4 px-6 pb-12 leading-relaxed">
        <h2 className="text-2xl font-bold">Wie übst du für die PMI-ACP-Prüfung?</h2>
        <p>Achte darauf, was das Team bereits über das Problem weiß. Braucht es zuerst Rückmeldungen von Kunden oder kann es die nächste Verbesserung schon ausprobieren?</p>
        <p>Jeder Übungstest umfasst 60 Fragen in 90 Minuten. Das entspricht der halben Prüfung im Originaltempo. Der erste Test ist kostenlos. Für den zweiten Test brauchst du Premium.</p>
        <p>{exam.copy.scoreNote}</p>
        <p>Der Prüfungsanbieter <a className="underline" href="https://www.pmi.org/certifications/Agile-acp">PMI</a> bietet die PMI-ACP-Prüfung auf Deutsch an. Prüfe die Sprache bei der Anmeldung.</p>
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

"use client";

import { useTranslation } from "@/contexts/LanguageContext";
import { quizCreate } from "@/i18n/quizCreate";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, ChevronDown, Library, Lock } from "lucide-react";
import { CopyUrl } from "@/components/connect/CopyUrl";
import { ClaudeLogo, OpenAILogo } from "@/components/connect/AssistantLogos";
import { CreateYourQuizzes } from "@/components/quiz/create/CreateYourQuizzes";
import CreateQuizDemo from "@/components/stageshow/demos/CreateQuizDemo";
import { SITE_URL } from "@/lib/siteUrl";

const MCP_URL = "https://www.tigertest.io/api/mcp";
const card = "rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800";
const h2Class = "text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-50";
const eyebrow = "text-sm font-semibold uppercase tracking-wider text-orange-700 dark:text-orange-400";

function Steps({ steps }: { steps: React.ReactNode[] }) {
  return (
    <ol className="space-y-4">
      {steps.map((s, i) => (
        <li key={i} className="flex gap-3 text-gray-700 dark:text-gray-200">
          <span
            className="flex-shrink-0 w-7 h-7 rounded-full bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300 text-sm font-bold flex items-center justify-center"
            aria-hidden="true"
          >
            {i + 1}
          </span>
          <span className="pt-0.5 leading-relaxed">{s}</span>
        </li>
      ))}
    </ol>
  );
}

function SetupCard({ id, name, note, steps }: { id: string; name: string; note: string; steps: React.ReactNode[] }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`${card} p-6 md:p-8 scroll-mt-20`}>
      <h3 id={`${id}-heading`} className="text-2xl font-bold text-gray-900 dark:text-gray-50">
        {name}
      </h3>
      <p className="mt-2 mb-6 text-sm text-gray-500 dark:text-gray-400">{note}</p>
      <Steps steps={steps} />
    </section>
  );
}

export function CreateContent({ title, description }: { title: string; description: string }) {
  const { language } = useTranslation();
  const c = quizCreate[language];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/create`,
        url: `${SITE_URL}/create`,
        name: title,
        description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "FAQPage",
        mainEntity: c.faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
      },
    ],
  };

  return (
    <div className="flex-1 bg-gray-50 dark:bg-gray-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-orange-50 via-amber-50/40 to-gray-50 dark:from-orange-950/40 dark:via-transparent dark:to-transparent pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-20 md:pt-20 md:pb-28 grid grid-cols-1 gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-gray-50 leading-[1.05] [overflow-wrap:anywhere]">
              {c.hero[0]}<span className="text-orange-600 dark:text-orange-400">{c.hero[1]}</span>{c.hero[2]}
            </h1>
            <p className="mt-5 text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-xl mx-auto lg:mx-0">
              {c.sub}
            </p>
            <div className="mt-8 flex flex-wrap flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <a
                href="#add-to-claude"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-black dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200 px-6 py-3.5 font-semibold"
              >
                <ClaudeLogo /> {c.claude.title}
              </a>
              <a
                href="#add-to-chatgpt"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-300 dark:border-gray-700 bg-white/60 dark:bg-gray-900/60 text-gray-900 dark:text-gray-50 hover:bg-white dark:hover:bg-gray-900 px-6 py-3.5 font-semibold"
              >
                <OpenAILogo /> {c.chatgpt.title}
              </a>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[400px] lg:mx-0 lg:justify-self-end" aria-label={c.demo.description} role="img">
            <CreateQuizDemo demo={c.demo} />
          </div>
        </div>
      </div>

      <CreateYourQuizzes />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-20 md:pb-28 space-y-20 md:space-y-28">
        <section aria-labelledby="what-heading">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className={eyebrow}>{c.features}</p>
            <h2 id="what-heading" className={`${h2Class} mt-2`}>
              {c.featuresTitle}
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <div className={`${card} p-7 md:p-8 flex flex-col`}>
              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-50 mb-3">{c.makeTitle}</h3>
              <ul className="space-y-2.5 text-gray-600 dark:text-gray-300">
                {c.make.map((t) => (
                  <li key={t} className="flex gap-2.5">
                    <Check className="w-5 h-5 mt-0.5 flex-shrink-0 text-orange-500" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className={`${card} p-7 md:p-8 flex flex-col`}>
              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-50 mb-3">{c.resumeTitle}</h3>
              <ul className="space-y-2.5 text-gray-600 dark:text-gray-300">
                {c.resume.map((t) => (
                  <li key={t} className="flex gap-2.5">
                    <Check className="w-5 h-5 mt-0.5 flex-shrink-0 text-sky-500" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="setup-heading">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className={eyebrow}>{c.setup}</p>
            <h2 id="setup-heading" className={`${h2Class} mt-2`}>
              {c.setupTitle}
            </h2>
            <p className="mt-4 text-gray-600 dark:text-gray-300">{c.setupHint}</p>
            <div className="mt-5 max-w-md mx-auto">
              <CopyUrl url={MCP_URL} labels={c.clipboard} />
            </div>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            <SetupCard
              id="add-to-claude"
              name={c.claude.title}
              note={c.claude.note}
              steps={c.claude.steps}
            />
            <SetupCard
              id="add-to-chatgpt"
              name={c.chatgpt.title}
              note={c.chatgpt.note}
              steps={c.chatgpt.steps}
            />
          </div>
          <p className="mt-6 text-sm text-gray-500 dark:text-gray-400 max-w-3xl mx-auto text-center">
            {c.guideHint}{" "}
            <a href="https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp" className="underline hover:text-gray-900 dark:hover:text-gray-50">
              {c.claude.guide}
            </a>{" "}
            ·{" "}
            <a href="https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt" className="underline hover:text-gray-900 dark:hover:text-gray-50">
              {c.chatgpt.guide}
            </a>
            {" "}· {c.saves}
          </p>
        </section>

        <section aria-labelledby="try-heading">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className={eyebrow}>{c.examples}</p>
            <h2 id="try-heading" className={`${h2Class} mt-2`}>
              {c.examplesTitle}
            </h2>
          </div>
          <div className="grid gap-x-16 gap-y-10 md:grid-cols-2">
            {c.groups.map((g) => (
              <div key={g.label}>
                <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 pb-3 border-b border-gray-300 dark:border-gray-700">{g.label}</h3>
                <dl>
                  {g.prompts.map(([say, does]) => (
                    <div key={say} className="py-4 border-b border-gray-200 dark:border-gray-800">
                      <dt className="text-lg font-medium text-gray-900 dark:text-gray-50">{say}</dt>
                      <dd className="mt-1 text-gray-500 dark:text-gray-400">{does}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </section>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16 items-start">
          <section aria-labelledby="privacy-heading" className="rounded-3xl bg-gray-900 dark:bg-gray-900 text-white p-7 md:p-8 lg:sticky lg:top-24">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-5">
              <Lock className="w-6 h-6" aria-hidden="true" />
            </div>
            <h2 id="privacy-heading" className="text-2xl font-bold mb-3">
              {c.privacyTitle}
            </h2>
            <p className="text-gray-300 leading-relaxed">
              {c.privacy}
            </p>
          </section>

          <section aria-labelledby="faq-heading">
            <h2 id="faq-heading" className={`${h2Class} mb-6`}>
              {c.questions}
            </h2>
            <div className="divide-y divide-gray-200 dark:divide-gray-800 border-y border-gray-200 dark:border-gray-800">
              {c.faqs.map(([question, answer]) => (
                <details key={question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-gray-900 dark:text-gray-50 [&::-webkit-details-marker]:hidden">
                    {question}
                    <ChevronDown className="w-5 h-5 flex-shrink-0 text-gray-400 transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="mt-3 text-gray-600 dark:text-gray-300 leading-relaxed">{answer}</p>
                </details>
              ))}
            </div>
            <p className="mt-5 text-sm text-gray-600 dark:text-gray-300">
              {c.developerHint}{" "}
              <Link href="/developers" className="font-medium text-brand-dark underline underline-offset-2">{c.developerLink}</Link>
            </p>
          </section>
        </div>

        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-500 to-amber-500 px-6 py-12 md:px-12 md:py-14 text-white">
          <div className="relative grid gap-8 md:grid-cols-[1fr_auto] items-center">
            <div className="text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{c.keepTitle}</h2>
              <p className="mt-3 text-lg text-orange-50 max-w-xl mx-auto md:mx-0">
                {c.keep}
              </p>
              <div className="mt-7 flex flex-wrap flex-col sm:flex-row gap-3 justify-center md:justify-start">
                <Link
                  href="/quizzes"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-gray-900 hover:bg-orange-50 px-6 py-3.5 font-semibold"
                >
                  <Library className="w-4 h-4" aria-hidden="true" /> {c.library}
                </Link>
                <Link
                  href="/q"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/60 text-white hover:bg-white/10 px-6 py-3.5 font-semibold"
                >
                  {c.play} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <Image src="/tiger.png" alt="" width={200} height={200} className="hidden md:block w-48 h-48 drop-shadow-xl" />
          </div>
        </section>
      </div>
    </div>
  );
}

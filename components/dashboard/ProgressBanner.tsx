import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { TestLanguage } from "@/i18n";
import { createTestT } from "@/i18n/testOnly";
import { heroLine, heroTiger, heroWelcome } from "@/lib/heroCopy";
import type { TigerExpression } from "@/lib/tigerAssets";

export type StepAction = { title: string } & (
  | { href: string; onClick?: never }
  | { onClick: () => void; href?: never }
);

// The link covers the padded banner, leaving the heading, progressbar and
// separate state/language controls with their own accessible roles.
function NextStep({ action, lang }: { action: StepAction; lang: TestLanguage }) {
  const label = `${createTestT(lang)("common.continue")} · ${action.title}`;
  const style = "absolute -inset-4 rounded-xl flex items-center justify-end px-4 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-50 hover:shadow-md transition-shadow focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand";
  const arrow = <ChevronRight aria-hidden="true" className="w-5 h-5 rtl:rotate-180" />;
  return action.onClick
    ? <button type="button" aria-label={label} className={style} onClick={action.onClick}>{arrow}</button>
    : <Link aria-label={label} className={style} href={action.href}>{arrow}</Link>;
}

/**
 * The top of every dashboard's hero card: the tiger, one line about progress
 * (lib/heroCopy.ts) and a bar with one segment per step, green when done.
 * A quiz passes its `title`, which becomes the heading above the line.
 * The line has a fixed id (one banner per page): one from useId can differ
 * between the server and a browser still loading the page (LanguageSwitcher).
 */
export function ProgressBanner({ done, total, lang, locale, title, questions, welcome, next, tiger, tigerAlt = "" }: {
  done: number;
  total: number;
  lang: TestLanguage;
  locale?: string;
  title?: string;
  questions?: string;
  welcome?: boolean;
  next?: StepAction;
  tiger: (expression: TigerExpression) => string;
  tigerAlt?: string;
}) {
  const line = heroLine(done, total, lang, locale);
  return (
    <div className={`relative flex items-center gap-3 sm:gap-4${next ? " pe-7" : ""}`}>
      <Image src={tiger(heroTiger(done, total))} alt={tigerAlt} width={72} height={72} className="w-[72px] h-[72px] flex-shrink-0" priority />
      <div className="flex-1 min-w-0">
        {title && <h1 className="text-lg font-bold leading-snug text-gray-900 dark:text-gray-50">{title}</h1>}
        {(welcome || questions) && (
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-0.5">
            {welcome && <span className="font-semibold">{heroWelcome[lang]}</span>}
            {welcome && questions && <span aria-hidden="true"> · </span>}
            {questions}
          </p>
        )}
        {title
          ? <p id="progress-line" className="mt-0.5 text-sm text-gray-600 dark:text-gray-300">{line}</p>
          : <h1 id="progress-line" className="text-balance text-base sm:text-lg font-bold leading-snug text-gray-900 dark:text-gray-50">{line}</h1>}
        <div
          role="progressbar"
          aria-labelledby="progress-line"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={done}
          aria-valuetext={`${done}/${total}`}
          className="mt-2.5 flex gap-[3px]"
        >
          {Array.from({ length: total }, (_, i) => (
            <span
              key={i}
              className={`h-2.5 min-w-0 flex-1 rounded-sm motion-safe:transition-colors motion-safe:duration-500 ${
                i < done ? "bg-green-600 dark:bg-green-500" : "bg-gray-200 dark:bg-gray-700"
              }`}
              style={{ transitionDelay: `${i * 40}ms` }}
            />
          ))}
        </div>
      </div>
      {next && <NextStep action={next} lang={lang} />}
    </div>
  );
}

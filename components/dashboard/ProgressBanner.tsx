import Image from "next/image";
import type { TestLanguage } from "@/i18n";
import { heroLine, heroTiger } from "@/lib/heroCopy";
import type { TigerExpression } from "@/lib/tigerAssets";

/**
 * The top of every dashboard's hero card: the tiger, one line about progress
 * (lib/heroCopy.ts) and a bar with one segment per step, green when done.
 * A quiz passes its `title`, which becomes the heading above the line.
 * The line has a fixed id (one banner per page): one from useId can differ
 * between the server and a browser still loading the page (LanguageSwitcher).
 */
export function ProgressBanner({ done, total, lang, locale, title, tiger, tigerAlt = "" }: {
  done: number;
  total: number;
  lang: TestLanguage;
  locale?: string;
  title?: string;
  tiger: (expression: TigerExpression) => string;
  tigerAlt?: string;
}) {
  const line = heroLine(done, total, lang, locale);
  return (
    <div className="flex items-center gap-4">
      <Image src={tiger(heroTiger(done, total))} alt={tigerAlt} width={72} height={72} className="w-[72px] h-[72px] flex-shrink-0" priority />
      <div className="flex-1 min-w-0">
        {title && <h1 className="text-lg font-bold leading-snug text-gray-900 dark:text-gray-50">{title}</h1>}
        {title
          ? <p id="progress-line" className="mt-0.5 text-sm text-gray-600 dark:text-gray-300">{line}</p>
          : <h1 id="progress-line" className="text-balance text-lg font-bold leading-snug text-gray-900 dark:text-gray-50">{line}</h1>}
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
    </div>
  );
}

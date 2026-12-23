"use client";

import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { useTranslation } from "@/contexts/LanguageContext";
import { TEST_LANGUAGES, type TestLanguage } from "@/i18n";

/** Only the languages this exam actually supports, in a vertical list. */
export function TestLanguageChoice<L extends TestLanguage>({
  offered,
  value,
  onChange,
}: {
  offered: L[];
  value: L;
  onChange: (lang: L) => void;
}) {
  const { t } = useTranslation();
  if (offered.length < 2) return null;
  const options = TEST_LANGUAGES.filter((l): l is typeof l & { code: L } => offered.some(code => code === l.code));
  return (
    <div role="group" aria-label={t("languageChoice.questionsIn")} className="space-y-1">
      <p className="text-xs font-medium text-gray-500 dark:text-gray-400">{t("languageChoice.questionsIn")}</p>
      {options.map((l) => {
        const active = l.code === value;
        return (
          <button
            key={l.code}
            type="button"
            aria-pressed={active}
            lang={l.code}
            onClick={() => onChange(l.code)}
            className={`flex w-full items-center justify-between gap-2 rounded-md px-3 py-2.5 text-left text-sm transition-colors focus-visible:ring-2 focus-visible:ring-brand ${active
              ? "bg-brand-light dark:bg-gray-800 font-semibold text-gray-900 dark:text-gray-50"
              : "text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800"
            }`}
          >
            <LanguageLabel lang={l.code} />
            {active && <Check className="w-4 h-4 text-brand-dark flex-shrink-0" aria-hidden="true" />}
          </button>
        );
      })}
    </div>
  );
}

/** The chosen language as a flag and name, e.g. "🇪🇸 Español". */
export function LanguageLabel({ lang }: { lang: TestLanguage }) {
  const l = TEST_LANGUAGES.find((x) => x.code === lang);
  if (!l) return null;
  return (
    <span lang={l.code}>
      <span aria-hidden="true">{l.flag}</span> {l.label}
    </span>
  );
}

/** The compact settings row is identical for new and returning learners.
 * Its controls expand inside the progress card, not in an overlay. */
export function TestSettingsLine({ summary, children }: { summary: React.ReactNode; children: React.ReactNode }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  // Fixed, one per page: an id from useId can differ between the server and a
  // browser still loading the page (see LanguageSwitcher).
  const panel = "test-settings-panel";
  return (
    <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800">
      <div className="flex items-center justify-between gap-3 text-xs">
        <span className="font-semibold text-gray-800 dark:text-gray-100 min-w-0 truncate">{summary}</span>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panel}
          onClick={() => setOpen(!open)}
          className="flex flex-shrink-0 items-center gap-1 py-1 -my-1 font-medium text-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded"
        >
          {t("common.change")}
          <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
        </button>
      </div>
      <div id={panel} hidden={!open} className="mt-3 space-y-3">{open && children}</div>
    </div>
  );
}

/** Shared language settings for tests with or without an applicable state. */
export function TestLanguageSettings<L extends TestLanguage>({ offered, value, onChange, state, children }: {
  offered: L[];
  value: L;
  onChange: (lang: L) => void;
  state?: string;
  children?: React.ReactNode;
}) {
  if (offered.length < 2) return null;
  return (
    <TestSettingsLine summary={<>{state && <>{state} · </>}<LanguageLabel lang={value} /></>}>
      {children}
      <TestLanguageChoice offered={offered} value={value} onChange={onChange} />
    </TestSettingsLine>
  );
}

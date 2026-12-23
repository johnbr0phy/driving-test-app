"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { Check, ChevronDown, Globe } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useTranslation } from "@/contexts/LanguageContext";
import { footerLabels } from "@/i18n/footerLabels";
import { isLanguage, LANGUAGES, TEST_LANGUAGES, type Language, type TestLanguage } from "@/i18n";

type LanguageSwitcherProps = { className?: string; menuId?: string; compact?: boolean } & (
  | { footer?: boolean; languages?: Language[]; current?: never; hrefs?: never; onSelect?: never }
  | {
      footer?: never;
      languages: TestLanguage[];
      current: TestLanguage;
      hrefs: Partial<Record<TestLanguage, string>>;
      onSelect: (lang: TestLanguage) => void;
    }
);

// Keep the same order across language changes without reordering exam choices.
const footerLanguages = [...LANGUAGES].sort((a, b) => a.label.localeCompare(b.label, "en"));

// Six touch targets or eight desktop rows, less when space is tight.
const menuClass =
  "w-44 max-h-[min(18.5rem,45dvh,var(--radix-popover-content-available-height,45dvh))] overflow-y-auto overscroll-contain rounded-xl p-1 shadow-lg";

// Attach on open even for landing links that stay mounted while hidden.
function focusCurrentLanguage(list: HTMLUListElement | null) {
  list?.querySelector<HTMLElement>("[aria-current]")?.focus();
}

function revealFooterLanguages(list: HTMLUListElement | null) {
  // The new rows would otherwise open below the bottom of the viewport.
  list?.scrollIntoView({ block: "start" });
  focusCurrentLanguage(list);
}

/**
 * The footer expands in the page. Settings and header pickers use a popover.
 *
 * The site picker updates the interface preference. Exam landings provide
 * crawlable links and an exam-specific selection handler, including when
 * the choice is only available for tests.
 *
 * The menu has a fixed id (`menuId`, one per place on a page). Radix makes one with
 * useId, which can differ between the server and a browser that is still loading the
 * page's scripts, and then the button points at a menu id that does not exist.
 */
export function LanguageSwitcher({
  footer = false,
  compact = false,
  onSelect,
  languages,
  current: currentOverride,
  hrefs,
  className = "",
  menuId = "language-menu",
}: LanguageSwitcherProps) {
  const { language, setLanguage } = useTranslation();
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const options = hrefs
    ? TEST_LANGUAGES.filter(l => languages.includes(l.code))
    : (footer ? footerLanguages : LANGUAGES).filter(l => !languages || languages.includes(l.code));
  const current = options.find((l) => l.code === (currentOverride ?? language)) ?? options[0];

  const handleSelect = (lang: TestLanguage) => {
    setOpen(false);
    if (footer) triggerRef.current?.focus();
    if (onSelect) {
      onSelect(lang);
      return;
    }
    if (isLanguage(lang)) setLanguage(lang);
  };

  const list = (
    <ul
      ref={open ? (footer ? revealFooterLanguages : focusCurrentLanguage) : null}
      className={footer ? "grid scroll-mt-16 grid-cols-2 gap-x-2 border-y py-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5" : undefined}
    >
      {options.map((lang) => {
        const isActive = lang.code === current.code;
        const href = hrefs?.[lang.code];
        const optionClass = `flex w-full items-center gap-1.5 rounded-lg py-2 text-left transition-colors focus-visible:-outline-offset-2 ${
          footer ? "min-h-11 px-1.5 min-[360px]:px-2.5 min-[360px]:text-[15px]" : "min-h-12 sm:min-h-9 px-2 text-sm"
        } ${
          isActive
            ? "bg-brand-light font-semibold text-brand-darker"
            : "text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
        }`;
        const inner = (
          <>
            <span className="flex-1">{lang.label}</span>
            {isActive && <Check className="h-4 w-4 shrink-0 text-brand-dark" aria-hidden="true" />}
          </>
        );
        return (
          <li key={lang.code}>
            {href ? (
              <Link
                href={href}
                hrefLang={lang.code}
                lang={lang.code}
                onClick={() => handleSelect(lang.code)}
                aria-current={isActive ? "page" : undefined}
                className={optionClass}
              >
                {inner}
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => handleSelect(lang.code)}
                aria-current={isActive ? "true" : undefined}
                lang={lang.code}
                className={optionClass}
              >
                {inner}
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );

  const trigger = (
    <button
      type="button"
      ref={triggerRef}
      aria-controls={menuId}
      aria-expanded={open}
      aria-label={footerLabels[language].language(current.label, current.englishName)}
      onClick={footer ? () => setOpen(!open) : undefined}
      className={`flex items-center gap-1.5 rounded-full bg-gray-100 dark:bg-gray-800 py-1.5 text-sm text-gray-700 dark:text-gray-200 transition-colors hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-1 ${footer ? "min-h-11 px-3" : "px-2.5"} ${className}`}
    >
      <Globe className="h-4 w-4" aria-hidden="true" />
      <span lang={current.code} className={compact ? "hidden font-medium sm:inline" : "font-medium"}>{current.label}</span>
      <ChevronDown
        className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`}
        aria-hidden="true"
      />
    </button>
  );

  if (footer) {
    return (
      <div className="contents" onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          triggerRef.current?.focus();
        }
      }}>
        {trigger}
        <div id={menuId} hidden={!open} className="order-1 basis-full">
          {open && list}
        </div>
      </div>
    );
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>{trigger}</PopoverTrigger>

      {hrefs ? (
        // No portal and always mounted (hidden while closed), so the links are
        // in the server-rendered HTML. Same look as PopoverContent.
        <PopoverPrimitive.Content
          id={menuId}
          forceMount
          align="end"
          sideOffset={4}
          collisionPadding={8}
          className={`${menuClass} z-50 border bg-popover text-popover-foreground outline-none data-[state=closed]:hidden`}
        >
          {list}
        </PopoverPrimitive.Content>
      ) : (
        <PopoverContent id={menuId} align="end" collisionPadding={8} className={menuClass}>
          {list}
        </PopoverContent>
      )}
    </Popover>
  );
}

"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Lock, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useGuestGoogleSignup } from "@/components/GuestSaveCard";
import { WebViewGoogleWarning } from "@/components/WebViewGoogleWarning";
import { useTranslation } from "@/contexts/LanguageContext";
import { useIsNativeApp } from "@/hooks/useIsNativeApp";
import { trackGuestPrompt } from "@/lib/analytics";
import { GUEST_PROMPT_COPY } from "@/lib/guestPromptCopy";

// The sign-up ask shown in place of a question in training sets and drills
// (timing in hooks/useGuestPrompt): a preview of the missed-question list an
// account keeps. It was design v06 of the sign-up message test and became the
// only design, in every language, on Dec 6 2026 (lib/guestPromptTest). Skipping
// stays one tap but is a quiet text link, not a button as big as sign-up.

const PREVIEW_ROWS = [
  { width: "w-4/5", missed: 3 },
  { width: "w-3/5", missed: 2 },
  { width: "w-2/3", missed: 2 },
];

export function GuestPromptStep({
  signupHref,
  where,
  dataTheme,
  onSkip,
}: {
  signupHref: string;
  where: string;
  dataTheme?: string;
  onSkip: () => void;
}) {
  const { t, language } = useTranslation();
  const c = GUEST_PROMPT_COPY[language];
  const isNative = useIsNativeApp();
  const { signUp, busy, error } = useGuestGoogleSignup();
  // It replaces the question whose Next button had focus, so take focus like a new question card does.
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { heading.current?.focus({ preventScroll: true }); }, []);

  return (
    <div data-theme={dataTheme} className="animate-in fade-in duration-200">
      <div className="rounded-2xl border border-brand-border-light p-5 sm:p-6 shadow-sm bg-gradient-to-b from-brand-light to-white dark:to-gray-900">
        <h2 ref={heading} tabIndex={-1} className="focus-in-parent outline-none font-bold text-gray-900 dark:text-gray-50 leading-tight text-xl sm:text-2xl text-center">
          {c.title}
        </h2>
        <p className="text-sm sm:text-base text-gray-700 dark:text-gray-200 mt-2 text-center">{c.body}</p>

        <div className="relative mt-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-3" aria-hidden="true">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-2">{c.listTitle}</p>
          {PREVIEW_ROWS.map((r, i) => (
            <div key={i} className="flex items-center gap-3 py-1.5">
              <X className="w-4 h-4 text-red-500 shrink-0" />
              <div className={`h-2.5 rounded bg-gray-200 dark:bg-gray-700 ${r.width}`} />
              <span className="ml-auto text-xs font-semibold text-red-600 dark:text-red-400 tabular-nums">{r.missed}×</span>
            </div>
          ))}
          <div className="absolute inset-0 rounded-xl bg-white/40 dark:bg-gray-900/40 flex items-center justify-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-900 text-white dark:bg-white dark:text-gray-900 px-3 py-1 text-xs font-semibold">
              <Lock className="w-3.5 h-3.5" /> {c.saved}
            </span>
          </div>
        </div>

        <div className="space-y-2 max-w-sm mx-auto mt-5">
          {/* Hidden in the native app, like the signup page (Google blocks OAuth in WebViews). */}
          {!isNative && (
            <WebViewGoogleWarning
              onGoogleSignIn={() => { trackGuestPrompt("google", where); void signUp(); }}
              disabled={busy}
              className="h-12 text-base font-semibold shadow-md !border-gray-900 dark:!border-gray-100"
            />
          )}
          <Button
            asChild
            className={`w-full font-semibold ${isNative ? "h-12 text-base bg-brand text-white hover:bg-brand-hover" : "h-11 text-sm bg-transparent border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800"}`}
          >
            <Link href={signupHref} onClick={() => trackGuestPrompt("email", where)}>
              {isNative ? t("guestSave.createCta") : t("guestSave.emailCta")}
            </Link>
          </Button>
        </div>

        <p className="mt-3 text-center text-xs sm:text-sm text-gray-600 dark:text-gray-300">
          {t("common.alreadyHaveAccount")}{" "}
          <Link href={signupHref.replace(/^\/signup/, "/login")} className="font-semibold text-brand-dark hover:underline">
            {t("common.logIn")}
          </Link>
        </p>
        <div className="text-center">
          <button
            type="button"
            onClick={onSkip}
            className="mt-2 text-sm text-gray-500 dark:text-gray-400 underline underline-offset-2 hover:text-gray-700 dark:hover:text-gray-200 py-2 px-4"
          >
            {c.later}
          </button>
        </div>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-center text-xs text-red-700 dark:text-red-300">{t("guestSave.googleFailed")}</p>
      )}
    </div>
  );
}

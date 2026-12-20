import { tigerTimeEmailCopy } from "@/lib/tigerTimeEmailCopy";
import { isLanguage, type Language } from "@/i18n";
import { languageIsChosen } from "@/lib/language";
import { isRegion, regionInfo } from "@/lib/region";

export function emailLanguage(value: unknown): Language {
  return isLanguage(value) ? value : "en";
}

interface EmailPreferences {
  language?: unknown;
  languageChosen?: unknown;
  region?: unknown;
  emailLanguage?: unknown;
}

/**
 * Follow the interface, independently of the language of any question bank.
 * 'en' was also the initial store value, so only an explicit English choice
 * overrides a country default. A cookie-only default is saved at signup.
 */
export function emailLanguageForUser(data?: EmailPreferences | null, fallback: Language = "en"): Language {
  if (!data) return fallback;
  const { language, languageChosen, region, emailLanguage } = data;
  if (isLanguage(language) && languageIsChosen({ language, languageChosen: languageChosen === true })) return language;
  if (isRegion(region)) return regionInfo(region).lang;
  if (isLanguage(emailLanguage)) return emailLanguage;
  return fallback;
}

/** Reuse the localized salutations. Return HTML-safe text even for user names. */
export function emailGreeting(lang: Language, name?: string | null): string {
  const { copy } = tigerTimeEmailCopy(lang);
  const greeting = name?.trim() ? copy.hi.replace("{name}", () => name.trim()) : copy.hiThere;
  return greeting.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function johnSender(lang: Language = "en"): string {
  return lang === "en"
    ? "John from Tigertest <john@tigertest.io>"
    : "John | Tigertest <john@tigertest.io>";
}

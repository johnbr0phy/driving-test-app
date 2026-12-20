// The person's interface language, as opposed to the language a test's
// questions are in (hooks/useTestLanguage.ts). A picked language is stored in
// useStore and mirrored to the tt-lang cookie, which middleware reads to serve
// a homepage in it; until someone picks, pages use their country's language.

import { LANGUAGES, type Language } from "@/i18n";
import { isRegion, regionInfo, REGION_COOKIE, type Region } from "@/lib/region";

import { LANG_COOKIE } from "@/lib/homeLanguages";

export { LANG_COOKIE };
const LANG_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

/** True once the person has picked a language. A stored language other than
 *  English predates the languageChosen flag, so it counts as picked too. */
export function languageIsChosen(s: { language: Language; languageChosen?: boolean }): boolean {
  return s.languageChosen === true || s.language !== "en";
}

function readCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  try {
    const m = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
    return m ? decodeURIComponent(m[1]) : null;
  } catch {
    // Blocked cookies or malformed values must not prevent a password reset.
    return null;
  }
}

export function writeLanguageCookie(lang: Language) {
  if (typeof document === "undefined") return;
  document.cookie = `${LANG_COOKIE}=${lang}; path=/; max-age=${LANG_COOKIE_MAX_AGE}; samesite=lax`;
}

/** Only a code from the supported language list can select a translation
 * function. Never use a value taken directly from a link or cookie as a key. */
export function supportedLanguage(value: unknown): Language | null {
  return LANGUAGES.find(({ code }) => code === value)?.code ?? null;
}

export function readLanguageCookie(): Language | null {
  return supportedLanguage(readCookie(LANG_COOKIE));
}

function browserRegion(storeRegion: Region | null): Region | null {
  if (isRegion(storeRegion)) return storeRegion;
  const cookie = readCookie(REGION_COOKIE);
  return isRegion(cookie) ? cookie : null;
}

/** The language of this browser's country (the tt-region cookie or the
 *  account's pick), English when it has none. */
export function countryLanguage(storeRegion: Region | null): Language {
  const region = browserRegion(storeRegion);
  return region ? regionInfo(region).lang : "en";
}

type Preference = { language: Language; languageChosen?: boolean; region: Region | null };

/** Resolve the site's language at the time of an action. A question bank may
 * use another language. Never save a country default as a permanent choice. */
export function interfaceLanguageChoice(state: Preference) {
  const stored = supportedLanguage(state.language);
  const pick = stored && languageIsChosen(state) ? stored : readLanguageCookie();
  return { language: pick ?? countryLanguage(state.region), languageChosen: !!pick };
}

export function interfaceLanguage(state: Preference): Language {
  return interfaceLanguageChoice(state).language;
}

/** An email can be opened on another device. Scope its presentation language
 * to the two landing pages, without writing a cookie or changing the account. */
export function emailPageLanguage(pathname: string | null, search: string): Language | null {
  if (pathname !== "/unsubscribe" && pathname !== "/request-test") return null;
  const requested = new URLSearchParams(search).get("lang");
  return supportedLanguage(requested);
}

/** Firebase's language codes for Simplified Chinese, Norwegian and Portuguese. */
export function firebaseEmailLanguage(state: Preference): string {
  const lang = interfaceLanguage(state);
  if (lang === "zh") return "zh-CN";
  if (lang === "nb") return "no";
  if (lang === "pt") return browserRegion(state.region) === "BR" ? "pt-BR" : "pt-PT";
  return lang;
}

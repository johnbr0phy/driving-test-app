"use client";

import { createContext, useContext, useEffect, useMemo, useCallback, useState } from "react";
import { useParams, usePathname, useRouter } from "next/navigation";
import { DMV_LANGUAGES, Language, interfaceForTest, type EnglishLocale, type TestLanguage } from "@/i18n";
import { testLanguageFor } from "@/lib/testLanguage";
import { createTestT } from "@/i18n/testOnly";
import { useStore } from "@/store/useStore";
import { isDmvLandingPath, pageLanguage, testPageLanguage, pageEnglishLocale } from "@/lib/pageLanguage";
import { interfaceLanguageChoice, emailPageLanguage, languageIsChosen, readLanguageCookie, writeLanguageCookie } from "@/lib/language";
import { REGION_COOKIE, isRegion, type Region } from "@/lib/region";
import { getExamByPath } from "@/lib/exams";
import { urlLanguage } from "@/lib/urlLanguage";
import { isHomeLanguage } from "@/lib/homeLanguages";

interface LanguageContextType {
  /** The language this page shows its chrome in (lib/pageLanguage.ts). */
  language: Language;
  /** The active bank's language, including exam-only options. Null off test pages. */
  testLanguage: TestLanguage | null;
  englishLocale: EnglishLocale;
  /** The person's own choice, stored and synced; pages may override it. */
  preferredLanguage: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  testLanguage: null,
  englishLocale: "en-US",
  preferredLanguage: "en",
  setLanguage: () => {},
  t: (key: string) => key,
});

export function useLanguage() {
  return useContext(LanguageContext);
}

export function useTranslation() {
  return useLanguage();
}

export function LanguageProvider({ children, documentRoot = false }: {
  children: React.ReactNode;
  documentRoot?: boolean;
}) {
  const storeLanguage = useStore((state) => state.language);
  const storeChosen = useStore((state) => languageIsChosen(state));
  const region = useStore((state) => state.region);
  const setStoreLanguage = useStore((state) => state.setLanguage);
  const pathname = usePathname();
  // Middleware can serve /home-lang/[region]/[lang] at a country URL.
  // The route params carry the language of that server-rendered homepage.
  const params = useParams();
  const homeLang = params?.region && isHomeLanguage(params.lang) ? params.lang : null;
  // A browser can still have an explicit cookie after its local store is
  // cleared. Use the same choice for the page and any email it triggers.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const browser = mounted && !storeChosen ? interfaceLanguageChoice({ language: storeLanguage, region }) : null;
  const chosen = storeChosen || browser?.languageChosen === true;
  const preferredLanguage = browser?.language ?? storeLanguage;
  // Keep middleware's copy of the pick in step (a pick from another device,
  // or one saved before the cookie existed).
  useEffect(() => {
    if (storeChosen && readLanguageCookie() !== storeLanguage) writeLanguageCookie(storeLanguage);
  }, [storeChosen, storeLanguage]);
  // Landing pages keep the language of their URL; a country homepage shows in
  // its own language until the person picks one (lib/pageLanguage.ts).
  // A test's own pages run in the test's language (lib/pageLanguage.ts).
  const testLanguages = useStore((state) => state.testLanguages);
  const dmvState = useStore((state) => state.selectedState);
  // The DMV landing and state pages are static English HTML; the saved pick
  // (es, vi, ko, zh) comes from localStorage, so it applies after mount to
  // keep the first client render the same as the server's.
  const pagePreferred = !mounted && pathname && isDmvLandingPath(pathname) ? "en" : preferredLanguage;
  // Keep email links' language on the header, footer and document too.
  // Read after mount so the root layout still supports static rendering.
  const emailLang = mounted ? emailPageLanguage(pathname, window.location.search) : null;
  const testLang = testPageLanguage(pathname, preferredLanguage, testLanguages ?? {}, dmvState);
  // Both an exam URL and an active test can request exam-only copy. The
  // shared controls use a site dictionary for any labels it doesn't define.
  // The national DMV landing has a single URL for all question languages.
  const nationalDmv = mounted && pathname === "/dmv-practice-test"
    ? testLanguageFor(testLanguages?.dmv, DMV_LANGUAGES, preferredLanguage, "en") : null;
  const contentLang = emailLang ?? homeLang ?? testLang ?? nationalDmv ?? pageLanguage(pathname, pagePreferred, chosen);
  const language = interfaceForTest(contentLang);

  // Cookie-only visitors (including geo-selected UK) may not have an account
  // or a persisted store pick. Read after mount to preserve hydration parity.
  const [cookieRegion, setCookieRegion] = useState<Region | null>(null);
  useEffect(() => {
    const value = document.cookie.split("; ").find((part) => part.startsWith(`${REGION_COOKIE}=`))?.split("=")[1];
    setCookieRegion(isRegion(value) ? value : null);
  }, [pathname]);
  const englishLocale = pageEnglishLocale(pathname, region ?? cookieRegion ?? "US");
  const router = useRouter();
  const setLanguage = useCallback(
    (lang: Language) => {
      setStoreLanguage(lang);
      // Homepages are rendered on the server in the picked language
      // (middleware.ts reads the tt-lang cookie), so fetch the page again.
      router.refresh();
    },
    [setStoreLanguage, router]
  );

  // Next pre-renders this provider, including on static pages. Render the
  // document language here so it works without JS and follows navigation.
  // A translated landing keeps its URL's language regardless of preferences.
  const urlLang = urlLanguage(pathname);
  const brazilian = language === "pt" && (
    pathname === "/br" || urlLang === "pt-BR" || getExamByPath(pathname)?.locale === "pt-BR"
  );
  const pageLang = urlLang ?? (brazilian ? "pt-BR" : contentLang);
  const documentLang = pageLang === "en" ? englishLocale : pageLang;

  const locale = brazilian ? "pt-BR" : englishLocale;
  const t = useMemo(() => createTestT(contentLang, locale), [contentLang, locale]);

  const value = useMemo(
    () => ({ language, testLanguage: testLang, englishLocale, preferredLanguage, setLanguage, t }),
    [language, testLang, englishLocale, preferredLanguage, setLanguage, t]
  );

  return (
    <LanguageContext.Provider value={value}>
      {documentRoot ? <html lang={documentLang} suppressHydrationWarning>{children}</html> : children}
    </LanguageContext.Provider>
  );
}

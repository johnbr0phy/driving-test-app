import type { Language } from "./index";

const en = {
  site: "Site",
  home: "Tigertest home",
  tests: "TESTS",
  teach: "TEACH",
  classes: "CLASSES",
  switchTest: (name: string) => `Switch test, currently ${name}`,
  switchClass: (name: string) => `Switch class, currently ${name}`,
  allClasses: "All classes",
  newClass: "New class",
  account: "Your account",
  settings: "Settings",
  yourClasses: "Your classes",
  signOut: "Sign out",
  findTest: "Find a test",
  placeholder: "Search for your test",
  search: "Search for a test",
  clear: "Clear search",
  close: "Close",
  results: "Tests",
  closest: "Closest matches:",
  partial: (query: string) => `We don't have “${query}” yet, and we've noted it. Closest matches:`,
  mastered: (n: number) => `${n} mastered`,
  testsTaken: (n: number) => `${n} test${n === 1 ? "" : "s"} taken`,
  started: "Started",
  noResults: (query: string) => `We don't have “${query}” yet.`,
  noted: "We've noted it. The tests people search for most get built next.",
  request: "Tell us about this test",
  quiz: "Make your own quiz",
  yourTests: "Your tests",
  browse: "Browse every test",
};

const hu: typeof en = {
  site: "Főmenü",
  home: "Tigertest kezdőlap",
  tests: "TESZTEK",
  teach: "TANÍTÁS",
  classes: "OSZTÁLYOK",
  switchTest: (name) => `Tesztváltás, jelenlegi teszt: ${name}`,
  switchClass: (name) => `Osztályváltás, jelenlegi osztály: ${name}`,
  allClasses: "Összes osztály",
  newClass: "Új osztály",
  account: "Fiókod",
  settings: "Beállítások",
  yourClasses: "Osztályaid",
  signOut: "Kijelentkezés",
  findTest: "Teszt keresése",
  placeholder: "Keresd meg a teszted",
  search: "Gyakorlótesztek keresése",
  clear: "Keresés törlése",
  close: "Bezárás",
  results: "Tesztek",
  closest: "A legközelebbi találatok:",
  partial: (query) => `Erre még nincs találat: „${query}”. Feljegyeztük a keresésed. A legközelebbi találatok:`,
  mastered: (n) => `${n} kérdés megtanulva`,
  testsTaken: (n) => `${n} teszt kitöltve`,
  started: "Elkezdve",
  noResults: (query) => `Erre még nincs találat: „${query}”.`,
  noted: "Feljegyeztük a keresésed. Először a leggyakrabban keresett teszteket készítjük el.",
  request: "Írj nekünk erről a tesztről",
  quiz: "Készíts saját kvízt",
  yourTests: "Tesztjeid",
  browse: "Összes teszt",
};

const brazilHome = { ...en, tests: "PROVAS", teach: "ENSINAR", classes: "TURMAS" };

export function navigationCopy(language: Language, path?: string) {
  if (language === "hu") return hu;
  if (language === "pt" && path === "/br") return brazilHome;
  return en;
}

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

// The two header tabs follow the page language. Classes replaces Teach for
// both teachers and students. Other menu text keeps its existing fallback.
const navigation: Record<Language, typeof en> = {
  en,
  es: { ...en, site: "Menú principal", tests: "EXÁMENES", teach: "ENSEÑAR", classes: "CLASES" },
  vi: { ...en, site: "Menu chính", tests: "BÀI THI", teach: "DẠY HỌC", classes: "LỚP HỌC" },
  ko: { ...en, site: "주 메뉴", tests: "시험", teach: "가르치기", classes: "내 반" },
  zh: { ...en, site: "主菜单", tests: "考试", teach: "教学", classes: "班级" },
  de: { ...en, site: "Hauptmenü", tests: "TESTS", teach: "UNTERRICHTEN", classes: "KLASSEN" },
  fr: { ...en, site: "Menu principal", tests: "TESTS", teach: "ENSEIGNER", classes: "CLASSES" },
  it: { ...en, site: "Menu principale", tests: "TEST", teach: "INSEGNA", classes: "CLASSI" },
  pl: { ...en, site: "Menu główne", tests: "TESTY", teach: "UCZ", classes: "KLASY" },
  nl: { ...en, site: "Hoofdmenu", tests: "TOETSEN", teach: "LESGEVEN", classes: "KLASSEN" },
  pt: { ...en, site: "Menu principal", tests: "TESTES", teach: "ENSINAR", classes: "TURMAS" },
  sv: { ...en, site: "Huvudmeny", tests: "PROV", teach: "UNDERVISA", classes: "KLASSER" },
  da: { ...en, site: "Hovedmenu", tests: "PRØVER", teach: "UNDERVIS", classes: "KLASSER" },
  ja: { ...en, site: "メインメニュー", tests: "試験", teach: "教える", classes: "クラス" },
  nb: { ...en, site: "Hovedmeny", tests: "PRØVER", teach: "UNDERVIS", classes: "KLASSER" },
  fi: { ...en, site: "Päävalikko", tests: "KOKEET", teach: "OPETA", classes: "LUOKAT" },
  hu,
  ro: { ...en, site: "Meniu principal", tests: "TESTE", teach: "PREDĂ", classes: "CLASE" },
  el: { ...en, site: "Κύριο μενού", tests: "ΤΕΣΤ", teach: "ΔΙΔΑΞΕ", classes: "ΤΑΞΕΙΣ" },
};

const ptBR = { ...navigation.pt, tests: "PROVAS" };

export function navigationCopy(language: Language, path?: string) {
  if (language === "pt" && (path === "/br" || path?.startsWith("/br/"))) return ptBR;
  return navigation[language];
}

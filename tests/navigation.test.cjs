require("tsx/cjs");
const assert = require("node:assert/strict");
const { test } = require("node:test");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { createT, interfaceForTest, LANGUAGES } = require("../i18n/index.ts");
const { pageLanguage, testPageLanguage } = require("../lib/pageLanguage.ts");
const { TEST_CATALOG, getCatalogEntry } = require("../lib/testCatalog.ts");
const { regionOfTest } = require("../lib/region.ts");
const { searchAllTests } = require("../lib/testSearch.ts");
const { catalogName, catalogOrg } = require("../components/home/catalogLabels.ts");

global.React = React;
let path, language, role;
function mock(name, exports) {
  const filename = require.resolve(name);
  require.cache[filename] = { filename, id: filename, loaded: true, exports };
}
mock("next/navigation", { useRouter: () => ({}), usePathname: () => path });
mock("../contexts/LanguageContext", {
  useTranslation: () => ({ language, preferredLanguage: language, t: createT(language) }),
});
mock("../contexts/AuthContext", { useAuth: () => ({ user: role === "teacher" ? { uid: "teacher" } : null }) });
mock("../hooks/useThemePath", { useThemePath: () => path });
mock("../hooks/useIsPremium", { useIsPremium: () => ({ isPremium: false }) });
mock("../components/TeachLink", {
  useTeaches: () => role === "teacher",
  useTeacherClasses: () => [{ code: "K7M2P", name: "A&B", memberCount: 3 }],
  useStudentClass: () => role === "student" ? { examId: "dmv" } : null,
});
mock("../components/DailyRank", { useRankChipVisible: () => false });
mock("../components/AdminLink", { AdminLink: () => null });

// Show the teacher menus without a DOM or a Radix portal.
const popover = require("../components/ui/popover");
mock("../components/ui/popover", {
  ...popover,
  PopoverContent: props => path.startsWith("/teach/classes/") ? props.children : React.createElement(popover.PopoverContent, props),
});

// Render open sheets inline so their labels are testable without a browser portal.
mock("../components/ui/dialog", {
  Dialog: ({ open, children }) => open ? children : null,
  DialogContent: ({ children }) => children,
  DialogTitle: ({ children }) => children,
});
mock("../hooks/useTestsInProgress", {
  useTestsInProgress: () => [{ test: getCatalogEntry("huhorgasz"), mastered: 5, testsTaken: 2 }],
});

const { SiteHeader } = require("../components/SiteHeader.tsx");
const { TestSearchSheet } = require("../components/TestSearchSheet.tsx");
const { FocusBar } = require("../components/FocusBar.tsx");
const { TestCatalogStatic } = require("../components/TestCatalogStatic.tsx");

function header(url, preferred, viewer = "guest") {
  path = url;
  language = interfaceForTest(testPageLanguage(url, preferred ?? "en", {}, null) ??
    pageLanguage(url, preferred ?? "en", !!preferred));
  role = viewer;
  return renderToStaticMarkup(React.createElement(SiteHeader));
}

function tabs(...args) {
  const nav = header(...args).match(/<nav [^>]*>(.*?)<\/nav>/)[1];
  return Array.from(nav.matchAll(/<a [^>]*href="([^"]+)"[^>]*>([^<]+)/g), ([, href, text]) => [href, text]);
}

test("every interface language has guest, teacher and student tabs with the right destinations", () => {
  const labels = {
    en: ["TESTS", "TEACH", "CLASSES"],
    es: ["EXÁMENES", "ENSEÑAR", "CLASES"],
    vi: ["BÀI THI", "DẠY HỌC", "LỚP HỌC"],
    ko: ["시험", "가르치기", "내 반"],
    zh: ["考试", "教学", "班级"],
    de: ["TESTS", "UNTERRICHTEN", "KLASSEN"],
    fr: ["TESTS", "ENSEIGNER", "CLASSES"],
    it: ["TEST", "INSEGNA", "CLASSI"],
    pl: ["TESTY", "UCZ", "KLASY"],
    nl: ["TOETSEN", "LESGEVEN", "KLASSEN"],
    pt: ["TESTES", "ENSINAR", "TURMAS"],
    sv: ["PROV", "UNDERVISA", "KLASSER"],
    da: ["PRØVER", "UNDERVIS", "KLASSER"],
    ja: ["試験", "教える", "クラス"],
    nb: ["PRØVER", "UNDERVIS", "KLASSER"],
    fi: ["KOKEET", "OPETA", "LUOKAT"],
    hu: ["TESZTEK", "TANÍTÁS", "OSZTÁLYOK"],
    ro: ["TESTE", "PREDĂ", "CLASE"],
    el: ["ΤΕΣΤ", "ΔΙΔΑΞΕ", "ΤΑΞΕΙΣ"],
  };
  for (const { code } of LANGUAGES) {
    const [tests, teach, classes] = labels[code];
    assert.deepEqual(tabs("/tests", code), [["/", tests], ["/teach", teach]], code);
    assert.deepEqual(tabs("/teach", code, "teacher"), [["/", tests], ["/teach", classes]], code);
    assert.deepEqual(tabs("/tests", code, "student"), [["/", tests], ["/dmv/dashboard", classes]], code);
  }
});

test("Portuguese uses local test names and respects a different language choice", () => {
  assert.deepEqual(tabs("/br"), [["/", "PROVAS"], ["/teach", "ENSINAR"]]);
  assert.deepEqual(tabs("/br", "pt", "teacher"), [["/", "PROVAS"], ["/teach", "TURMAS"]]);
  assert.deepEqual(tabs("/pt"), [["/", "TESTES"], ["/teach", "ENSINAR"]]);
  assert.deepEqual(tabs("/br", "es"), [["/", "EXÁMENES"], ["/teach", "ENSEÑAR"]]);
});

test("Hungarian tabs and labels render in the initial header, including the classes variant", () => {
  const home = header("/hu");
  assert.match(home, /TESZTEK/);
  assert.match(home, /TANÍTÁS/);
  assert.match(home, /Bejelentkezés/);
  assert.match(home, /Tigertest kezdőlap/);
  assert.doesNotMatch(home, /TESTS|TEACH|Sign in/);
  const classes = header("/hu", "hu", "teacher");
  assert.match(classes, /OSZTÁLYOK/);
  assert.match(classes, /Fiókod/);
  assert.doesNotMatch(classes, /CLASSES|Your account/);
  assert.match(header("/hu", "en"), /TESTS/);
});

test("Hungarian translated and native exam pages use the right name even with an English preference", () => {
  assert.match(header("/hu/kresz-teszt", "en"), /Tesztváltás, jelenlegi teszt: KRESZ teszt/);
  assert.match(header("/horgaszvizsga/dashboard", "en"), /Tesztváltás, jelenlegi teszt: Horgászvizsga/);
  const runner = renderToStaticMarkup(React.createElement(FocusBar, { title: "Teszt", exitHref: "/", confirmExit: true }));
  assert.match(runner, /aria-label="Kilépés"/);
});

test("header uses the resolved practice copy and identifies the current exam language and links all alternatives", () => {
  const dashboard = header("/nyc-food-protection/dashboard", "es");
  assert.match(dashboard, /Protección de alimentos de NYC/);
  assert.match(dashboard, /Iniciar sesión/);
  assert.doesNotMatch(header("/nyc-food-protection-practice-test", "es"), /Protección de alimentos de NYC|Iniciar sesión/);
  assert.match(header("/cdl-practice-test", "es"), /href="\/es\/examen-practica-cdl"/);
  const urls = ["", "/es", "/zh", "/ru", "/bn"].map(prefix => prefix + "/nyc-food-protection-practice-test");
  for (const url of urls) {
    const html = header(url, "es");
    for (const link of urls.filter(link => link !== url)) assert.ok(html.includes(`href="${link}"`), url + " links to " + link);
    assert.ok(html.includes("Русский") && html.includes("বাংলা"));
    const lang = url === urls[0] ? "en" : url.split("/")[1];
    const label = require("../i18n/index.ts").TEST_LANGUAGES.find(l => l.code === lang).label;
    assert.ok(html.includes(`<details lang="${lang}"`), url);
    assert.ok(html.match(/<strong aria-current="page"[^>]*>[^<]+<\/strong>/)?.[0].includes(`>${label}</strong>`), url);
  }
  assert.doesNotMatch(header("/cdl-practice-test", "es"), /Русский|বাংলা/);
});

test("Hungarian catalog and search labels preserve localized landings and identify English-only exams", () => {
  const html = renderToStaticMarkup(React.createElement(TestCatalogStatic, { region: "HU", localOnly: true, lang: "hu" }));
  assert.match(html, /Magyarországi engedélyek és szakmai vizsgák/);
  assert.match(html, /href="\/hu\/kresz-teszt"[^>]*>KRESZ teszt B kategória/);
  assert.match(html, /GKI elméleti vizsga \(angolul\)/);
  assert.doesNotMatch(html, /Hungary licences|European driving theory tests|Hungary KRESZ|IT certifications|\+\d+ more/);
  const fishing = getCatalogEntry("huhorgasz");
  assert.equal(catalogName(fishing, "hu"), "Állami horgászvizsga teszt");
  assert.equal(catalogOrg(fishing, "hu"), "MOHOSZ · Állami horgászvizsga");
  assert.equal(catalogName(fishing, "en"), fishing.name);
});

test("the test switcher shows Hungarian progress and names without English controls", () => {
  language = "hu";
  const html = renderToStaticMarkup(React.createElement(TestSearchSheet, { open: true, onOpenChange: () => {} }));
  assert.match(html, /Teszt keresése/);
  assert.match(html, /Állami horgászvizsga teszt/);
  assert.match(html, /5 kérdés megtanulva · 2 teszt kitöltve/);
  assert.doesNotMatch(html, /Your tests|Find a test|Browse every test|Hungary State/);
});

test("a localized trending query finds its own exam first, including KRESZ B and motorcycle", () => {
  for (const exam of TEST_CATALOG.filter((e) => regionOfTest(e.id) === "HU")) {
    const query = catalogName(exam, "hu");
    const result = searchAllTests(query, "HU");
    assert.equal(result.hits[0]?.key, exam.id, query);
    assert.ok(!result.partial, query);
  }
});

test("both menus on a teacher's class page use the interface language", () => {
  const { navigationCopy } = require("../i18n/navigation.ts");
  for (const { code } of LANGUAGES) {
    const c = navigationCopy(code);
    const html = header("/teach/classes/K7M2P", code, "teacher");
    assert.ok(html.includes(c.switchClass("A&amp;B")), code);
    assert.match(html, /href="\/teach\/new"/);
    for (const key of ["allClasses", "newClass", "yourClasses", "settings", "signOut"]) {
      assert.ok(html.includes(c[key]), code + " " + key);
      if (code !== "en") assert.notEqual(c[key], navigationCopy("en")[key], code + " " + key);
    }
    if (code !== "en") assert.doesNotMatch(html, /Switch class, currently|Your account|Your classes/);
  }
});

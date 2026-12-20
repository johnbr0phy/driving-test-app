require("tsx/cjs");
const assert = require("node:assert/strict");
const { test } = require("node:test");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { createT } = require("../i18n/index.ts");
const { pageLanguage, testPageLanguage } = require("../lib/pageLanguage.ts");
const { TEST_CATALOG, getCatalogEntry } = require("../lib/testCatalog.ts");
const { regionOfTest } = require("../lib/region.ts");
const { searchAllTests } = require("../lib/testSearch.ts");
const { catalogName, catalogOrg } = require("../components/home/catalogLabels.ts");

global.React = React;
let path, language, teacher;
function mock(name, exports) {
  const filename = require.resolve(name);
  require.cache[filename] = { filename, id: filename, loaded: true, exports };
}
mock("next/navigation", { useRouter: () => ({}), usePathname: () => path });
mock("../contexts/LanguageContext", {
  useTranslation: () => ({ language, preferredLanguage: language, t: createT(language) }),
});
mock("../contexts/AuthContext", { useAuth: () => ({ user: teacher ? { uid: "teacher" } : null }) });
mock("../hooks/useThemePath", { useThemePath: () => path });
mock("../hooks/useIsPremium", { useIsPremium: () => ({ isPremium: false }) });
mock("../components/TeachLink", { useTeaches: () => teacher, useStudentClass: () => null });
mock("../components/DailyRank", { useRankChipVisible: () => false });
mock("../components/AdminLink", { AdminLink: () => null });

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

function header(url, preferred, teaches = false) {
  path = url;
  language = testPageLanguage(url, preferred ?? "en", {}, null) ??
    pageLanguage(url, preferred ?? "en", !!preferred);
  teacher = teaches;
  return renderToStaticMarkup(React.createElement(SiteHeader));
}

test("Hungarian tabs and labels render in the initial header, including the classes variant", () => {
  const home = header("/hu");
  assert.match(home, /TESZTEK/);
  assert.match(home, /TANÍTÁS/);
  assert.match(home, /Bejelentkezés/);
  assert.match(home, /Tigertest kezdőlap/);
  assert.doesNotMatch(home, /TESTS|TEACH|Sign in/);
  const classes = header("/hu", "hu", true);
  assert.match(classes, /OSZTÁLYOK/);
  assert.match(classes, /Fiókod/);
  assert.doesNotMatch(classes, /CLASSES|Your account/);
  assert.match(header("/hu", "en"), /TESTS/);
  assert.match(header("/br"), /ENSINAR/);
});

test("Hungarian translated and native exam pages use the right name even with an English preference", () => {
  assert.match(header("/hu/kresz-teszt", "en"), /Tesztváltás, jelenlegi teszt: KRESZ teszt/);
  assert.match(header("/horgaszvizsga/dashboard", "en"), /Tesztváltás, jelenlegi teszt: Horgászvizsga/);
  const runner = renderToStaticMarkup(React.createElement(FocusBar, { title: "Teszt", exitHref: "/", confirmExit: true }));
  assert.match(runner, /aria-label="Kilépés"/);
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

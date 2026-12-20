require("tsx/cjs");
const test = require("node:test");
const assert = require("node:assert/strict");
global.React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { LANGUAGES, createT } = require("../i18n/index.ts");
const { accountCopy, accountError, isTeachOrQuizDestination } = require("../i18n/account.ts");

function mock(name, exports) {
  const filename = require.resolve(name);
  require.cache[filename] = { filename, id: filename, loaded: true, exports };
}

let language, redirect;
mock("../contexts/LanguageContext", {
  useTranslation: () => ({ language, t: createT(language) }),
});
mock("next/navigation", {
  useRouter: () => ({}),
  useSearchParams: () => new URLSearchParams({ redirect }),
});
mock("../contexts/AuthContext", { useAuth: () => ({ user: null }) });
mock("../hooks/useIsNativeApp", { useIsNativeApp: () => false });
mock("../hooks/useAccountNavigation", { useAccountNavigation: () => ({ ready: false }) });
mock("../store/useStore", { useStore: (select) => select({ isGuest: true }) });
mock("../lib/firebase", {});

const { default: login } = require("../app/login/page.tsx");
const { default: signup } = require("../app/signup/page.tsx");

test("Teach and quiz authentication localizes consent and keeps the user's destination", () => {
  for (const { code } of LANGUAGES) {
    language = code;
    const copy = accountCopy[code];
    const t = createT(code);
    for (redirect of ["/teach/new?exam=cna", "/teach/invite/sample", "/q/ABCD23/report"]) {
      const create = renderToStaticMarkup(React.createElement(signup)).replaceAll("&#x27;", "'");
      const enter = renderToStaticMarkup(React.createElement(login)).replaceAll("&#x27;", "'");
      assert.ok(enter.includes(copy.login), code);
      assert.ok(enter.includes(`/signup?redirect=${encodeURIComponent(redirect)}`), code);
      assert.ok(create.includes(copy.signup), code);
      assert.ok(create.includes(`/login?redirect=${encodeURIComponent(redirect)}`), code);
      assert.ok(create.includes(copy.consent), code);
      assert.ok(create.includes(t("footer.privacyPolicy")), code);
      assert.ok(create.includes(copy.terms), code);
      assert.equal(create.match(/href="\/privacy"/g).length, 2);
      assert.equal(create.match(/href="\/terms"/g).length, 1);
      assert.match(create, /13.*16/);
      assert.doesNotMatch(enter + create, /driving test|your@email/);
      if (code !== "en") assert.doesNotMatch(create, /By creating an account|I agree to receive/);
    }
  }
});

test("localized provider errors keep actionable details without raw provider text", () => {
  assert.equal(accountError({ code: "auth/wrong-password" }, "loginError"), "invalid");
  assert.equal(accountError({ code: "auth/network-request-failed" }, "resetError"), "network");
  assert.equal(accountError({ code: "auth/email-already-in-use" }, "signupError"), "exists");
  assert.equal(accountError(new Error("provider message"), "googleError"), "googleError");
  assert.equal(isTeachOrQuizDestination("/create"), true);
  assert.equal(isTeachOrQuizDestination("/quizzes"), true);
  assert.equal(isTeachOrQuizDestination("/teaching"), false);
  assert.equal(isTeachOrQuizDestination("/dmv/dashboard"), false);
  assert.equal(isTeachOrQuizDestination(null), false);
});

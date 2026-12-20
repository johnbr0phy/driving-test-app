const { test } = require("node:test");
const assert = require("node:assert/strict");
require("tsx/cjs");
const { recoveryUrl, recoveryEligible, CHECKOUT_RECOVERY_KEY } = require("../lib/checkoutRecovery.ts");
const fs = require("node:fs");

const user = { emailConsent: true, emailsSent: [] };

test("recovery url: only Stripe links that have not expired", () => {
  const now = 1_800_000_000;
  const s = (url, expires_at = now + 100) => ({ after_expiration: { recovery: { url, expires_at } } });
  assert.equal(recoveryUrl(s("https://buy.stripe.com/r/live_abc"), now), "https://buy.stripe.com/r/live_abc");
  assert.equal(recoveryUrl(s("https://evil.example/r"), now), null);
  assert.equal(recoveryUrl(s("http://buy.stripe.com/r"), now), null);
  assert.equal(recoveryUrl(s("https://buy.stripe.com/r/live_abc", now - 1), now), null);
  assert.equal(recoveryUrl({}, now), null);
});

test("eligibility follows campaign rules and sends once", () => {
  assert.equal(recoveryEligible(user, "a@b.com"), true);
  assert.equal(recoveryEligible({ ...user, emailConsent: false }, "a@b.com"), false);
  assert.equal(recoveryEligible({}, "a@b.com"), false);
  assert.equal(recoveryEligible({ ...user, unsubscribed: true }, "a@b.com"), false);
  assert.equal(recoveryEligible({ ...user, subscription: { isPremium: true } }, "a@b.com"), false);
  assert.equal(recoveryEligible({ ...user, language: "es" }, "a@b.com"), true);
  assert.equal(recoveryEligible({ ...user, language: "invalid" }, "a@b.com"), false);
  assert.equal(recoveryEligible({ ...user, language: "en" }, "a@b.com"), true);
  assert.equal(recoveryEligible({ ...user, emailsSent: [CHECKOUT_RECOVERY_KEY] }, "a@b.com"), false);
  assert.equal(recoveryEligible(user, "x@johnbrophy.net"), false);
  assert.equal(recoveryEligible(user, null), false);
});

test("checkout turns recovery on for signed-in buyers only, webhook handles expiry", () => {
  const checkout = fs.readFileSync("app/api/stripe/checkout/route.ts", "utf8");
  assert.match(checkout, /isGuest \? \{\} : \{ after_expiration: \{ recovery: \{ enabled: true \} \} \}/);
  const webhook = fs.readFileSync("app/api/stripe/webhook/route.ts", "utf8");
  assert.match(webhook, /case 'checkout\.session\.expired'/);
});

test("receipts, guest instructions and recovery render localized copy across every interface language", () => {
  const { parse } = require("next/dist/compiled/node-html-parser");
  const { createT, LANGUAGES } = require("../i18n/index.ts");
  const { voiceFor } = require("../lib/email-voice.ts");
  const { purchaseInbox, recoveryInbox } = require("../lib/checkoutEmailCopy.ts");
  const { checkoutRecoveryEmail, purchaseWelcomeHtml, EMAIL_TEMPLATES } = require("../lib/email-templates.ts");
  const link = "https://www.tigertest.io/login/link#s=example&t=token";
  const url = "https://buy.stripe.com/r/example?one=1&two=2";
  const guest = { email: "<unsafe>&@example.com", createdForGuest: true, signInLink: link };
  function check(html, lang, inbox, service) {
    const dom = parse(html);
    assert.equal(dom.querySelector("html").getAttribute("lang"), lang);
    assert.equal(dom.querySelector("title").text, inbox.subject);
    assert.equal(dom.querySelector("[data-email-preheader]").text, inbox.preheader);
    assert.equal(html.includes("{{unsubscribeToken}}"), !service);
    assert.doesNotMatch(html, /<unsafe>|undefined/);
    if (lang !== "en") {
      assert.doesNotMatch(dom.text, /Your checkout|Your Premium|Finish checking out|Forgot password|Your purchase|Sign In to Tigertest|Privacy Policy|were already free|Thanks,|Practice tests|Your stats page/);
    }
    return dom;
  }
  for (const { code: lang } of LANGUAGES) {
    assert.equal(recoveryEligible({ ...user, language: lang }, "learner@example.com"), true);
    for (const id of ["dmv", "huhorgasz", "gre", "sat", undefined]) {
      const voice = voiceFor(id);
      check(EMAIL_TEMPLATES.purchaseWelcome(voice, lang), lang, purchaseInbox(voice, lang), true);
      const recovery = check(checkoutRecoveryEmail(voice, url, lang), lang, recoveryInbox(voice, lang), false);
      assert.ok(recovery.querySelectorAll("a").some(a => a.getAttribute("href") === url));
      if (voice.hasPremium) assert.ok(recovery.querySelectorAll("li").length > 0);
    }
    const voice = voiceFor("dmv");
    const receipt = purchaseInbox(voice, lang);
    const linked = check(purchaseWelcomeHtml(voice, { lang, guest }), lang, receipt, true);
    assert.match(linked.text, /7/);
    assert.ok(linked.querySelectorAll("a").some(a => a.getAttribute("href") === link));
    const existing = check(purchaseWelcomeHtml(voice, { lang, guest: { email: guest.email, createdForGuest: false } }), lang, receipt, true);
    assert.ok(existing.text.includes(guest.email));
    if (lang !== "en") {
      const resetLabel = createT(lang)("common.forgotPassword");
      assert.ok(linked.text.includes(resetLabel));
      assert.ok(!existing.text.includes(resetLabel));
    }
  }
});

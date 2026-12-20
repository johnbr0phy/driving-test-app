// Gift Premium (lib/gift.ts): the form rules, delivery timing and the claim
// link, plus the wiring a gift needs (webhook branch, hourly cron, watchdog).
require("tsx/cjs");
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const { parseGiftRequest, giftDue, giftClaimUrl, parseGiftHash, normalizeGiftCode, formatGiftCode, GIFT_CODE_ALPHABET, localSendAt, cleanGiftText, GIFT_MESSAGE_MAX } = require("../lib/gift.ts");

const NOW = Date.parse("2026-12-05T15:00:00Z");
const DAY = 86_400_000;
const base = { recipientEmail: " Sam@Example.com ", fromName: "Mum", message: "Good luck!" };

test("a valid gift is cleaned and sends now by default", () => {
  const r = parseGiftRequest(base, NOW);
  assert.ok(r.ok);
  assert.strictEqual(r.gift.recipientEmail, "sam@example.com");
  assert.strictEqual(r.gift.sendNow, true);
  assert.strictEqual(r.gift.sendAt, new Date(NOW).toISOString());
});

test("the form needs an email and the buyer's name", () => {
  assert.strictEqual(parseGiftRequest({ ...base, recipientEmail: "nope" }, NOW).ok, false);
  assert.strictEqual(parseGiftRequest({ ...base, fromName: "  " }, NOW).ok, false);
});

test("a picked date is kept, too far ahead is refused, the past sends now", () => {
  const xmas = new Date(NOW + 20 * DAY).toISOString();
  const r = parseGiftRequest({ ...base, sendNow: false, sendAt: xmas }, NOW);
  assert.ok(r.ok && r.gift.sendAt === xmas && r.gift.sendNow === false);
  assert.strictEqual(parseGiftRequest({ ...base, sendNow: false, sendAt: new Date(NOW + 200 * DAY).toISOString() }, NOW).ok, false);
  const past = parseGiftRequest({ ...base, sendNow: false, sendAt: new Date(NOW - DAY).toISOString() }, NOW);
  assert.ok(past.ok && past.gift.sendAt === new Date(NOW).toISOString());
  assert.strictEqual(parseGiftRequest({ ...base, sendNow: false, sendAt: "soon" }, NOW).ok, false);
});

test("buyer text loses markup and is capped", () => {
  assert.strictEqual(cleanGiftText("<b>Hi</b>\u0007 there", 60), "bHi/b there");
  assert.strictEqual(cleanGiftText("a\n\n\n\nb", 60, true), "a\n\nb");
  assert.strictEqual(cleanGiftText("x".repeat(500), GIFT_MESSAGE_MAX, true).length, GIFT_MESSAGE_MAX);
});

test("a gift is due only when paid, unsent and its time has come", () => {
  const at = new Date(NOW - 1000).toISOString();
  assert.strictEqual(giftDue({ status: "paid", sendAt: at, deliveredAt: null }, NOW), true);
  assert.strictEqual(giftDue({ status: "paid", sendAt: new Date(NOW + 1000).toISOString(), deliveredAt: null }, NOW), false);
  assert.strictEqual(giftDue({ status: "pending", sendAt: at }, NOW), false);
  assert.strictEqual(giftDue({ status: "claimed", sendAt: at }, NOW), false);
  assert.strictEqual(giftDue({ status: "paid", sendAt: at, deliveredAt: at }, NOW), false);
});

test("the claim link is short, carries the code in the fragment and round-trips", () => {
  const url = giftClaimUrl("https://www.tigertest.io", "K7QM9XPDRT3W");
  assert.strictEqual(url, "https://www.tigertest.io/g#K7QM-9XPD-RT3W");
  assert.strictEqual(parseGiftHash(new URL(url).hash), "K7QM9XPDRT3W");
});

test("a typed code is forgiving about case, spaces and dashes, strict about the rest", () => {
  assert.strictEqual(normalizeGiftCode(" k7qm 9xpd-rt3w "), "K7QM9XPDRT3W");
  assert.strictEqual(formatGiftCode("K7QM9XPDRT3W"), "K7QM-9XPD-RT3W");
  assert.strictEqual(normalizeGiftCode("K7QM-9XPD-RT3"), null); // too short
  assert.strictEqual(normalizeGiftCode("K7QM-9XPD-RT3O"), null); // O is never in a code
  assert.ok(!/[01OIL]/.test(GIFT_CODE_ALPHABET));
});

test("a picked day is sent at 8am local time", () => {
  const iso = localSendAt("2026-12-25");
  const d = new Date(iso);
  assert.strictEqual(d.getHours(), 8);
  assert.strictEqual(d.getDate(), 25);
  assert.strictEqual(localSendAt("25/12/2026"), null);
});

test("gifts are wired into the webhook, the hourly cron and the watchdog", () => {
  const read = (p) => fs.readFileSync(path.join(__dirname, "..", p), "utf8");
  const webhook = read("app/api/stripe/webhook/route.ts");
  // The gift branch runs before any Premium is granted to the buyer.
  assert.ok(webhook.indexOf("isGiftSession(session)") < webhook.indexOf("resolveGuestBuyer(session)"));
  const vercel = JSON.parse(read("vercel.json"));
  assert.ok(vercel.crons.some((c) => c.path === "/api/cron/gift-delivery"));
  assert.match(read("lib/server/ownerWatch.ts"), /globalStats\/giftDelivery/);
  assert.match(read("app/api/cron/gift-delivery/route.ts"), /globalStats\/giftDelivery/);
  assert.match(read("app/privacy/page.tsx"), /<strong>Gifts\.<\/strong>/);
});

// Gift occasions (lib/giftOccasions.ts) and the season campaign.
const occ = require("../lib/giftOccasions.ts");

test("every market has a December or other gift season, and none gets two at once", () => {
  const regions = ["US","CA","UK","IE","AU","NZ","IN","PH","MY","SG","HK","AE","ZA","NG","KE","PK","SA","ES","PT","RO","SE","GR","DK","NO","HU","BE","FI","MT","DE","IT","FR","CH","PL","NL","AT"];
  for (const r of regions) assert.ok(occ.GIFT_OCCASIONS.some((o) => o.markets.includes(r)), `${r} has no gift occasion`);
  const xmas = occ.giftOccasion("christmas");
  for (const r of ["IN", "MY", "AE", "SA", "PK", "ES"]) assert.ok(!xmas.markets.includes(r), `${r} should not get Christmas`);
  assert.ok(occ.giftOccasion("reyes").markets.includes("ES"));
});

test("next dates: yearly ones roll over, moving ones come from the list", () => {
  assert.strictEqual(occ.nextOccasionDate(occ.giftOccasion("christmas"), "2026-12-05"), "2026-12-25");
  assert.strictEqual(occ.nextOccasionDate(occ.giftOccasion("christmas"), "2026-12-26"), "2027-12-25");
  assert.strictEqual(occ.nextOccasionDate(occ.giftOccasion("reyes"), "2026-12-05"), "2027-01-06");
  assert.strictEqual(occ.nextOccasionDate(occ.giftOccasion("diwali"), "2027-01-01"), "2027-10-29");
});

test("the /gift preset is the market's next season within 45 days", () => {
  assert.strictEqual(occ.upcomingOccasion("US", "2026-12-05").occasion.id, "christmas");
  assert.strictEqual(occ.upcomingOccasion("ES", "2026-12-05").occasion.id, "reyes");
  assert.strictEqual(occ.upcomingOccasion("IN", "2026-12-05"), null);
  assert.strictEqual(occ.upcomingOccasion("SG", "2027-01-10").occasion.id, "lunar-new-year");
  assert.strictEqual(occ.upcomingOccasion(null, "2026-12-05"), null);
});

test("a campaign is open from 14 to 4 days before its day, the December holidays from 17", () => {
  const ids = (d) => occ.openCampaigns(d).map((c) => c.occasion.id).sort();
  assert.deepStrictEqual(ids("2026-12-07"), []);
  assert.deepStrictEqual(ids("2026-12-08"), ["christmas"]);
  assert.deepStrictEqual(ids("2026-12-21"), ["christmas"]);
  assert.deepStrictEqual(ids("2026-12-22"), []);
  assert.deepStrictEqual(ids("2026-12-23"), ["reyes"]);
  assert.deepStrictEqual(ids("2027-01-22"), []);
  assert.deepStrictEqual(ids("2027-01-23"), ["lunar-new-year"]);
  assert.deepStrictEqual(ids("2027-02-24"), ["eid", "hari-raya"]);
  assert.strictEqual(occ.giftCampaignKey("christmas", "2026-12-25"), "giftOccasion_christmas_2026");
});

test("a gift keeps a known occasion and drops an unknown one", () => {
  assert.strictEqual(parseGiftRequest({ ...base, occasion: "diwali" }, NOW).gift.occasion, "diwali");
  assert.strictEqual(parseGiftRequest({ ...base, occasion: "<script>" }, NOW).gift.occasion, null);
});

test("the season campaign is a gated, counted campaign cron", () => {
  const read = (p) => fs.readFileSync(path.join(__dirname, "..", p), "utf8");
  const vercel = JSON.parse(read("vercel.json"));
  assert.ok(vercel.crons.some((c) => c.path === "/api/cron/gift-occasions"));
  const route = read("app/api/cron/gift-occasions/route.ts");
  assert.match(route, /GIFT_CAMPAIGN === "send"/);
  assert.match(route, /isChildPath/);
  // Never to teachers (John, Dec 11 2026): class owners, co-teachers, teacher signups.
  assert.match(route, /listTeacherUids\(\)/);
  assert.match(route, /!teachers\.has\(u\.uid\)/);
  assert.match(route, /signupOrigin\?\.teacher !== true/);
  assert.match(read("lib/email-quota.ts"), /CAMPAIGN_CRON_COUNT = 11/);
  // Its own cap per run, and it stops before the function limit.
  assert.match(route, /GIFT_CRON_MAX_BATCH \?\? 500/);
  assert.match(route, /maxBatch: budget/);
  assert.match(route, /deadlineAt/);
  // Full records only for today's batch: loading everyone times out.
  assert.match(route, /slice\(0, GIFT_MAX_BATCH\)/);
  assert.doesNotMatch(route, /\bMAX_BATCH,/);
  const batch = read("lib/cron-email.ts");
  assert.match(batch, /opts\.maxBatch! : MAX_BATCH/);
  assert.match(batch, /stoppedForTime/);
});

test("every occasion has its tiger on the site and in email", () => {
  for (const id of [...occ.GIFT_OCCASIONS.map((o) => o.id), "general"]) {
    for (const p of [occ.giftTigerSrc(id), occ.giftTigerEmailPath(id)]) {
      assert.ok(fs.existsSync(path.join(__dirname, "..", "public", p)), `missing public${p}`);
    }
  }
  assert.strictEqual(occ.giftTigerSrc(null), "/tigers/gift/general.webp");
  assert.strictEqual(occ.giftTigerEmailPath("nope"), "/email/gift/general.png");
});

test("the December gift season is worded as the holidays, never Christmas", () => {
  const xmas = occ.giftOccasion("christmas");
  assert.strictEqual(occ.occasionWording(xmas).forLabel, "this holiday season");
  assert.strictEqual(occ.occasionWording(occ.giftOccasion("diwali")).forLabel, "for Diwali");
  const t = require("../lib/email-templates.ts");
  assert.strictEqual(t.giftSeasonSubject(occ.occasionWording(xmas).forLabel), "Give Tigertest Premium this holiday season 🎁");
  const season = t.giftSeasonEmail({ id: "dmv", shortName: "DMV" }, { id: "christmas", dateLabel: "Friday, December 25", ...occ.occasionWording(xmas) });
  assert.match(season, /HOLIDAY GIFTS/);
  // The season email uses the /gift pitch and unlocks list (lib/gift.ts).
  const { GIFT_PITCH, GIFT_UNLOCKS } = require("../lib/gift.ts");
  assert.ok(season.includes(GIFT_PITCH), "season email opens with the /gift pitch");
  for (const u of GIFT_UNLOCKS) assert.ok(season.includes(u), `season email lists: ${u}`);
  assert.match(season, /Happy holidays,/);
  const gift = { occasion: "christmas", fromName: "Mum", recipientName: "Sam", recipientEmail: "sam@example.com", message: "", claimUrl: "https://www.tigertest.io/g#K7QM-9XPD-RT3W", code: "K7QM9XPDRT3W", sendDateLabel: null };
  assert.strictEqual(t.giftRecipientSubject(gift), "Mum gave you Tigertest Premium for the holidays 🎁");
  for (const html of [season, t.giftRecipientEmail(gift), t.giftReceiptEmail(gift)]) assert.doesNotMatch(html, /Christmas/);
});

test("gift subjects, receipts, delivery, refunds and campaigns respect every interface language", () => {
  const { LANGUAGES } = require("../i18n/index.ts");
  const { giftDateLabel } = require("../lib/gift.ts");
  const { giftEmailCopy } = require("../lib/giftEmailCopy.ts");
  const t = require("../lib/email-templates.ts");
  const { parse } = require("next/dist/compiled/node-html-parser");
  for (const { code: lang } of LANGUAGES) {
    const copy = giftEmailCopy(lang);
    const sendDateLabel = giftDateLabel("2026-12-24T23:05:00Z", "Europe/Budapest", lang);
    if (lang === "hu") assert.match(sendDateLabel, /december 25/);
    const c = { lang, fromName: "M & N", recipientName: "A", recipientEmail: "a@example.com",
      message: "A < B\n& C", claimUrl: "https://www.tigertest.io/g#K7QM-9XPD-RT3W", code: "K7QM9XPDRT3W", sendDateLabel };
    const check = (html, subject, marketing = false) => {
      const doc = parse(html);
      assert.equal(doc.querySelector("html").getAttribute("lang"), lang);
      assert.equal(doc.querySelector("title").text, subject);
      assert.equal(html.includes("{{unsubscribeToken}}"), marketing);
      if (lang !== "en") assert.doesNotMatch(doc.text, /gift code|your gift|claim your|already had|unsubscribe|privacy policy|what premium unlocks|your next study step/i);
    };
    const receipt = t.giftReceiptEmail(c);
    check(receipt, t.giftReceiptSubject(c));
    check(t.giftRefundedEmail(c), t.giftRefundedSubject(lang));
    assert.ok(receipt.includes(sendDateLabel));
    assert.ok(receipt.includes("A &lt; B<br>&amp; C"));
    assert.ok(receipt.includes("K7QM-9XPD-RT3W"));
    if (copy) assert.ok(t.giftReceiptEmail({ ...c, sendDateLabel: null }).includes(copy.now));
    for (const o of occ.GIFT_OCCASIONS) {
      const gift = { ...c, occasion: o.id };
      const html = t.giftRecipientEmail(gift);
      check(html, t.giftRecipientSubject(gift));
      assert.ok(html.includes("A &lt; B<br>&amp; C"));
      assert.ok(html.includes("utm_campaign=gift#K7QM-9XPD-RT3W"));
      if (copy) {
        assert.ok(copy.greeting[o.id]);
        assert.ok(html.includes(copy.greeting[o.id]));
        assert.ok(html.includes(copy.claim));
      }
      if (!o.markets.length) continue;
      const campaign = { ...occ.occasionWording(o), lang, id: o.id, dateLabel: sendDateLabel };
      const season = t.giftSeasonEmail({ id: "dmv", shortName: "DMV" }, campaign);
      check(season, t.giftSeasonSubject(campaign.forLabel, lang, o.id), true);
      assert.ok(season.includes(`/gift?occasion=${o.id}&utm_source=`));
      if (copy) assert.ok(season.includes(copy.send));
    }
  }
});

test("the homepage tiger links to /gift only in a market's gift season", () => {
  const at = (r, d) => occ.homeSeasonTiger(r, d);
  assert.strictEqual(at("US", "2026-11-24"), null);
  assert.deepStrictEqual(at("US", "2026-11-25"), { src: "/tigers/gift/christmas.webp", href: "/gift?occasion=christmas&from=home", occasion: "christmas" });
  assert.strictEqual(at("UK", "2026-12-25").occasion, "christmas");
  assert.strictEqual(at("US", "2026-12-26"), null);
  assert.strictEqual(at("ES", "2026-12-26").occasion, "reyes");
  assert.strictEqual(at("SG", "2027-01-20").occasion, "lunar-new-year");
  assert.strictEqual(at("IN", "2027-10-10").occasion, "diwali");
  assert.strictEqual(at("IN", "2026-12-10"), null);
});

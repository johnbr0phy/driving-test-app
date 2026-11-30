// Web mentions on /admin (lib/webMentionFilter.ts): parasite SEO files on
// hijacked sites are dropped, tracking params and markdown citations removed.
require("tsx/cjs");
const test = require("node:test");
const assert = require("node:assert");
const { isSpamMention, cleanMentionUrl, cleanMentionSummary } = require("../lib/webMentionFilter.ts");

const SPAM = "https://hacked-university.example.edu/form-library/threads/_pdfs/Some_Practice_Test.pdf?utm_source=openai";

test("parasite SEO PDFs and files are spam", () => {
  assert.strictEqual(isSpamMention(SPAM), true);
  assert.strictEqual(isSpamMention("https://example.edu/files/guide.PDF"), true);
  assert.strictEqual(isSpamMention("https://example.gov/_pdfs/x"), true);
  assert.strictEqual(isSpamMention("javascript:alert(1)"), true);
  assert.strictEqual(isSpamMention("not a url"), true);
});

test("real posts are kept", () => {
  assert.strictEqual(isSpamMention("https://www.reddit.com/r/driving/comments/abc/tigertest/"), false);
  assert.strictEqual(isSpamMention("https://blog.example.com/?utm_source=openai"), false);
});

test("utm params and markdown citations are stripped", () => {
  assert.strictEqual(cleanMentionUrl("https://blog.example.com/?utm_source=openai"), "https://blog.example.com/");
  assert.strictEqual(cleanMentionUrl("https://a.com/p?id=2&utm_medium=x"), "https://a.com/p?id=2");
  assert.strictEqual(
    cleanMentionSummary("November posts cover 212 exams. ([blog.example.com](https://blog.example.com/?utm_source=openai))"),
    "November posts cover 212 exams.",
  );
});

test("parseMentions drops spam and mergeMentions drops saved spam", () => {
  const { parseMentions, mergeMentions } = require("../lib/server/webMentions.ts");
  const found = parseMentions(`${SPAM} | Hacked University | | Lists Tigertest notary tests\nhttps://blog.example.com/?utm_source=openai | A Blog | | Posts ([blog.example.com](https://blog.example.com/))`);
  assert.deepStrictEqual(found.map((m) => m.url), ["https://blog.example.com/"]);
  assert.strictEqual(found[0].summary, "Posts");
  const merged = mergeMentions([], [{ url: SPAM, site: "Hacked University", date: "", summary: "x", isNew: true }]);
  assert.strictEqual(merged.length, 0);
});

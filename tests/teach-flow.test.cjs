require("tsx/cjs");
const assert = require("node:assert/strict");
const { test } = require("node:test");
const { LANGUAGES } = require("../i18n/index.ts");
const { classErrorMessage } = require("../i18n/classErrors.ts");
const { teachOutreach } = require("../i18n/teachOutreach.ts");
const { ClassRequestError, teachFetch } = require("../lib/teachClient.ts");
const { classInviteCopy } = require("../lib/server/classInviteCopy.ts");
const { classInviteSubject, classInviteEmail } = require("../lib/email-templates.ts");
const { CLASS_INVITE_DAYS, MAX_CLASSES_PER_TEACHER, MAX_CO_TEACHERS } = require("../lib/classes.ts");
const { classPickerGroups } = require("../components/teach/classPicker.ts");
const { getCatalogEntry } = require("../lib/testCatalog.ts");

test("teachers can find native exams by their local and original names", () => {
  const exams = classPickerGroups("hu").flatMap(g => g.exams);
  const fishing = exams.find(e => e.id === "huhorgasz");
  assert.match(fishing.org, /horgászvizsga/);
  assert.ok(fishing.search.includes("horgászvizsga"));
  assert.ok(fishing.search.includes(getCatalogEntry(fishing.id).name.toLowerCase()));
  assert.match(exams.find(e => e.id === "hugki").name, /angolul/);
  assert.ok(exams.find(e => e.id === "dmv").stateRequired);
});

test("class failures use the sign-in, access, limit or localized action message", async (t) => {
  const response = { issue: "classLimit", error: "Server diagnostic" };
  t.mock.method(global, "fetch", async () => Response.json(response, { status: 400 }));
  await assert.rejects(teachFetch({ getIdToken: async () => "" }, "/api/classes"), (e) => {
    assert.ok(e instanceof ClassRequestError);
    assert.equal(e.issue, "classLimit");
    return true;
  });
  for (const { code } of LANGUAGES) {
    for (const [status, issue, expected] of [[401], [403], [404], [429], [400, "classLimit", MAX_CLASSES_PER_TEACHER],
      [400, "teacherLimit", MAX_CO_TEACHERS], [400, "ownerEmail"]]) {
      const err = new ClassRequestError(status, issue, "Server diagnostic");
      const message = classErrorMessage(err, code, "fallback");
      assert.ok(message && !/fallback|Server diagnostic|undefined/.test(message), code);
      if (expected) assert.ok(message.includes(String(expected)), code);
      if (code !== "en") assert.notEqual(message, classErrorMessage(err, "en", ""), code);
    }
    assert.equal(classErrorMessage(new Error("network"), code, "fallback"), "fallback");
    assert.equal(classErrorMessage(new ClassRequestError(500, null, "raw"), code, "fallback"), "fallback");
  }
});

test("co-teacher invitations follow the sender's language and keep escaped names, link, and expiry", () => {
  const opts = { className: "Lab <7>", inviterName: "A & B", examName: "Exam", school: "", url: "https://www.tigertest.io/teach/invite/code" };
  assert.equal(classInviteCopy("__proto__", "", ""), undefined);
  for (const { code } of LANGUAGES) {
    const translation = classInviteCopy(code, opts.inviterName, opts.className);
    const content = { ...opts, translation };
    const html = classInviteEmail(content);
    const subject = classInviteSubject(content);
    assert.ok(subject.includes(opts.inviterName) && subject.includes(opts.className), code);
    assert.ok(html.includes('<html lang="' + code + '">') && html.includes(opts.url + "?utm_"), code);
    assert.match(html, /Lab &lt;7&gt;/);
    assert.doesNotMatch(html, /Lab <7>|unsubscribeToken/);
    if (code !== "en") {
      assert.ok(translation.expiry.includes(String(CLASS_INVITE_DAYS)), code);
      assert.doesNotMatch(html, /Join as co-teacher|This is an account or service message|The link works once/);
      assert.notEqual(teachOutreach[code].requestTest, teachOutreach.en.requestTest);
    }
  }
});

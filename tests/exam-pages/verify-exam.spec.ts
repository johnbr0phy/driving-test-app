// The exam page check (Dec 15 2026). For each exam in EXAMS (comma separated ids, from
// scripts/new-exams.ts in CI) it opens the real pages on the dev server and fails when:
//   - the landing page or dashboard does not answer 200,
//   - a page throws or logs a console error,
//   - practice set 1 shows no question with answer choices,
//   - test 1 cannot be answered through to its results page.
// Screenshots of each step go to test-results/exam-pages/shots/<id>/ (a CI download).
// Plain browser checks: no AI and no network beyond the local dev server.
//
//   EXAMS=cfal2,nailtech-pa npm run verify:exams

import { test, expect, type Page } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { getExamById, examLandingPath } from "../../lib/exams";
import { getExamRoutes } from "../../lib/examRoutes";
import { stateLandingPath } from "../../lib/stateLandings";

const ids = (process.env.EXAMS ?? "").split(/[\s,]+/).filter(Boolean);
const SHOTS = "test-results/exam-pages/shots";

/** Console noise that is not the page's fault: requests this check blocks on purpose. */
const BLOCKED = /Failed to load resource|net::ERR_FAILED|ERR_BLOCKED_BY_CLIENT/;
/**
 * A known site-wide error, not an exam's: on the dev server about half of all page loads throw a
 * hydration mismatch in the root layout, where the first <Suspense> after <SyncNotice> should be
 * (app/layout.tsx). It came and went on the same pages between runs on PR #1308, on every exam.
 * It is logged as a GitHub warning, not counted. Any other hydration mismatch still fails.
 */
function knownLayoutMismatch(message: string): boolean {
  return /^Hydration failed/.test(message) && message.includes("<RootLayout>") && /<SyncNotice>\s*\n\s*\+\s*<Suspense fallback=\{null\}>/.test(message);
}

function watch(page: Page): string[] {
  const errors: string[] = [];
  page.on("pageerror", (e) => {
    if (knownLayoutMismatch(e.message)) console.log(`::warning::${page.url()}: known root layout hydration mismatch (not counted)`);
    else errors.push(`page error: ${e.message}`);
  });
  page.on("console", (m) => {
    if (m.type() === "error" && !BLOCKED.test(m.text())) errors.push(`console error: ${m.text()}`);
  });
  return errors;
}

test.beforeEach(async ({ page }) => {
  // The local dev server only. Accounts, payments, analytics and every other site are cut off.
  await page.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.hostname !== "127.0.0.1") return route.abort();
    if (url.pathname === "/api/question-bank") return route.continue();
    if (url.pathname.startsWith("/api/")) return route.fulfill({ json: {} });
    return route.continue();
  });
  await page.addInitScript(() => {
    if (!localStorage.getItem("driving-test-storage")) {
      localStorage.setItem("driving-test-storage", JSON.stringify({ version: 2, state: { isGuest: true, selectedState: "CA", language: "en" } }));
    }
  });
});

if (!ids.length) test("no exams to check", () => test.skip(true, "EXAMS is empty"));

for (const id of ids) {
  test(`${id}: pages load, a question shows and test 1 reaches results`, async ({ page }) => {
    const exam = getExamById(id);
    expect(exam, `${id} is not a v1 exam or state version in lib/exams.ts`).toBeTruthy();
    const routes = getExamRoutes(id);
    const landing = exam!.variantOf ? stateLandingPath(exam!) : examLandingPath(exam!);
    const dir = `${SHOTS}/${id}`;
    mkdirSync(dir, { recursive: true });
    const testId = routes.testIds[0];
    const testUrl = routes.test(testId);
    const results = routes.results(testId);
    const practice = routes.training(1);

    const errors = watch(page);
    const clean = (where: string) => expect(errors, `${where}: errors on the page`).toEqual([]);

    await test.step(`landing ${landing}`, async () => {
      const res = await page.goto(landing, { waitUntil: "domcontentloaded" });
      expect(res?.status(), `${landing} status`).toBe(200);
      await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();
      await page.waitForLoadState("load");
      await page.screenshot({ path: `${dir}/1-landing.png`, fullPage: true });
      clean(landing);
    });

    await test.step(`dashboard ${routes.dashboard}`, async () => {
      const res = await page.goto(routes.dashboard, { waitUntil: "domcontentloaded" });
      expect(res?.status(), `${routes.dashboard} status`).toBe(200);
      await expect(page.getByRole("heading").first()).toBeVisible();
      await page.waitForLoadState("load");
      await page.screenshot({ path: `${dir}/2-dashboard.png`, fullPage: true });
      clean(routes.dashboard);
    });

    // The dev server compiles the question API on first use. A cold compile takes about 15 seconds,
    // the page's own limit for that request (lib/fetchQuestionBank.ts), so compile it first.
    // The built site has no such step (Dec 22 2026).
    await test.step("compile the question API", async () => {
      const res = await page.request.post("/api/question-bank", { data: { kind: "v1", id }, timeout: 120_000 });
      expect(res.status(), "/api/question-bank status").toBe(200);
    });

    await test.step(`practice ${practice}`, async () => {
      const res = await page.goto(practice, { waitUntil: "domcontentloaded" });
      expect(res?.status(), `${practice} status`).toBe(200);
      const choices = page.locator("button[aria-pressed]");
      await expect(choices.first()).toBeVisible();
      expect(await choices.count(), `${practice}: answer choices`).toBeGreaterThanOrEqual(2);
      await page.screenshot({ path: `${dir}/3-practice.png`, fullPage: true });
      clean(practice);
    });

    await test.step(`test ${testUrl} to ${results}`, async () => {
      const res = await page.goto(testUrl, { waitUntil: "domcontentloaded" });
      expect(res?.status(), `${testUrl} status`).toBe(200);
      const open = page.locator('button[aria-pressed="false"]:not([aria-disabled="true"])');
      await expect(open.first()).toBeVisible();
      await page.screenshot({ path: `${dir}/4-test.png`, fullPage: true });
      // Choosing an answer locks the card and moves to the next question; the last one goes to
      // results. A locked card has no open choice, so wait for the next one to appear.
      const atResults = () => new URL(page.url()).pathname === results;
      let answered = 0;
      while (!atResults()) {
        expect(answered, `${testUrl}: still not at results after ${answered} answers`).toBeLessThan(300);
        if (await open.first().isVisible().catch(() => false)) {
          await open.first().click({ timeout: 10_000 }).catch(() => undefined);
          answered++;
        }
        await page.waitForTimeout(350);
      }
      expect(answered, `${testUrl}: answers given`).toBeGreaterThan(0);
      await expect(page.getByRole("heading").first()).toBeVisible();
      await page.waitForLoadState("load");
      await page.screenshot({ path: `${dir}/5-results.png`, fullPage: true });
      clean(results);
    });
  });
}

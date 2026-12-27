// The dashboard progress banner at each main stage in a real browser (Dec 23 2026): the line,
// one segment per step with the finished ones green, and nothing wider than a small phone.
// Runs with the default sample (EXAMS=ukhs2 in exam-pages.yml, when this check changes) and
// skips on ordinary new-exam runs. Pictures go to test-results/exam-pages/shots/banner/.
//
//   EXAMS=ukhs2 npm run verify:exams

import { test, expect } from "@playwright/test";
import { mkdirSync, readFileSync } from "node:fs";
import { examTrainingParts, getExamById } from "../../lib/exams";
import { examStepGroups } from "../../lib/examLocks";
import { getExamRoutes } from "../../lib/examRoutes";
import { heroLine } from "../../lib/heroCopy";

const SHOTS = "test-results/exam-pages/shots/banner";
const exam = getExamById("cfer")!;
const bank: { questionId: string; category: string }[] = JSON.parse(readFileSync("data/cbspd-cfer-questions.json", "utf8"));

/** A guest who answered the landing question and then finished the first `done - 1` rows. */
function saved(done: number) {
  const trainingSets: Record<number, { masteredIds: string[]; wrongQueue: string[] }> = {};
  const testAttempts: object[] = [];
  const idsOf = (categories: readonly string[]) => bank.filter((q) => categories.includes(q.category)).map((q) => q.questionId);
  const first = exam.trainingSets[0];
  const opener = { step: first.id, question: idsOf(first.categories)[0] };
  if (done > 0) trainingSets[first.id] = { masteredIds: [opener.question], wrongQueue: [] };
  const rows = examStepGroups(exam).flatMap((g) => [...g.parts.map((p) => ({ set: p.set })), ...g.testIds.map((testId) => ({ testId }))]);
  for (const row of rows.slice(0, Math.max(0, done - 1))) {
    if ("set" in row) trainingSets[row.set.id] = { masteredIds: idsOf(row.set.categories), wrongQueue: [] };
    else testAttempts.push({ testNumber: row.testId, state: exam.stateCode, attemptCount: 1, bestScore: 50, lastScore: 50, averageScore: 50, attempts: [] });
  }
  return { store: { version: 2, state: { isGuest: true, language: "en", trainingSets, testAttempts } }, opener: done > 0 ? opener : null };
}

test.skip(!(process.env.EXAMS ?? "").split(/[\s,]+/).includes("ukhs2"), "only with the sample exam");

const rowCount = examTrainingParts(exam).length + getExamRoutes(exam.id).testIds.length;
const questionCount = exam.trainingSets.reduce((sum, set) => sum + set.size, 0);
for (const width of [320, 402]) {
  for (const done of [0, 1, 3, 5, 9, 10]) {
    test(`banner at ${done} done, ${width}px wide`, async ({ page }) => {
      const total = done ? rowCount + 1 : rowCount;
      await page.setViewportSize({ width, height: 874 });
      await page.route("**/*", (route) => {
        const url = new URL(route.request().url());
        if (url.hostname !== "127.0.0.1") return route.abort();
        return url.pathname.startsWith("/api/") && url.pathname !== "/api/question-bank" ? route.fulfill({ json: {} }) : route.continue();
      });
      await page.addInitScript(({ store, opener }) => {
        localStorage.setItem("driving-test-storage", JSON.stringify(store));
        if (opener) localStorage.setItem("tigertest-first-question-1:cfer", JSON.stringify(opener));
      }, saved(done));
      await page.goto(getExamRoutes(exam.id).dashboard, { waitUntil: "domcontentloaded" });
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(heroLine(done, total));
      const bar = page.getByRole("progressbar").first();
      await expect(bar).toHaveAttribute("aria-valuenow", String(done));
      await expect(bar.locator("> span")).toHaveCount(total);
      await expect(bar.locator("> span.bg-green-600")).toHaveCount(done);
      const banner = bar.locator("xpath=../..");
      await expect(banner).toContainText(`${questionCount} questions`);
      if (done === 0) await expect(banner).toContainText("Welcome!");
      if (done <= 1) {
        const row = page.locator("#training-1-1 a");
        await expect(row).toContainText(`${done}/${exam.trainingSets[0].size} correct`);
        await expect(row).not.toContainText("test questions");
        await expect(banner.getByRole("link")).toHaveAttribute("href", getExamRoutes(exam.id).training(1));
      }
      if (done === total) await expect(banner.locator("a, button")).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      mkdirSync(SHOTS, { recursive: true });
      await page.waitForTimeout(1500); // The segments fill in one after another.
      await page.screenshot({ path: `${SHOTS}/${width}-${done}.png` });
    });
  }
}

import { test, expect } from "@playwright/test";
import { getTrainingSetQuestions } from "../../lib/testGenerator";
import { COMMUNITY_MIN_QUESTIONS } from "../../lib/communityStats";

test("DMV guests answer the original free rows with one paywall at every width", async ({ page, baseURL }) => {
  const questions = getTrainingSetQuestions(1, "CA").slice(0, COMMUNITY_MIN_QUESTIONS).map(q => ({
    questionId: q.questionId, question: q.question, explanation: q.explanation,
    options: [q.optionA, q.optionB, q.optionC, q.optionD], correctAnswer: [q.optionA, q.optionB, q.optionC, q.optionD]["ABCD".indexOf(q.correctAnswer)],
    errorRate: 55, total: 100, wrong: 55,
  }));
  await page.route("**/*", route => {
    const url = new URL(route.request().url());
    if (url.origin !== baseURL) return route.abort();
    if (url.pathname === "/api/community-stats") return route.fulfill({ json: { questions, totalUsers: 45 } });
    if (url.pathname.startsWith("/api/")) return route.fulfill({ json: {} });
    return route.continue();
  });
  await page.addInitScript(() => {
    document.cookie = "tt-consent=denied; path=/";
    localStorage.setItem("driving-test-storage", JSON.stringify({ version: 2, state: {
      isGuest: true, selectedState: "CA", language: "en", trainingSets: {},
      trainingAnswerHistory: [],
    } }));
  });
  await page.goto("/stats?tab=community");
  const unlock = page.getByRole("button", { name: "Unlock with Premium", exact: true });
  await expect(unlock).toBeVisible({ timeout: 90_000 });
  for (const width of [320, 390, 767, 768, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    await expect(page.locator('div[role="button"][aria-expanded]:visible')).toHaveCount(width < 768 ? 2 : 5);
    await expect(unlock).toHaveCount(1);
    await expect(page.getByRole("button", { name: /Last-Minute Prep/i })).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  await unlock.click();
  await expect(page.getByRole("dialog")).toBeVisible();
});

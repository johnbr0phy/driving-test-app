import { expect, test } from "@playwright/test";
import cnaQuestions from "../../data/cna-questions.json";
import { checkoutItemId } from "../../lib/checkoutSteps";
import { COMMUNITY_MIN_QUESTIONS } from "../../lib/communityStats";
import { lockedTrainingParts } from "../../lib/examLocks";
import { getExamById, trainingPartOf } from "../../lib/exams";

test("a CNA guest practices Common Mistakes from the dashboard and returns to the Stats tab after checkout", async ({ page, baseURL }) => {
  test.setTimeout(360_000);
  const exam = getExamById("cna")!;
  const locked = lockedTrainingParts(exam);
  const free = cnaQuestions.filter(q => exam.trainingSets.some(set =>
    set.categories.includes(q.category) &&
    !locked.some(p => p.set.id === set.id && p.part === trainingPartOf(set.id, q.questionId))
  ));
  // A synthetic ranking in reverse bank order. The first question must come
  // from this report, even for a new guest with no personal misses.
  const ranked = free.slice(0, COMMUNITY_MIN_QUESTIONS).reverse();
  expect(ranked).toHaveLength(COMMUNITY_MIN_QUESTIONS);
  const questions = ranked.map(({ questionId }, i) => ({
    questionId, wrong: 85 - i, total: 100, errorRate: 85 - i,
  }));
  const stats = "/cna/stats?tab=community";
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => {
    document.cookie = "tt-cc=US; path=/";
    document.cookie = "tt-consent=denied; path=/";
    if (localStorage.getItem("driving-test-storage")) return;
    localStorage.setItem("driving-test-storage", JSON.stringify({ version: 2, state: {
      isGuest: true, startedExams: ["cna"], language: "en", trainingAnswerHistory: [],
    } }));
  });
  await page.route("**/*", route => {
    const url = new URL(route.request().url());
    if (url.origin !== baseURL) return route.abort();
    if (!url.pathname.startsWith("/api/")) return route.continue();
    if (url.pathname === "/api/community-stats/exams") return route.fulfill({ json: { available: ["cna"] } });
    if (url.pathname === "/api/community-stats" && url.searchParams.get("exam") === "cna") {
      return route.fulfill({ json: { questions, totalUsers: 100 } });
    }
    if (url.pathname === "/api/price") return route.fulfill({ json: { amount: 9.99, currency: "usd", country: "US" } });
    if (url.pathname === "/api/stripe/checkout") {
      return route.fulfill({ json: { checkoutUrl: baseURL + stats + "&canceled=true" } });
    }
    return route.fulfill({ json: {} });
  });

  await page.goto("/cna/dashboard");
  const entry = page.getByRole("link", { name: /Common Mistakes/i });
  await expect(entry).toHaveAttribute("href", stats, { timeout: 90_000 });
  await expect(page.getByRole("button", { name: /Last-Minute Prep/i })).toHaveCount(0);
  await entry.click();
  await expect(page.getByRole("button", { name: "Common Mistakes", exact: true })).toHaveAttribute("aria-pressed", "true", { timeout: 120_000 });
  const prep = page.getByRole("button", { name: /Last-Minute Prep.*5 questions free/i });
  await expect(prep).toHaveAttribute("aria-expanded", "false", { timeout: 90_000 });
  const row = page.getByRole("button").filter({ hasText: ranked[0].question });
  await row.click();
  await expect(row).toHaveAttribute("aria-expanded", "true");
  await prep.click();
  await expect(row).toBeHidden();
  await prep.click();
  await expect(row).toHaveAttribute("aria-expanded", "true");
  await prep.click();
  const tomorrow = page.getByRole("button", { name: /My exam is tomorrow/i });
  await expect(tomorrow).toBeVisible({ timeout: 90_000 });
  await tomorrow.click();
  await expect(page.getByRole("heading", { name: ranked[0].question, exact: true })).toBeVisible();
  await expect(page.getByText("85% get this wrong", { exact: true }).filter({ visible: true })).toBeVisible();
  for (let i = 1; i <= 5; i++) {
    await expect(page.getByText(i + " / 5", { exact: true })).toBeVisible();
    const choice = page.locator('[role="group"][aria-labelledby] button[aria-pressed][aria-disabled]').first();
    await expect(choice).toHaveAttribute("aria-disabled", "false");
    await choice.click();
    await page.getByRole("button", { name: "Next Question", exact: true }).click();
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByRole("button", { name: /Unlock with Premium.*20 questions/i }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  const [checkout] = await Promise.all([
    page.waitForRequest(request => new URL(request.url()).pathname === "/api/stripe/checkout" && request.method() === "POST"),
    page.waitForEvent("domcontentloaded"),
    dialog.getByRole("button", { name: "Get Premium", exact: true }).click(),
  ]);
  const body = checkout.postDataJSON();
  expect(body).toMatchObject({ location: "cna_stats", returnPath: stats });
  // The prefixed item is valid for this checkout location. A local automated
  // browser never sends analytics, even when the buyer opens the real modal.
  expect(checkoutItemId("exam_cna_last_minute_prep", body.location)).toBe("exam_cna_last_minute_prep");
  expect(body.checkoutItem).toBeUndefined();
  await expect(page.getByRole("button", { name: "Common Mistakes", exact: true })).toHaveAttribute("aria-pressed", "true", { timeout: 90_000 });
});

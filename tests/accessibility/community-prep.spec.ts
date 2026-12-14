import { expect, test } from "@playwright/test";
import cnaQuestions from "../../data/cna-questions.json";
import { COMMUNITY_MIN_QUESTIONS } from "../../lib/communityStats";

const ranked = cnaQuestions.slice(0, COMMUNITY_MIN_QUESTIONS);
const stats = "/cna/stats?tab=community";
test.setTimeout(360_000);

test.beforeEach(async ({ page, baseURL }) => {
  const questions = ranked.map(({ questionId }, i) => ({
    questionId, wrong: 85 - i, total: 100, errorRate: 85 - i,
  }));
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

});

test("a guest uses one Common Mistakes list and its Stats checkout from the existing dashboard link", async ({ page }) => {
  await page.goto("/cna/dashboard");
  const entry = page.getByRole("link", { name: /Common Mistakes/i });
  await expect(entry).toHaveAttribute("href", stats, { timeout: 90_000 });
  await expect(page.getByRole("button", { name: /Last-Minute Prep/i })).toHaveCount(0);
  await entry.click();
  await expect(page.getByRole("button", { name: "Common Mistakes", exact: true })).toHaveAttribute("aria-pressed", "true", { timeout: 120_000 });
  const row = page.getByRole("button").filter({ hasText: ranked[0].question });
  await expect(row).toBeVisible({ timeout: 90_000 });
  await expect(page.getByRole("button", { name: /Last-Minute Prep/i })).toHaveCount(0);
  await row.click();
  await expect(row).toHaveAttribute("aria-expanded", "true");
  const answer = page.getByRole("button").filter({ hasText: ranked[0].optionA });
  await answer.click();
  await expect(answer).toHaveAttribute("aria-pressed", "true");
  const upgrade = page.getByRole("button", { name: "Unlock with Premium", exact: true });
  await expect(upgrade).toHaveCount(1);
  await upgrade.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  const [checkout] = await Promise.all([
    page.waitForRequest(request => new URL(request.url()).pathname === "/api/stripe/checkout" && request.method() === "POST"),
    page.waitForEvent("domcontentloaded"),
    dialog.getByRole("button", { name: "Get Premium", exact: true }).click(),
  ]);
  const body = checkout.postDataJSON();
  expect(body).toMatchObject({ location: "cna_stats", returnPath: stats });
  await expect(page.getByRole("button", { name: "Common Mistakes", exact: true })).toHaveAttribute("aria-pressed", "true", { timeout: 90_000 });
});

test("full practice starts with the current miss and preserves the report when you go back", async ({ page }) => {
  // A CNA class grants full practice with no Firebase account or live payment.
  await page.addInitScript(() => {
    localStorage.setItem("tigertest-classes", JSON.stringify([{
      code: "TEST01", memberId: "local-fixture", examId: "cna",
      name: "Learner", className: "Local class", teacherName: "Teacher",
    }]));
  });
  await page.goto(stats);
  const start = page.getByRole("button", { name: "Last-Minute Prep", exact: true });
  await expect(start).toBeVisible({ timeout: 90_000 });
  const q = ranked[1];
  const row = page.getByRole("button").filter({ hasText: q.question });
  await row.click();
  const wrong = q.correctAnswer === "A" ? q.optionB : q.optionA;
  const answer = page.getByRole("button").filter({ hasText: wrong });
  await answer.click();
  await expect(answer).toHaveAttribute("aria-pressed", "true");
  await start.click();
  const round = page.getByRole("region", { name: "Last-Minute Prep" });
  await round.getByRole("button", { name: /I have 15 minutes.*10 questions/ }).click();
  await expect(round.getByRole("heading", { name: q.question, exact: true })).toBeVisible();
  await expect(round.getByText("84% get this wrong", { exact: true })).toBeVisible();
  const choices = round.locator("button[aria-pressed]");
  for (let i = 1; i <= 10; i++) {
    await expect(round.getByText(i + " / 10", { exact: true })).toBeVisible();
    await expect(choices.first()).toHaveAttribute("aria-disabled", "false");
    if (i === 1) await choices.filter({ hasText: wrong }).click();
    else await choices.first().click();
    await round.getByRole("button", { name: "Next Question" }).click();
  }
  await round.getByRole("button", { name: /Retry my mistakes/ }).click();
  await expect(round.getByRole("heading", { name: q.question, exact: true })).toBeVisible();
  await round.getByRole("button", { name: "Common Mistakes" }).click();
  await expect(start).toBeFocused();
  await expect(row).toHaveAttribute("aria-expanded", "true");
  await expect(answer).toHaveAttribute("aria-pressed", "true");
  const state = await page.evaluate(() => JSON.parse(localStorage.getItem("driving-test-storage")!).state);
  expect(state.trainingAnswerHistory).toEqual([]);
});

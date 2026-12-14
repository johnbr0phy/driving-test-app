import { expect, test } from "@playwright/test";
import cnaQuestions from "../../data/cna-questions.json";

test("a guest cancels from CNA Stats, retries the same offer and can dismiss it", async ({ page, baseURL }) => {
  test.setTimeout(180_000);
  const path = "/cna/stats";
  const attempts: Record<string, unknown>[] = [];
  await page.setViewportSize({ width: 390, height: 844 });
  await page.route("**/*", route => {
    const url = new URL(route.request().url());
    if (url.origin !== baseURL) return route.abort();
    if (!url.pathname.startsWith("/api/")) return route.continue();
    if (url.pathname === "/api/stripe/checkout") {
      const body = route.request().postDataJSON();
      attempts.push(body);
      return route.fulfill({ json: { checkoutUrl: baseURL + path + "?canceled=true" } });
    }
    if (url.pathname === "/api/price") return route.fulfill({ json: { amount: 9.99, currency: "usd", country: "US" } });
    if (url.pathname === "/api/community-stats/exams") return route.fulfill({ json: { available: [] } });
    return route.fulfill({ json: {} });
  });
  await page.addInitScript(ids => {
    if (localStorage.getItem("driving-test-storage")) return;
    localStorage.setItem("driving-test-storage", JSON.stringify({ version: 2, state: {
      isGuest: true, startedExams: ["cna"],
      trainingAnswerHistory: ids.map((questionId, i) => ({ questionId, isCorrect: i % 3 !== 0, answeredAt: new Date().toISOString() })),
    } }));
  }, cnaQuestions.slice(0, 7).map(q => q.questionId));

  await page.goto(path, { waitUntil: "domcontentloaded" });
  const buy = { name: "Get Premium", exact: true };
  const main = page.getByRole("main");
  await expect(main.getByText("57%")).toBeVisible({ timeout: 45_000 });
  await expect(main.getByText("5 more questions")).toBeVisible();
  await page.setViewportSize({ width: 1024, height: 900 });
  await expect(main.getByText("2 more questions")).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  await main.getByRole("button", { name: "Get Premium · $9.99", exact: true }).click();
  await page.getByRole("dialog").getByRole("button", buy).click();
  const retry = page.getByRole("complementary", { name: "Resume checkout" });
  await expect(retry).toContainText("CNA", { timeout: 45_000 });
  await expect(retry).toContainText("$9.99");
  await expect(page).toHaveURL(baseURL + path);
  expect(attempts).toHaveLength(1);
  expect(attempts[0]).toMatchObject({ location: "cna_stats", returnPath: path });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await Promise.all([
    page.waitForEvent("domcontentloaded"),
    retry.getByRole("button", { name: "Resume checkout" }).click(),
  ]);
  await expect(retry).toBeVisible({ timeout: 45_000 });
  expect(attempts).toEqual([attempts[0], attempts[0]]);
  await retry.getByRole("button", { name: "Keep practicing" }).click();
  await expect(retry).toBeHidden();
  await expect(main.getByText("57%")).toBeVisible();
});

test("a cancellation keeps the Community tab and resume card without URLSearchParams.size", async ({ page, baseURL }) => {
  test.setTimeout(180_000);
  const path = "/cna/stats?tab=community";
  await page.route("**/*", route => {
    const url = new URL(route.request().url());
    if (url.origin !== baseURL) return route.abort();
    if (!url.pathname.startsWith("/api/")) return route.continue();
    if (url.pathname === "/api/price") return route.fulfill({ json: { amount: 9.99, currency: "usd", country: "US" } });
    if (url.pathname === "/api/community-stats/exams") return route.fulfill({ json: { available: [] } });
    return route.fulfill({ json: {} });
  });
  await page.addInitScript(returnPath => {
    // Safari before 17 supported serialization but had no size getter.
    Reflect.deleteProperty(URLSearchParams.prototype, "size");
    if (!location.search.includes("canceled=true")) return;
    sessionStorage.setItem("tigertest-checkout-retry", JSON.stringify({
      at: Date.now(), guest: true, location: "cna_stats", itemId: "community_wrong_questions", returnPath,
    }));
  }, path);
  await page.goto(path + "&canceled=true", { waitUntil: "domcontentloaded" });
  await expect(page).toHaveURL(baseURL + path, { timeout: 45_000 });
  await expect(page.getByRole("complementary", { name: "Resume checkout" })).toContainText("CNA", { timeout: 45_000 });
  expect(await page.evaluate(() => sessionStorage.getItem("tigertest-checkout-retry"))).toBeNull();
});

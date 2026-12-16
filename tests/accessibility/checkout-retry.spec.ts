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

for (const exam of ["crcst", "dmv", "nclex"]) {
  test(`${exam} dashboard shares one prompt above the steps after cancellation`, async ({ page, baseURL }) => {
    test.setTimeout(180_000);
    const path = `/${exam}/dashboard`;
    await page.setViewportSize({ width: 390, height: 844 });
    await page.route("**/*", route => {
      const url = new URL(route.request().url());
      if (url.origin !== baseURL) return route.abort();
      if (!url.pathname.startsWith("/api/")) return route.continue();
      if (url.pathname === "/api/geo") return route.fulfill({ json: { country: "US" } });
      if (url.pathname === "/api/price") return route.fulfill({ json: { amount: 16.99, currency: "usd", country: "US" } });
      if (url.pathname === "/api/community-stats/exams") return route.fulfill({ json: { available: [] } });
      return route.fulfill({ json: {} });
    });
    await page.addInitScript(({ exam, path }) => {
      localStorage.setItem("driving-test-storage", JSON.stringify({ version: 2, state: {
        isGuest: true, selectedState: "CA", startedExams: [exam],
        trainingAnswerHistory: [{ questionId: "SPD-DEC-001", isCorrect: true, answeredAt: new Date().toISOString() }],
      } }));
      localStorage.setItem("tigertest-v2", JSON.stringify({ version: 1, state: { goals: { nclex: 70 } } }));
      if (location.search.includes("canceled=true")) {
        sessionStorage.setItem("tigertest-checkout-retry", JSON.stringify({
          at: Date.now(), guest: true, location: exam === "dmv" ? "dashboard" : exam + "_dashboard", returnPath: path,
        }));
      }
    }, { exam, path });
    const main = page.getByRole("main");
    const steps = main.getByRole("heading", { name: /complete all \d+ steps/i });
    const signup = main.locator('a[href^="/signup"]');
    const retry = page.getByRole("complementary", { name: "Resume checkout" });
    await page.goto(path + "?canceled=true", { waitUntil: "domcontentloaded" });
    await expect(page).toHaveURL(baseURL + path, { timeout: 45_000 });
    await expect(retry).toContainText("$16.99", { timeout: 45_000 });
    await expect(steps).toBeVisible();
    await expect(signup).toHaveCount(0);
    await expect(main.getByRole("button", { name: "Google" })).toHaveCount(0);
    await page.setViewportSize({ width: 320, height: 680 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await retry.getByRole("button", { name: "Keep practicing" }).click();
    await expect(retry).toBeHidden();
    await expect(signup).toHaveCount(0);
    await expect(steps).toBeVisible();

    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(signup).toBeVisible({ timeout: 45_000 });
    await expect(main.getByRole("button", { name: "Google" })).toBeVisible();
    await expect(retry).toHaveCount(0);
    await expect(steps).toBeVisible();
    if (exam === "crcst") await expect(main.getByText("Your answer is only saved on this browser")).toBeVisible();
  });
}

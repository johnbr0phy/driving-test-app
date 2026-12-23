import { expect, test } from "@playwright/test";
for (const arm of ["a", "d"]) {
  test(`national real estate ${arm}: resolve Alaska before interaction`, async ({ page, baseURL }) => {
    test.setTimeout(180_000);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.context().addCookies([{ name: "tt-consent", value: "denied", url: baseURL! }]);
    let openerRequests = 0;
    await page.route("**/*", route => {
      const url = new URL(route.request().url());
      if (url.origin !== baseURL) return route.abort();
      if (url.pathname === "/api/question-bank") {
        if (route.request().method() === "GET") openerRequests++;
        return route.continue();
      }
      if (url.pathname === "/real-estate-practice-test") {
        return route.continue({ headers: { ...route.request().headers(), "x-vercel-ip-country": "US", "x-vercel-ip-country-region": "AK" } });
      }
      if (url.pathname.startsWith("/api/")) return route.fulfill({ json: {} });
      return route.continue();
    });
    await page.goto("/real-estate-practice-test?layoutTest=" + arm, { waitUntil: "domcontentloaded" });
    const hero = page.locator(".try-card");
    const button = hero.locator(".try-options button").first();
    await expect(button).toBeEnabled({ timeout: 45_000 });
    await expect(hero.locator(arm === "a" ? ".try-caption" : ".landing-topic")).toContainText("Alaska");
    expect(openerRequests).toBe(0);
    const dashboard = "/real-estate/ak/dashboard";
    if (arm === "a") {
      const start = page.locator(".landing-try-start a");
      await expect(start).toHaveAttribute("href", dashboard);
      await start.click();
    } else {
      await button.click();
      const next = hero.getByRole("link", { name: "Keep going", exact: true });
      await expect(next).toHaveAttribute("href", dashboard);
      await next.click();
    }
    await expect(page).toHaveURL(baseURL + dashboard, { timeout: 45_000 });
    await expect(page.getByRole("main").getByText(/national version/i)).toHaveCount(0);
    if (arm === "d") {
      await expect(page.getByRole("main").getByText("Answer your first question")).toBeVisible({ timeout: 45_000 });
      await page.reload({ waitUntil: "domcontentloaded" });
      await expect(page.getByRole("main").getByText("Answer your first question")).toBeVisible({ timeout: 45_000 });
    }
  });
}

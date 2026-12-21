import { expect, test } from "@playwright/test";

for (const [exam, arm] of [["cdl", "c"], ["ged", "c"], ["cdl", "a"], ["cdl", "b"]]) {
  test(`${exam} ${arm}: only C waits for more practice before showing the save card`, async ({ page, baseURL }) => {
    test.setTimeout(180_000);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.context().addCookies([{ name: "tt-consent", value: "denied", url: baseURL! }]);
    await page.route("**/*", route => {
      const url = new URL(route.request().url());
      if (url.origin !== baseURL) return route.abort();
      if (url.pathname.startsWith("/api/") && url.pathname !== "/api/question-bank") return route.fulfill({ json: {} });
      return route.continue();
    });
    await page.goto(`/${exam}-practice-test?layoutTest=${arm}`, { waitUntil: "domcontentloaded" });
    await expect(page.locator(".try-card")).toHaveClass(/try-seen/, { timeout: 45_000 });
    await page.locator(".try-options button").first().click();
    const path = `/${exam}/dashboard`;
    const next = page.locator(".try-card").getByRole("link", { name: "Keep going", exact: true });
    await expect(next).toBeVisible();
    const signIn = page.locator("header").getByRole("link", { name: "Sign in", exact: true });
    const main = page.getByRole("main");
    const email = main.getByRole("link", { name: "Email", exact: true });
    const google = main.getByRole("button", { name: "Google", exact: true });
    if (arm === "c") {
      await expect(next).toHaveAttribute("href", path);
      await next.click();
      await expect(page).toHaveURL(baseURL + path, { timeout: 45_000 });
      for (const reload of [false, true]) {
        if (reload) await page.reload({ waitUntil: "domcontentloaded" });
        await expect(main.getByText("Answer your first question")).toBeVisible({ timeout: 45_000 });
        await expect(signIn).toHaveAttribute("href", `/login?redirect=${encodeURIComponent(path)}`);
        await expect(email).toHaveCount(0);
        await expect(google).toHaveCount(0);
        await expect(main.getByText("Start here", { exact: true })).toBeInViewport();
      }
      if (exam !== "cdl") return;
      await main.locator("#training-1-1 a").click();
      await main.locator('button[aria-pressed][aria-disabled="false"]').first().click({ timeout: 45_000 });
      await expect(main.getByRole("button", { name: "Next Question" })).toBeVisible();
      await page.locator(`header a[href="${path}"]`).click();
      await expect(main.getByText("Your 2 answers are only saved on this browser")).toBeVisible();
    } else {
      await expect(next).toHaveAttribute("href", new RegExp(`^/${exam}/practice/`));
      await page.goto(path, { waitUntil: "domcontentloaded" });
      await expect(main.getByText("Your answer is only saved on this browser")).toBeVisible({ timeout: 45_000 });
    }
    await expect(google).toBeVisible();
    await expect(email).toBeVisible();
    await expect(signIn).toHaveCount(0);
    await expect(main.getByRole("link", { name: "Sign in", exact: true })).toBeVisible();
  });
}

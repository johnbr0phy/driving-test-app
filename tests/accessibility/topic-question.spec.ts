import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("**/*", route => {
    const url = new URL(route.request().url());
    if (url.origin !== "http://127.0.0.1:3100") return route.abort();
    if (url.pathname.startsWith("/api/")) return route.fulfill({ json: {} });
    return route.continue();
  });
  await page.setViewportSize({ width: 390, height: 844 });
});

test("a topic answer offers the matching free drill and stays counted on a return visit", async ({ page }) => {
  test.setTimeout(180_000);
  await page.goto("/questions/teas/reading", { waitUntil: "domcontentloaded" });
  const card = page.locator(".try-card");
  await card.scrollIntoViewIfNeeded();
  // Wait for the interactive card to mount before clicking a server-rendered choice.
  await expect(card).toHaveClass(/try-seen/, { timeout: 60_000 });
  await card.locator("button[aria-pressed]").first().click();
  await expect(card.getByText(/Correct!|Not quite\./)).toBeVisible();
  await expect(card.getByRole("link", { name: "Keep going" })).toHaveAttribute("href", "/teas/practice/1?level=exam");
  await expect(card.getByText("Counted in your practice.")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  const seen = await page.evaluate(() => JSON.parse(localStorage.getItem("tigertest-v2")!).state.drills["teas:reading"].seen);
  expect(seen).toEqual(1);
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { level: 1 })).toContainText(/Reading/i);
  await expect(card).toHaveCount(0, { timeout: 60_000 });
});

test("a locked topic retains the printed questions and never opens a free drill in another subject", async ({ page }) => {
  await page.goto("/questions/teas/science", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { level: 1 })).toContainText(/Science/i);
  await expect(page.locator(".try-card")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Start practicing" })).toBeVisible();
});

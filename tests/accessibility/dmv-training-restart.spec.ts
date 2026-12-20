import { test, expect, type Page } from "@playwright/test";
import { getTrainingSetQuestions } from "../../lib/testGenerator";

test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });

async function openCompletedSet(page: Page, setId: number) {
  test.setTimeout(180_000);
  await page.route("**/*", route => {
    const url = new URL(route.request().url());
    if (url.origin !== "http://127.0.0.1:3100") return route.abort();
    if (url.pathname === "/api/geo") return route.fulfill({ json: { country: "US" } });
    if (url.pathname === "/api/question-bank") return route.continue();
    if (url.pathname.startsWith("/api/")) return route.fulfill({ json: {} });
    return route.continue();
  });
  const ids = getTrainingSetQuestions(setId, "CA").map(q => q.questionId);
  await page.addInitScript(({ id, masteredIds }) => {
    if (localStorage.getItem("driving-test-storage")) return;
    localStorage.setItem("driving-test-storage", JSON.stringify({ version: 2, state: {
      isGuest: true, selectedState: "CA", language: "en",
      trainingSets: { [id]: { masteredIds, wrongQueue: [] } },
    } }));
  }, { id: setId, masteredIds: ids });
  await page.goto(`/practice/${setId}`, { waitUntil: "domcontentloaded" });
  const retry = page.getByRole("button", { name: "Try Again", exact: true });
  await expect(retry).toBeVisible({ timeout: 75_000 });
  await retry.tap();
  return ids;
}

function savedSet(page: Page, setId: number) {
  return page.evaluate(id => JSON.parse(localStorage.getItem("driving-test-storage")!).state.trainingSets[id], setId);
}

for (const id of [3, 4]) {
  test(`DMV Set ${id} offers Premium before a guest loses saved progress`, async ({ page }) => {
    const ids = await openCompletedSet(page, id);
    const paywall = page.getByRole("dialog").filter({ hasText: /one-time payment/i });
    await expect(paywall).toBeVisible();
    expect(await savedSet(page, id)).toEqual({ masteredIds: ids, wrongQueue: [] });
    await paywall.getByRole("button", { name: "Close", exact: true }).tap();
    await expect(paywall).toBeHidden();
    const completion = page.getByRole("dialog");
    await expect(completion).toContainText("50/50");
    await expect(completion.getByRole("button", { name: "Try Again", exact: true })).toBeVisible();
    await expect(completion.getByRole("button", { name: "Reset", exact: true })).toHaveCount(0);
    expect(await savedSet(page, id)).toEqual({ masteredIds: ids, wrongQueue: [] });
  });
}

test("DMV Set 2 restarts for free after confirmation", async ({ page }) => {
  const ids = await openCompletedSet(page, 2);
  const reset = page.getByRole("button", { name: "Reset", exact: true });
  await expect(reset).toBeVisible();
  expect(await savedSet(page, 2)).toEqual({ masteredIds: ids, wrongQueue: [] });
  await reset.tap();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.locator("button[aria-pressed]")).toHaveCount(4);
  expect(await savedSet(page, 2)).toEqual({ masteredIds: [], wrongQueue: [] });
});

import { test, expect } from "@playwright/test";
import { getTrainingSetQuestions } from "../../lib/testGenerator";

test.beforeEach(async ({ page, baseURL }) => {
  await page.route("**/*", route => {
    const url = new URL(route.request().url());
    if (url.origin !== baseURL) return route.abort();
    if (url.pathname.startsWith("/api/")) return route.fulfill({ json: {} });
    return route.continue();
  });
  await page.setViewportSize({ width: 390, height: 844 });
});

test("DMV guest gets five questions, can retry mistakes and open Premium without changing progress", async ({ page }) => {
  const firstMiss = getTrainingSetQuestions(1, "CA")[0];
  const options = [firstMiss.optionA, firstMiss.optionB, firstMiss.optionC, firstMiss.optionD];
  const correct = options["ABCD".indexOf(firstMiss.correctAnswer)];
  await page.addInitScript(id => {
    document.cookie = "tt-consent=denied; path=/";
    localStorage.setItem("driving-test-storage", JSON.stringify({ version: 2, state: {
      isGuest: true, selectedState: "CA", language: "en", trainingSets: {},
      trainingAnswerHistory: [{ questionId: id, isCorrect: false, answeredAt: new Date().toISOString() }],
    } }));
  }, firstMiss.questionId);
  await page.goto("/stats?tab=community");
  const opener = page.getByRole("button", { name: /Last-Minute Prep.*5 questions free/ });
  await opener.click();
  await expect(page.getByText("Your scores stay the same.", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "My exam is tomorrow" }).click();
  const card = page.locator("section").filter({ has: opener });
  await expect(card.getByRole("heading")).toHaveText(firstMiss.question);
  for (let i = 0; i < 5; i++) {
    await expect(card.getByText(`${i + 1} / 5`, { exact: true })).toBeVisible();
    const pick = card.locator("button[aria-pressed]").first();
    await expect(pick).toHaveAttribute("aria-disabled", "false");
    if (i === 0 && (await pick.innerText()).includes(correct)) {
      await card.locator("button[aria-pressed]").nth(1).click();
    } else {
      await pick.click();
    }
    await card.getByRole("button", { name: "Next Question" }).click();
  }
  await expect(card.getByRole("button", { name: /Retry my mistakes/ })).toBeVisible();
  const buy = card.getByRole("button", { name: /Unlock with Premium.*20 questions/ });
  await expect(buy).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await buy.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await card.getByRole("button", { name: /Retry my mistakes/ }).click();
  await expect(card.getByRole("heading")).toHaveText(firstMiss.question);
  await opener.click();
  await expect(opener).toHaveAttribute("aria-expanded", "false");
  const state = await page.evaluate(() => JSON.parse(localStorage.getItem("driving-test-storage")!).state);
  expect(state.trainingAnswerHistory).toHaveLength(1);
  expect(state.trainingSets).toEqual({});
});

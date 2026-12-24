// Actual question-first landing -> dashboard -> reload on a narrow phone.
// Account roundtrips are covered using a fake Firestore in store-history-roundtrip.test.cjs.
import { test, expect } from "@playwright/test";
import { pickLandingTryQuestion } from "../../lib/landingTryQuestion";
import "../../lib/v2/banks/wasscemath";

test.skip(!(process.env.EXAMS ?? "").split(/[\s,]+/).includes("ukhs2"), "only with the sample exam");

const opener = pickLandingTryQuestion("/wassce-mathematics/dashboard")!;

for (const correct of [true, false]) {
  test(`D WASSCE ${correct ? "right" : "wrong"} answer survives dashboard and reload`, async ({ page }) => {
    await page.route("**/*", (route) => {
      const url = new URL(route.request().url());
      if (url.hostname !== "127.0.0.1") return route.abort();
      return url.pathname.startsWith("/api/") && url.pathname !== "/api/question-bank" ? route.fulfill({ json: {} }) : route.continue();
    });
    await page.goto("/wassce-mathematics-practice-test?layoutTest=d", { waitUntil: "domcontentloaded" });
    // The pulse class is set by the card's client-side IntersectionObserver.
    // Wait for real hydration before clicking a server-rendered option.
    await page.locator(".try-card").scrollIntoViewIfNeeded();
    await expect(page.locator(".try-card.try-seen")).toBeVisible();
    const buttons = page.locator(".try-options button");
    const picked = correct ? opener.correctIndex : (opener.correctIndex + 1) % opener.options.length;
    await buttons.nth(picked).click();
    await expect(page.getByText(correct ? "Correct!" : "Not quite.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Keep going" }).click();
    await expect(page).toHaveURL(/\/wassce-mathematics\/dashboard/);
    for (const reload of [false, true]) {
      if (reload) await page.reload({ waitUntil: "domcontentloaded" });
      await expect(page.getByRole("progressbar").first()).toHaveAttribute("aria-valuetext", "1/17");
      await expect(page.getByText("Answer your first question", { exact: true })).toHaveClass(/text-green-800/);
      await expect(page.getByText("Start here", { exact: true }).first()).toBeVisible();
      const credit = await page.evaluate(() => JSON.parse(localStorage.getItem("tigertest-v2")!).state.firstQuestions.wasscemath);
      expect(credit).toEqual({ step: opener.v2!.drillKey, question: opener.questionId });
    }
  });
}

test("A WASSCE starts with zero completed steps", async ({ page }) => {
  await page.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.hostname !== "127.0.0.1") return route.abort();
    return url.pathname.startsWith("/api/") && url.pathname !== "/api/question-bank" ? route.fulfill({ json: {} }) : route.continue();
  });
  await page.goto("/wassce-mathematics-practice-test?layoutTest=a", { waitUntil: "domcontentloaded" });
  await page.getByRole("link", { name: /Start practi[cs]ing/ }).first().click();
  await expect(page.getByRole("progressbar").first()).toHaveAttribute("aria-valuetext", "0/16");
  await expect(page.getByText("Answer your first question", { exact: true })).toHaveCount(0);
});

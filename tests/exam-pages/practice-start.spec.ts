// Exercise the two reference exams used when the page checks themselves change.
// Compare the same dashboard tap with and without a usable preload on a warm dev server.
import { expect, test } from "@playwright/test";
import { getExamRoutes } from "../../lib/examRoutes";

test.use({ isMobile: true, hasTouch: true, viewport: { width: 390, height: 844 } });

const selected = (process.env.EXAMS ?? "").split(/[\s,]+/);
for (const id of ["ukhs2", "nailtech-pa"].filter(id => selected.includes(id))) {
  test(`${id}: mobile practice starts with a cached bank or retries a failed preload`, async ({ page }) => {
    const routes = getExamRoutes(id);
    await page.addInitScript(() => {
      localStorage.setItem("driving-test-storage", JSON.stringify({
        version: 2, state: { isGuest: true, selectedState: "CA", language: "en" },
      }));
    });

    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    let failNext = false;
    let requests = 0;
    await page.route("**/*", async route => {
      const url = new URL(route.request().url());
      if (url.hostname !== "127.0.0.1") return route.abort();
      if (url.pathname === "/api/question-bank") {
        requests++;
        if (failNext) {
          failNext = false;
          return route.fulfill({ status: 503, json: { error: "Test preload interruption" } });
        }
      } else if (url.pathname.startsWith("/api/")) {
        return route.fulfill({ json: {} });
      }
      return route.continue();
    });
    const answers = page.locator('main button[aria-pressed="false"][aria-disabled="false"]:not([disabled])');
    // Exclude the one-off Next.js compilation from the comparison. The question API first: a cold
    // compile can outlast the page's own limit for that request (see verify-exam.spec.ts).
    const warm = await page.request.post("/api/question-bank", { data: { kind: "v1", id }, timeout: 120_000 });
    expect(warm.status(), "/api/question-bank status").toBe(200);
    await page.goto(routes.training(1), { waitUntil: "domcontentloaded" });
    await expect(answers.first()).toBeVisible();
    const samples = { cold: [] as number[], preloaded: [] as number[] };
    for (const mode of ["cold", "preloaded", "preloaded", "cold", "cold", "preloaded"] as const) {
      requests = 0;
      failNext = mode === "cold";
      const response = page.waitForResponse(r => new URL(r.url()).pathname === "/api/question-bank", { timeout: 60_000 });
      await page.goto(routes.dashboard, { waitUntil: "domcontentloaded" });
      const preload = await response;
      expect(preload.status()).toBe(mode === "cold" ? 503 : 200);
      await preload.finished();
      const link = page.locator('#training-1-1 a').first();
      await expect(link).toBeVisible();
      // Measure in the page so neither scroll time nor locator polling affects the result.
      await link.evaluate(el => el.addEventListener("click", () => {
        performance.mark("practice-tap");
        const ready = () => {
          if (document.querySelector('main .question-progress, main [role=status] .animate-pulse')) {
            performance.mark("practice-loading");
          }
          const buttons = document.querySelectorAll('main button[aria-pressed="false"][aria-disabled="false"]:not([disabled])');
          if (location.pathname.endsWith("/practice/1") && buttons.length >= 2 && buttons[0].getClientRects().length) {
            performance.measure("practice-ready", "practice-tap");
          } else {
            requestAnimationFrame(ready);
          }
        };
        requestAnimationFrame(ready);
      }, { once: true, capture: true }));
      await link.tap();
      await expect(answers.first()).toBeVisible();
      await page.waitForFunction(() => performance.getEntriesByName("practice-ready").length > 0);
      const ms = await page.evaluate(() => Math.round(performance.getEntriesByName("practice-ready")[0].duration));
      if (mode === "preloaded") {
        expect(await page.evaluate(() => performance.getEntriesByName("practice-loading").length)).toBe(0);
      }
      samples[mode].push(ms);
      expect(requests, `${mode} bank requests including dashboard`).toBe(mode === "cold" ? 2 : 1);
      console.log(`practice-start ${id} ${mode}: ${ms} ms, ${requests} bank requests`);
    }
    expect(errors).toEqual([]);
    for (const mode of ["cold", "preloaded"] as const) {
      console.log(`practice-start ${id} ${mode} median: ${samples[mode].sort((a, b) => a - b)[1]} ms`);
    }
  });
}

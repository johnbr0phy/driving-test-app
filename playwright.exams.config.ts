import { defineConfig } from "@playwright/test";

// The exam page check (tests/exam-pages/verify-exam.spec.ts): opens each new exam's pages in a
// real browser on the dev server. Run it with `EXAMS=<id,id> npm run verify:exams`.
export default defineConfig({
  testDir: "./tests/exam-pages",
  testMatch: "*.spec.ts",
  fullyParallel: false,
  workers: 1,
  timeout: 360_000,
  expect: { timeout: 60_000 },
  outputDir: "test-results/exam-pages",
  reporter: [["list"]],
  use: {
    baseURL: process.env.BASE_URL ?? "http://127.0.0.1:3101",
    headless: true,
    viewport: { width: 390, height: 844 },
    launchOptions: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE } : {},
    trace: "retain-on-failure",
  },
  webServer: process.env.BASE_URL ? undefined : { command: "npm run dev -- --hostname 127.0.0.1 --port 3101", url: "http://127.0.0.1:3101", reuseExistingServer: !process.env.CI, timeout: 180_000 },
});

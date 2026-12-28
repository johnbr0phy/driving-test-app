import { test, expect } from "@playwright/test";
import qudurat from "../../data/v2/qudurat/questions.json";
import type { Question } from "../../types";

// The viewer's bank supplies the question text and key. Community stats only supply rates.
const question = qudurat.questions.find(q => q.id === "QUDURAT-T1-Q1-08")!;
const [optionA, optionB, optionC, optionD] = question.options;
const correctIndex = question.correct[0];
const letter = "ABCD"[correctIndex];
const answer = question.options[correctIndex];
const dmvQuestion: Question = {
  type: "Universal", state: "ALL", category: "safeDriving", questionId: "U-001",
  question: question.stem, optionA, optionB, optionC, optionD,
  correctAnswer: letter, correctIndex, explanation: "Review the work rate.",
};

for (const path of ["/stats", "/qudurat/stats"]) {
  test(`${path} Common Mistakes expands a single question in place`, async ({ page, baseURL }) => {
    test.slow();
    const dmv = path === "/stats";
    const questionId = dmv ? dmvQuestion.questionId : question.id;
    await page.setViewportSize({ width: 390, height: 844 });
    await page.addInitScript(() => {
      localStorage.setItem("driving-test-storage", JSON.stringify({ state: { isGuest: true, selectedState: "CA" }, version: 2 }));
      localStorage.setItem("tigertest-theme", "dark");
    });
    await page.route("**/*", route => {
      const url = new URL(route.request().url());
      if (url.origin !== baseURL) return route.abort();
      if (url.pathname === "/api/question-bank" && route.request().method() === "POST") {
        const { kind, id } = route.request().postDataJSON();
        if (dmv && kind === "dmv" && id === "dmv") {
          return route.fulfill({ json: { bank: [dmvQuestion], fullAccess: false } });
        }
        if (!dmv && kind === "v2" && id === "qudurat") {
          const bank = { questions: [question], stimuli: {} };
          return route.fulfill({ json: { bank, fullAccess: true, publicBank: true } });
        }
        return route.abort();
      }
      if (url.pathname === "/api/community-stats/exams") return route.fulfill({ json: { available: ["qudurat", "dmv"] } });
      if (url.pathname === "/api/community-stats") {
        const questions = [
          { questionId: "outside-viewer-bank", errorRate: 80, wrong: 80, total: 100 },
          { questionId, errorRate: 55, wrong: 55, total: 100 },
        ];
        return route.fulfill({ json: { questions, totalUsers: 100, updatedAt: null } });
      }
      return url.pathname.startsWith("/api/") ? route.abort() : route.continue();
    });
    await page.goto(path + "?tab=community", { waitUntil: "domcontentloaded" });
    await expect(page.getByText("Based on answers from 100 real test takers", { exact: true })).toBeVisible({ timeout: 120_000 });
    await expect(page.getByRole("button", { name: /get this wrong/i })).toHaveCount(1);
    const header = page.getByRole("button", { name: /55%.*get this wrong/i });
    const count = page.getByRole("paragraph").filter({ hasText: "55 of 100 people got this wrong" });
    await expect(count).toBeHidden();
    await expect(header).not.toContainText("Arithmetic");
    await header.press("Space");
    await expect(page.getByText(question.stem, { exact: true })).toHaveCount(1);
    await expect(count).toBeVisible();
    const choice = page.getByRole("button", { name: `${letter} ${answer}`, exact: true });
    await choice.click();
    await expect(page.locator("button[aria-pressed=true][aria-disabled=true]")).toContainText(answer);
    await expect(page.locator("div[role=status]").filter({ hasText: "Correct" })).toHaveCount(1);
    await header.press("Enter");
    await expect(header).toHaveAttribute("aria-expanded", "false");
    await expect(count).toBeHidden();
  });
}

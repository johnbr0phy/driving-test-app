import { expect, test } from "@playwright/test";

test("the phone footer expands in place to show two columns of languages", async ({ page, baseURL }) => {
  await page.setViewportSize({ width: 390, height: 670 });
  await page.context().addCookies([{ name: "tt-consent", value: "denied", url: baseURL! }]);
  await page.goto("/about");
  const footer = page.getByRole("contentinfo");
  const trigger = footer.locator('button[aria-controls="language-menu"]');
  const menu = footer.locator("#language-menu");
  const options = menu.locator("button[lang]");
  const flag = /\p{Regional_Indicator}/u;
  await expect(trigger).toHaveAccessibleName(/Change language.*English/);
  await expect(trigger).toHaveText("English");
  await expect(trigger).not.toContainText(flag);
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  const collapsedHeight = await footer.evaluate(el => el.getBoundingClientRect().height);
  await trigger.click();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  // The first option must come into view without another swipe.
  await expect(options.first()).toBeInViewport({ ratio: 1 });
  expect(await footer.evaluate(el => el.getBoundingClientRect().height)).toBeGreaterThan(collapsedHeight);
  expect(await menu.evaluate(el => el.scrollHeight <= el.clientHeight)).toBe(true);
  const columns = await options.evaluateAll(items => new Set(items.map(item => item.getBoundingClientRect().left)).size);
  expect(columns).toBe(2);
  await expect(menu).not.toContainText(flag);

  const greek = menu.getByRole("button", { name: "Ελληνικά" });
  await greek.click();
  await expect(menu).toBeHidden();
  await expect(trigger).toHaveAccessibleName(/Ελληνικά/);
  await trigger.click();
  await expect(greek).toHaveAttribute("aria-current", "true");
  await expect(greek).toBeFocused();
  await expect(greek).toBeInViewport({ ratio: 1 });
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(trigger).toBeFocused();
});

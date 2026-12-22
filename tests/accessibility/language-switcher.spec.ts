import { expect, test } from "@playwright/test";

test("the phone footer scrolls languages inside the menu and reopens at the selection", async ({ page, baseURL }) => {
  const viewport = { width: 390, height: 670 };
  await page.setViewportSize(viewport);
  await page.context().addCookies([{ name: "tt-consent", value: "denied", url: baseURL! }]);
  await page.goto("/about");
  const footer = page.getByRole("contentinfo");
  const menu = page.getByRole("dialog");
  await footer.getByRole("button", { name: /Change language/ }).click();
  await expect(menu).toBeInViewport({ ratio: 1 });
  expect((await menu.boundingBox())!.height).toBeLessThan(viewport.height / 2);

  const greek = menu.getByRole("button", { name: "Ελληνικά" });
  await expect(greek).not.toBeInViewport();
  await greek.click();
  await expect(menu).toBeHidden();

  const trigger = footer.getByRole("button", { name: /Ελληνικά/ });
  await trigger.click();
  await expect(greek).toHaveAttribute("aria-current", "true");
  await expect(greek).toBeFocused();
  await expect(greek).toBeInViewport({ ratio: 1 });
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();
});

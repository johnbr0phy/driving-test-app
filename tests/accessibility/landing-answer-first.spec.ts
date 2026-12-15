import { expect, test, type Page } from "@playwright/test";

async function landingContent(page: Page) {
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator(".landing-summary")).toBeVisible();
  await expect(page.locator("#exam-facts")).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://www.tigertest.io" + new URL(page.url()).pathname);
  await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
  const schema = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(schema.length).toBeGreaterThan(0);
  return {
    title: await page.title(),
    description: await page.locator('meta[name="description"]').getAttribute("content"),
    heading: await page.locator("h1").innerText(),
    summary: await page.locator(".landing-summary").innerText(),
    stem: await page.locator(".try-stem").innerText(),
    options: await page.locator(".try-options button > span:nth-child(2)").allTextContents(),
    schema: schema.map(value => JSON.parse(value)),
  };
}

for (const exam of ["praxis-core", "cdl", "sc-900"]) {
  test(`${exam} keeps its searchable content and offers a complete playable question`, async ({ page, baseURL }) => {
    test.setTimeout(240_000);
    await page.route("**/*", route => {
      const url = new URL(route.request().url());
      if (url.origin !== baseURL) return route.abort();
      if (url.pathname.startsWith("/api/")) return route.fulfill({ json: {} });
      return route.continue();
    });
    await page.context().addCookies([{ name: "tt-consent", value: "denied", url: baseURL! }]);
    await page.setViewportSize({ width: 320, height: 640 });
    const path = `/${exam}-practice-test`;
    await page.goto(path + "?layoutTest=a", { waitUntil: "domcontentloaded" });
    const start = page.locator(".landing-try-start");
    await expect(start).toBeVisible();
    const a = await landingContent(page);
    const long = exam === "sc-900";
    await expect(page.locator("h1")).toHaveCSS("font-size", long ? "32px" : "36px");
    await page.goto(path + "?layoutTest=b", { waitUntil: "domcontentloaded" });
    await expect(page.locator(".try-card")).toHaveClass(/try-seen/, { timeout: 60_000 });
    await expect(start).toBeHidden();
    expect(await landingContent(page)).toEqual(a);
    await expect(page.locator("h1")).toHaveCSS("font-size", long ? "20px" : "22px");
    await expect(page.locator(".landing-tiger")).toHaveCSS("background-image", /tiger_face_03\.png/);
    const options = page.locator(".try-options button");
    expect(await options.count()).toBeGreaterThanOrEqual(4);
    for (const [width, height] of [[320, 640], [360, 740], [841, 768], [1366, 768], [1440, 750]]) {
      await page.setViewportSize({ width, height });
      if (width > 840) {
        const tiger = page.locator(".landing-tiger");
        await expect(tiger).toHaveCSS("transform", "none");
        const art = (await tiger.boundingBox())!;
        const card = (await page.locator(".try-card").boundingBox())!;
        const title = (await page.locator("h1").boundingBox())!;
        // Allow for the transparent top and left edges of the portrait.
        expect(Math.abs(art.y - card.y)).toBeLessThanOrEqual(10);
        expect(Math.abs(art.x - title.x)).toBeLessThanOrEqual(18);
        expect(art.y + art.height).toBeLessThanOrEqual(title.y);
      }
      if (width === 1366 && long) {
        expect(await page.locator("h1").evaluate(h => parseFloat(getComputedStyle(h).fontSize))).toBeLessThan(52);
      }
      await expect(options.last()).toBeInViewport({ ratio: 1 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
    await options.first().click();
    await expect(options.first()).toBeDisabled();
    await expect(page.locator(".try-card [aria-live] a")).toHaveAttribute("href", new RegExp(`^/${exam}/practice/`));
    await expect(page.locator(".try-card [aria-live]")).toBeVisible();
  });
}

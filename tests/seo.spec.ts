import { expect, test } from "@playwright/test";
import { site, services } from "../src/content/site";

test("search and social metadata are present without JavaScript", async ({
  browser,
  baseURL,
  request,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  await page.goto("/");
  await expect(page).toHaveTitle(site.title);
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("h1")).toHaveText("Bhagirath Halder.");
  expect(
    await page
      .locator('link[rel="canonical"]')
      .evaluate((el) => (el as HTMLLinkElement).href),
  ).toBe(site.url.href);
  await expect(page.locator("meta[name=description]")).toHaveAttribute(
    "content",
    site.description,
  );
  for (const tag of ['property="og:image"', 'name="twitter:image"']) {
    await expect(page.locator("meta[" + tag + "]")).toHaveAttribute(
      "content",
      new URL("/portfolio-preview.jpg", site.url).href,
    );
  }
  const preview = await request.get("/portfolio-preview.jpg");
  expect(preview.headers()["content-type"]).toContain("image/jpeg");
  const profile = JSON.parse(
    await page.locator('script[type="application/ld+json"]').innerText(),
  );
  expect(profile).toMatchObject({
    "@type": "ProfilePage",
    url: site.url.href,
    mainEntity: { "@type": "Person", name: site.name },
  });
  expect(await (await request.get("/robots.txt")).text()).toContain(
    "Sitemap: " + new URL("/sitemap.xml", site.url).href,
  );
  expect(await (await request.get("/sitemap.xml")).text()).toContain(
    "<loc>" + site.url.href + "</loc>",
  );
  for (const [title, copy] of services) {
    await page.getByText(title, { exact: true }).click();
    await expect(page.getByText(copy)).toBeVisible();
    await expect(page.locator("#services details[open]")).toHaveCount(1);
  }
  await page.close();
});

test("service panels animate in both directions and respect reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/#services");
  const first = page.locator("#services details").first();
  for (const opening of [true, false]) {
    const heights = await first.evaluate(async (item) => {
      const height = () => item.getBoundingClientRect().height;
      const samples = [height()];
      item.querySelector("summary")!.click();
      const start = performance.now();
      do {
        await new Promise(requestAnimationFrame);
        samples.push(height());
      } while (performance.now() - start < 500);
      return samples;
    });
    const [start, end] = [heights[0], heights[heights.length - 1]];
    expect(end > start).toBe(opening);
    expect(
      heights.some((h) => h > Math.min(start, end) && h < Math.max(start, end)),
    ).toBe(true);
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await first.locator("summary").focus();
  await page.keyboard.press("Space");
  await expect(first.locator("p")).toBeVisible();
  expect(
    await first.evaluate((el) => el.getAnimations({ subtree: true }).length),
  ).toBe(0);
});

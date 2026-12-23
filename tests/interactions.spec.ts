import { expect, test } from "@playwright/test";

test("wheel easing, cursor and active menu stay in sync", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.waitForSelector("html.lenis");
  const active = page.locator("nav [aria-current]");
  await expect(active).toHaveText("Home");
  const braces = await active.evaluate((el) =>
    ["::before", "::after"].map((side) => getComputedStyle(el, side).content),
  );
  expect(braces[0]).toContain("{");
  expect(braces[1]).toContain("}");
  await page.mouse.move(660, 400);
  await expect(page.locator(".reticle")).not.toHaveAttribute("hidden");
  await page.evaluate(() => {
    const positions: number[] = [];
    window.addEventListener("scroll", () => positions.push(scrollY), {
      passive: true,
    });
    Object.assign(window, { positions });
  });
  await page.mouse.wheel(0, 560);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(560);
  expect(
    await page.evaluate(() => Reflect.get(window, "positions").length),
  ).toBeGreaterThan(2);
  await page.mouse.wheel(0, 260);
  await page.locator("nav").getByText("About").click();
  await expect(active).toHaveText("About");
  await expect
    .poll(() =>
      page.evaluate(() =>
        Math.abs(
          document.querySelector("#about")!.getBoundingClientRect().top -
            document.querySelector("header")!.getBoundingClientRect().bottom,
        ),
      ),
    )
    .toBeLessThan(3);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("html")).not.toHaveClass(/lenis/);
  await expect(page.locator(".reticle")).toBeHidden();
  await page.keyboard.press("Home");
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});

test.describe("touch navigation", () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });
  test("touch keeps native scrolling", async ({ page }) => {
    await page.goto("/");
    await page.locator("nav").getByText("Projects").tap();
    await expect(page.locator("#projects h2")).toBeInViewport();
    await expect(page.locator("nav [aria-current]")).toHaveText("Projects");
    await page.locator("nav").getByText("Skills").tap();
    await expect(page.locator("#skills h2")).toBeInViewport();
    await expect(page.locator("nav [aria-current]")).toHaveText("Skills");
    await page.locator("nav").getByText("Home").tap();
    await expect(page.locator("h1")).toBeInViewport();
    await expect(page.locator("html")).not.toHaveClass(/lenis/);
    await expect(page.locator(".reticle")).toBeHidden();
  });
});

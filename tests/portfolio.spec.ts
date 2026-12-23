import { test, expect } from "@playwright/test";
for (const [width, height] of [
  [375, 812],
  [390, 844],
  [540, 850],
  [768, 1024],
  [1024, 768],
  [1280, 720],
  [1440, 900],
  [1920, 1080],
]) {
  test("portfolio " + width, async ({ page }, info) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    await page.setViewportSize({ width, height });
    await page.emulateMedia({
      reducedMotion: width === 375 ? "reduce" : "no-preference",
    });
    await page.goto("/");
    await expect(page.locator("h1")).toContainText("Bhagirath");
    await page.evaluate(() => document.fonts.ready);
    await page.locator(".hero").evaluate(async (hero) => {
      await Promise.all(
        hero
          .getAnimations({ subtree: true })
          .filter(
            (animation) =>
              animation.effect?.getTiming().iterations !== Infinity,
          )
          .map((animation) => animation.finished),
      );
    });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    expect(
      await page
        .locator(".scene")
        .evaluate(
          (el) =>
            el.getBoundingClientRect().top >=
            document.querySelector("header")!.getBoundingClientRect().bottom -
              1,
        ),
    ).toBeTruthy();
    await page.screenshot({ path: info.outputPath("home-" + width + ".png") });
    if (width === 375)
      await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
    if (width < 761) {
      const dock = page.getByRole("navigation");
      await expect(dock).toHaveCSS("position", "fixed");
      await expect(dock.getByRole("link")).toHaveCount(5);
      await expect(dock.locator("[aria-current]")).toHaveText("Home");
    }
    const download = page.waitForEvent("download");
    await page.getByRole("link", { name: "Download CV" }).click();
    expect((await download).suggestedFilename()).toContain("Bhagirath");
    await page.getByText("View projects").click();
    await expect(page.locator("#projects h2")).toBeInViewport();
    await expect(page.locator("#projects article")).toHaveCount(4);
    await page.locator("#about").scrollIntoViewIfNeeded();
    await expect(page.locator("#about img")).toBeInViewport();
    await page.locator("#services summary").first().focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("#services details p").first()).toBeVisible();
    await page.locator(".talk").click();
    await expect(page.locator(".email")).toBeInViewport();
    await expect(page.locator(".talk")).toHaveAttribute(
      "aria-current",
      "location",
    );
    await expect(page.locator("#contact a[href^='mailto:']")).toHaveCount(1);
    const footer = page.locator("#contact .social");
    const phone = footer.getByRole("link", { name: "Phone", exact: true });
    await expect(phone).toHaveAttribute("href", "tel:+918920077615");
    await footer.getByRole("link", { name: "WhatsApp" }).focus();
    await page.keyboard.press("Tab");
    await expect(phone).toBeFocused();
    await page.screenshot({ path: info.outputPath("contact.png") });
    await expect(page.locator(".email")).toHaveAttribute(
      "href",
      "mailto:bhagirathhalder59@gmail.com",
    );
    expect(errors).toEqual([]);
  });
}

test("landscape tabs switch to desktop navigation on resize", async ({
  page,
}) => {
  await page.setViewportSize({ width: 640, height: 280 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  await expect(page.locator("nav")).toBeVisible();
  expect(
    await page
      .locator("nav")
      .evaluate((el) => el.getBoundingClientRect().bottom <= innerHeight),
  ).toBeTruthy();
  await page.locator("nav").getByText("Services").click();
  await expect(page.locator("#services h2")).toBeInViewport();
  await page.setViewportSize({ width: 1024, height: 768 });
  await expect(page.locator("nav").getByText("Skills")).toBeHidden();
  await expect(page.locator("nav")).not.toHaveCSS("position", "fixed");
});

test("previous portfolio URLs reach their sections", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const id of ["projects", "about", "services", "contact"]) {
    await page.goto("/" + id);
    await expect(page).toHaveURL("/#" + id);
    await expect(
      page.locator("#" + id).getByRole("heading", { level: 2 }),
    ).toBeInViewport();
  }
});

test("motion preference changes without a reload", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const particles = () =>
    page.locator("canvas").evaluate((canvas) => {
      if (!(canvas instanceof HTMLCanvasElement))
        throw new Error("Missing particle canvas");
      const data = canvas
        .getContext("2d")!
        .getImageData(0, 0, canvas.width, canvas.height).data;
      return data.some((value) => value !== 0);
    });
  await expect.poll(particles).toBe(true);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(particles).toBe(false);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect.poll(particles).toBe(true);
});

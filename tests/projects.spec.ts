import { test, expect } from "@playwright/test";
import { projects, moreProjects } from "../src/content/site";

for (const width of [375, 390, 540, 768, 1024, 1280, 1440, 1920]) {
  test("Nightowl work at " + width, async ({ page }, info) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/#projects");
    const section = page.locator("#projects");
    await expect(section.locator(".work-intro")).toContainText(
      "Nightowl Tech Solutions",
    );
    await expect(section).not.toContainText(/Bigg?Boon|Zentrum Holidays/i);
    await expect(section.locator("h3")).toHaveText(projects.map((p) => p.name));
    for (const img of await section.locator("img").all()) {
      await img.scrollIntoViewIfNeeded();
      await img.evaluate((el) => (el as HTMLImageElement).decode());
    }
    const trigger = section.locator("summary");
    await trigger.focus();
    await page.keyboard.press("Enter");
    await expect(section.locator("li")).toHaveCount(10);
    await expect(section.getByText("Red River Research")).toBeVisible();
    const urls = await section
      .locator("a")
      .evaluateAll((a) => a.map((x) => x.getAttribute("href")));
    expect(urls).toEqual(
      [...projects, ...moreProjects].map((p) => p.url).filter(Boolean),
    );
    expect(new Set(urls).size).toBe(13);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    await section.screenshot({
      path: info.outputPath("projects-" + width + ".png"),
    });
    await trigger.click();
    await expect(section.getByText("Red River Research")).toBeHidden();
  });
}

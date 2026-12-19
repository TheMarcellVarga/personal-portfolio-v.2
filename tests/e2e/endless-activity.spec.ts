import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const width of [1440, 768, 390, 320]) {
  test(`Endless Activity walkthrough and evidence work at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/endless-activity");
    await expect(page.locator('[data-case-study-status="endless-activity"]')).toHaveText("Native iOS build");
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /december-2026\/cover\.jpg$/);
    const stages = page.getByRole("group", { name: "Endless Activity walkthrough stages" });
    const appearanceGroup = page.getByRole("group", { name: "Simulator appearance" });
    await expect(appearanceGroup).toHaveCSS("display", "flex");
    await expect(appearanceGroup.getByRole("button").first()).toHaveCSS("min-height", "44px");
    const prints = page.locator('section[aria-labelledby="print-title"]');
    await expect(prints).toHaveCSS("display", "grid");
    const columns = await prints.evaluate(el => getComputedStyle(el).gridTemplateColumns.split(" ").length);
    expect(columns).toBe(width >= 768 ? 2 : 1);
    for (const [label, file] of [["Discover", "01-discover"], ["Details", "02-activity-detail"], ["Saved", "03-saved"], ["Preferences", "04-preferences"]]) {
      const button = stages.getByRole("button", { name: label, exact: true });
      await button.focus();
      await page.keyboard.press("Enter");
      await expect(button).toHaveAttribute("aria-pressed", "true");
      await expect(stages.locator('[aria-pressed="true"]')).toHaveCount(1);
      const capture = page.locator("#endless-screen img");
      await expect(capture).toHaveAttribute("src", new RegExp(`light.*${file}.*png`));
      await expect.poll(() => capture.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true);
      const appearance = page.getByRole("group", { name: "Simulator appearance" });
      const size = page.getByRole("button", { name: "Largest text" });
      await appearance.getByRole("button", { name: "Dark" }).click();
      await expect(capture).toHaveAttribute("src", new RegExp(`dark.*${file}.*png`));
      await expect.poll(() => capture.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
      await expect(page.getByText(/iPhone 18 Pro Max · Dark · Standard text/)).toBeVisible();
      await size.click();
      await expect(size).toHaveAttribute("aria-pressed", "true");
      await expect(capture).toHaveAttribute("src", /dark.*accessibility.*png/);
      await expect.poll(() => capture.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
      await appearance.getByRole("button", { name: "Light" }).click();
      await expect(capture).toHaveAttribute("src", /light.*accessibility.*png/);
      await expect.poll(() => capture.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
      await size.click();
      await expect(size).toHaveAttribute("aria-pressed", "false");
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    }
    const video = page.getByLabel("Endless Activity 24-second screen walkthrough");
    await expect(video).toHaveAttribute("controls", "");
    await expect(video).not.toHaveAttribute("autoplay");
    await expect(video.locator("track")).toHaveAttribute("src", /tour\.vtt$/);
    await expect(video.locator("source")).toHaveAttribute("src", /tour\.mp4$/);
    await video.evaluate((element: HTMLVideoElement) => { element.preload = "metadata"; element.load(); });
    await expect.poll(() => video.evaluate((element: HTMLVideoElement) => element.duration)).toBe(24);
    const captions = await page.request.get("/images/endless-activity/december-2026/tour.vtt");
    expect(captions.ok()).toBe(true);
    expect((await captions.text()).match(/-->/g)).toHaveLength(6);
    const disclosure = page.locator(".aperture-evidence-details");
    await disclosure.locator("summary").click();
    await expect(disclosure).toContainText("19 December 2026");
    await expect(disclosure).toContainText("19 unit tests and 13 UI tests");
    await expect(disclosure).toContainText("accessibility XXXL");
    await expect(page.getByText(/All 32 passed on both simulators/i)).toBeVisible();
    await disclosure.locator("summary").click();
    await expect(disclosure).not.toHaveAttribute("open");
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    expect(results.violations).toEqual([]);
    if (width === 1440) {
      await page.setViewportSize({ width, height: 1400 });
      await page.locator("#endless-product").evaluate(element => element.scrollIntoView({ block: "start", behavior: "instant" }));
      await page.screenshot({ path: "/tmp/endless-case-preview.png" });
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: `/tmp/endless-case-${width}.png`, fullPage: true });
  });
}
